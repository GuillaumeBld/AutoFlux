export type JobStatus = "pending" | "processing" | "completed" | "failed" | "cancelled"

export interface Job {
  id: string
  name: string
  description?: string
  status: JobStatus
  progress?: number
  userId: string
  createdAt: string
  updatedAt: string
  completedAt?: string
  files: JobFile[]
}

export interface JobFile {
  id: string
  jobId: string
  fileName: string
  fileSize: number
  fileType: string
  s3Key: string
  createdAt: string
}

export interface CreateJobDto {
  name: string
  description?: string
  outputFormat: "pdf" | "png" | "jpeg"
  files: File[]
}


