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

    // Get signed URLs for input files
    const { s3Service } = await import("../../backend/src/services/s3.service")
    const fileUrls = await Promise.all(
      files.map(async (f) => {
        try {
          return await s3Service.getSignedUrl(f.s3Key, 3600)
        } catch (error) {
          console.error(`Error generating signed URL for file ${f.id}:`, error)
          return f.s3Url || ""
        }
      })
    )
    
    job.progress(40)

    const convertedUrls = await convertAPI.convertBatch(fileUrls, conversionOptions)

    job.progress(80)

    // Download converted files and upload to S3, create file records
    const { s3Service } = await import("../../backend/src/services/s3.service")
    const outputFiles = await Promise.all(
      convertedUrls.map(async (url, index) => {
        try {
          // Download converted file
          const response = await fetch(url)
          const buffer = Buffer.from(await response.arrayBuffer())

          // Upload to S3
          const outputKey = `outputs/${job.data.userId}/${jobId}/${files[index].id}.${outputFormat}`
          await s3Service.uploadFile(outputKey, buffer, `application/${outputFormat}`)

          // Create file record
          const outputFile = await prisma.file.create({
            data: {
              userId: job.data.userId,
              filename: `${files[index].filename}.${outputFormat}`,
              originalFilename: `${files[index].originalFilename}.${outputFormat}`,
              fileType: outputFormat,
              fileSize: BigInt(buffer.length),
              s3Bucket: process.env.AWS_S3_BUCKET_NAME || "autoflux-files",
              s3Key: outputKey,
              s3Url: s3Service.getPublicUrl(outputKey),
              isInput: false,
              parentFileId: files[index].id,
            },
          })

          return {
            fileId: outputFile.id,
            url: outputFile.s3Url,
            format: outputFormat,
            originalFileId: files[index].id,
          }
        } catch (error) {
          console.error(`Error processing output file ${index}:`, error)
          throw error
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

