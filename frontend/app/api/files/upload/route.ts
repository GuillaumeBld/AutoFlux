import { NextRequest, NextResponse } from "next/server"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { s3Service } from "../../../../backend/src/services/s3.service"

const MAX_FILE_SIZE = 100 * 1024 * 1024 // 100MB

export async function POST(req: NextRequest) {
  const session = await getServerSession(authOptions)
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const formData = await req.formData()
  const file = formData.get("file") as File

  if (!file) {
    return NextResponse.json({ error: "No file provided" }, { status: 400 })
  }

  // Validate file type
  if (!file.name.endsWith(".dwg")) {
    return NextResponse.json({ error: "Only DWG files are allowed" }, { status: 400 })
  }

  // Validate file size
  if (file.size > MAX_FILE_SIZE) {
    return NextResponse.json(
      { error: `File size exceeds maximum of ${MAX_FILE_SIZE / 1024 / 1024}MB` },
      { status: 400 }
    )
  }

  try {
    // Convert file to buffer
    const arrayBuffer = await file.arrayBuffer()
    const buffer = Buffer.from(arrayBuffer)

    // Generate S3 key
    const timestamp = Date.now()
    const sanitizedFilename = file.name.replace(/[^a-zA-Z0-9.-]/g, "_")
    const s3Key = `uploads/${session.user.id}/${timestamp}-${sanitizedFilename}`

    // Upload to S3
    await s3Service.uploadFile(s3Key, buffer, file.type || "application/acad")

    // Create database record
    const fileRecord = await prisma.file.create({
      data: {
        userId: session.user.id,
        filename: sanitizedFilename,
        originalFilename: file.name,
        fileType: "dwg",
        fileSize: BigInt(file.size),
        s3Bucket: process.env.AWS_S3_BUCKET_NAME || "autoflux-files",
        s3Key: s3Key,
        s3Url: s3Service.getPublicUrl(s3Key),
        isInput: true,
      },
    })

    return NextResponse.json(
      { success: true, data: { file: fileRecord } },
      { status: 201 }
    )
  } catch (error) {
    console.error("File upload error:", error)
    return NextResponse.json(
      { error: "Failed to upload file" },
      { status: 500 }
    )
  }
}
