export interface File {
  id: string
  userId: string
  fileName: string
  fileSize: number
  fileType: string
  s3Key: string
  createdAt: string
  updatedAt: string
}

export interface UploadFileDto {
  file: File
  jobId?: string
}


