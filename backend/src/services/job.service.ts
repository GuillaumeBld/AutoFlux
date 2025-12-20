import { prisma } from "../config/database"
import { conversionQueue } from "../config/queue"
import { creditService } from "./credit.service"

interface CreateJobData {
  userId: string
  jobType: string
  inputFiles: any[]
  parameters?: any
}

export class JobService {
  async create(data: CreateJobData) {
    // Check credits
    const hasCredits = await creditService.checkAndDeduct(data.userId, data.inputFiles.length)
    if (!hasCredits) {
      throw new Error("Insufficient credits")
    }

    const job = await prisma.job.create({
      data: {
        userId: data.userId,
        jobType: data.jobType,
        inputFiles: data.inputFiles,
        parameters: data.parameters,
        status: "queued",
      },
    })

    await conversionQueue.add({
      jobId: job.id,
      userId: data.userId,
      jobType: data.jobType,
      inputFiles: data.inputFiles,
      parameters: data.parameters,
    })

    return job
  }

  async updateStatus(jobId: string, status: string, data?: any) {
    return prisma.job.update({
      where: { id: jobId },
      data: {
        status,
        ...data,
      },
    })
  }

  async list(userId: string) {
    return prisma.job.findMany({
      where: { userId },
      orderBy: { createdAt: "desc" },
      take: 50,
    })
  }

  async get(jobId: string, userId: string) {
    return prisma.job.findFirst({
      where: { id: jobId, userId },
    })
  }
}

