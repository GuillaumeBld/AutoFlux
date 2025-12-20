import { Job } from "bull"
import { prisma } from "../../backend/src/config/database"
import { convertAPI } from "../services/convertapi.service"

interface ConversionJobData {
  jobId: string
  userId: string
  jobType: string
  inputFiles: any[]
  parameters?: any
}

export async function processConversion(job: Job<ConversionJobData>) {
  const { jobId, jobType, inputFiles, parameters } = job.data

  await prisma.job.update({
    where: { id: jobId },
    data: { status: "processing", startedAt: new Date() },
  })

  job.progress(10)

  try {
    // Get input files from database
    const files = await prisma.file.findMany({
      where: {
        id: { in: inputFiles.map((f: any) => f.fileId) },
        userId: job.data.userId,
      },
    })

    if (files.length === 0) {
      throw new Error("No input files found")
    }

    job.progress(30)

    // Determine output format
    const outputFormat = jobType.split("_")[2] || "pdf" as "pdf" | "png" | "jpeg"
    
    // Convert files via ConvertAPI
    const conversionOptions = {
      format: outputFormat,
      quality: parameters?.quality || "medium" as "low" | "medium" | "high",
    }

    // Get file URLs - TODO: Generate signed URLs from S3
    const fileUrls = files.map(f => {
      if (f.s3Url) return f.s3Url
      // For now, return placeholder - should be actual S3 signed URL
      return `https://s3.autoflux.fr/${f.s3Bucket}/${f.s3Key}`
    })
    
    job.progress(40)

    const convertedUrls = await convertAPI.convertBatch(fileUrls, conversionOptions)

    job.progress(80)

    // Create output file records
    const outputFiles = await Promise.all(
      convertedUrls.map(async (url, index) => {
        // TODO: Download and upload to S3, then create file record
        // For now, store URL directly
        return {
          url,
          format: outputFormat,
          originalFileId: files[index].id,
        }
      })
    )

    job.progress(90)

    await prisma.job.update({
      where: { id: jobId },
      data: {
        status: "completed",
        outputFiles,
        progress: 100,
        completedAt: new Date(),
      },
    })

    job.progress(100)
    return { success: true, outputFiles }
  } catch (error) {
    await prisma.job.update({
      where: { id: jobId },
      data: {
        status: "failed",
        errorMessage: error instanceof Error ? error.message : "Unknown error",
      },
    })
    throw error
  }
}

