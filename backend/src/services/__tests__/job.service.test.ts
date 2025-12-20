import { JobService } from "../job.service"
import { prisma } from "../../config/database"
import { conversionQueue } from "../../config/queue"
import { creditService } from "../credit.service"

jest.mock("../../config/database")
jest.mock("../../config/queue")
jest.mock("../credit.service")

describe("JobService", () => {
  let jobService: JobService

  beforeEach(() => {
    jobService = new JobService()
    jest.clearAllMocks()
  })

  describe("create", () => {
    it("should create job and add to queue when credits are sufficient", async () => {
      ;(creditService.checkAndDeduct as jest.Mock).mockResolvedValue(true)
      ;(prisma.job.create as jest.Mock).mockResolvedValue({
        id: "job-id",
        userId: "user-id",
        status: "queued",
      })
      ;(conversionQueue.add as jest.Mock).mockResolvedValue({})

      const jobData = {
        userId: "user-id",
        jobType: "dwg_to_pdf",
        inputFiles: [{ fileId: "file-1" }],
        parameters: {},
      }

      const result = await jobService.create(jobData)

      expect(creditService.checkAndDeduct).toHaveBeenCalledWith("user-id", 1)
      expect(prisma.job.create).toHaveBeenCalled()
      expect(conversionQueue.add).toHaveBeenCalled()
      expect(result.status).toBe("queued")
    })

    it("should throw error when credits are insufficient", async () => {
      ;(creditService.checkAndDeduct as jest.Mock).mockResolvedValue(false)

      const jobData = {
        userId: "user-id",
        jobType: "dwg_to_pdf",
        inputFiles: [{ fileId: "file-1" }],
        parameters: {},
      }

      await expect(jobService.create(jobData)).rejects.toThrow("Insufficient credits")
      expect(prisma.job.create).not.toHaveBeenCalled()
      expect(conversionQueue.add).not.toHaveBeenCalled()
    })
  })
})


