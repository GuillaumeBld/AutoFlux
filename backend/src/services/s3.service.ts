import { S3Client, PutObjectCommand, GetObjectCommand, DeleteObjectCommand } from "@aws-sdk/client-s3"
import { getSignedUrl } from "@aws-sdk/s3-request-presigner"

const s3Client = new S3Client({
  region: process.env.AWS_REGION || "us-east-1",
  endpoint: process.env.AWS_ENDPOINT, // MinIO endpoint (e.g., http://minio:9000)
  forcePathStyle: process.env.AWS_FORCE_PATH_STYLE === "true", // Required for MinIO
  credentials: {
    accessKeyId: process.env.AWS_ACCESS_KEY_ID || "",
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY || "",
  },
})

const BUCKET_NAME = process.env.AWS_S3_BUCKET_NAME || "autoflux-files"

export class S3Service {
  async uploadFile(
    key: string,
    body: Buffer | Uint8Array | string,
    contentType?: string
  ): Promise<string> {
    const command = new PutObjectCommand({
      Bucket: BUCKET_NAME,
      Key: key,
      Body: body,
      ContentType: contentType,
    })

    await s3Client.send(command)
    return `s3://${BUCKET_NAME}/${key}`
  }

  async getSignedUrl(key: string, expiresIn: number = 3600): Promise<string> {
    const command = new GetObjectCommand({
      Bucket: BUCKET_NAME,
      Key: key,
    })

    return getSignedUrl(s3Client, command, { expiresIn })
  }

  async deleteFile(key: string): Promise<void> {
    const command = new DeleteObjectCommand({
      Bucket: BUCKET_NAME,
      Key: key,
    })

    await s3Client.send(command)
  }

  getPublicUrl(key: string): string {
    // For MinIO, use the endpoint directly
    if (process.env.AWS_ENDPOINT) {
      const endpoint = process.env.AWS_ENDPOINT.replace(/\/$/, "")
      return `${endpoint}/${BUCKET_NAME}/${key}`
    }
    // For AWS S3
    return `https://${BUCKET_NAME}.s3.${process.env.AWS_REGION || "us-east-1"}.amazonaws.com/${key}`
  }
}

export const s3Service = new S3Service()


