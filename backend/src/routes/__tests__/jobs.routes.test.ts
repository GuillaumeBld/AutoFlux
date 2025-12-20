import request from "supertest"
import express from "express"
import jobsRouter from "../jobs.routes"
import { JobService } from "../../services/job.service"

jest.mock("../../services/job.service")
jest.mock("../../middleware/auth.middleware", () => ({
  authMiddleware: (req: any, res: any, next: any) => {
    req.user = { id: "test-user-id" }
    next()
  },
}))

describe("Jobs Routes", () => {
  let app: express.Application

  beforeEach(() => {
    app = express()
    app.use(express.json())
    app.use("/api/jobs", jobsRouter)
    jest.clearAllMocks()
  })

  describe("GET /api/jobs", () => {
    it("should return list of jobs", async () => {
      const mockJobs = [
        { id: "1", userId: "test-user-id", status: "completed" },
        { id: "2", userId: "test-user-id", status: "queued" },
      ]

      ;(JobService.prototype.list as jest.Mock).mockResolvedValue(mockJobs)

      const response = await request(app).get("/api/jobs")

      expect(response.status).toBe(200)
      expect(response.body.success).toBe(true)
      expect(response.body.data.jobs).toEqual(mockJobs)
    })
  })

  describe("POST /api/jobs", () => {
    it("should create a new job", async () => {
      const mockJob = {
        id: "new-job-id",
        userId: "test-user-id",
        jobType: "dwg_to_pdf",
        status: "queued",
      }

      ;(JobService.prototype.create as jest.Mock).mockResolvedValue(mockJob)

      const response = await request(app)
        .post("/api/jobs")
        .send({
          jobType: "dwg_to_pdf",
          inputFiles: [{ fileId: "file-1" }],
        })

      expect(response.status).toBe(201)
      expect(response.body.success).toBe(true)
      expect(response.body.data.job).toEqual(mockJob)
    })
  })
})


