import { NextRequest, NextResponse } from "next/server"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { prisma } from "@/lib/prisma"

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

  // TODO: Upload to S3 and create file record
  // For now, return placeholder
  const fileRecord = await prisma.file.create({
    data: {
      userId: session.user.id,
      filename: file.name,
      originalFilename: file.name,
      fileType: "dwg",
      fileSize: BigInt(file.size),
      s3Bucket: "autoflux-dev",
      s3Key: `uploads/${session.user.id}/${Date.now()}-${file.name}`,
      isInput: true,
    },
  })

  return NextResponse.json(
    { success: true, data: { file: fileRecord } },
    { status: 201 }
  )
}

