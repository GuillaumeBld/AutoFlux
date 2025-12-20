import { Router } from "express"
import { JobService } from "../services/job.service"
import { conversionQueue } from "../config/queue"
import { createJobSchema } from "../utils/validation"

const router = Router()
const jobService = new JobService()

router.get("/", async (req, res) => {
  try {
    const userId = req.user?.id
    if (!userId) return res.status(401).json({ error: "Unauthorized" })

    const jobs = await jobService.list(userId)
    res.json({ success: true, data: { jobs } })
  } catch (error) {
    const { logger } = await import("../utils/logger")
    logger.error("Error listing jobs", error, { userId: req.user?.id })
    res.status(500).json({ error: "Internal server error" })
  }
})

router.get("/:id", async (req, res) => {
  try {
    const userId = req.user?.id
    if (!userId) return res.status(401).json({ error: "Unauthorized" })

    const job = await jobService.get(req.params.id, userId)
    if (!job) return res.status(404).json({ error: "Job not found" })

    res.json({ success: true, data: { job } })
  } catch (error) {
    console.error("Error getting job:", error)
    res.status(500).json({ error: "Internal server error" })
  }
})

router.post("/", async (req, res) => {
  try {
    const userId = req.user?.id
    if (!userId) return res.status(401).json({ error: "Unauthorized" })

    // Validate input
    const validationResult = createJobSchema.safeParse(req.body)
    if (!validationResult.success) {
      return res.status(400).json({
        error: "Validation failed",
        details: validationResult.error.errors,
      })
    }

    const { jobType, inputFiles, parameters } = validationResult.data

    const job = await jobService.create({ userId, jobType, inputFiles, parameters })

    res.status(201).json({ success: true, data: { job } })
  } catch (error: any) {
    console.error("Error creating job:", error)
    if (error.message === "Insufficient credits") {
      return res.status(402).json({ error: "Insufficient credits" })
    }
    res.status(500).json({ error: "Internal server error" })
  }
})

router.post("/:id/queue", async (req, res) => {
  try {
    const userId = req.user?.id
    if (!userId) return res.status(401).json({ error: "Unauthorized" })

    const job = await jobService.get(req.params.id, userId)
    if (!job) return res.status(404).json({ error: "Job not found" })

    if (job.status !== "queued") {
      return res.status(400).json({ error: "Job is not in queued status" })
    }

    await conversionQueue.add({
      jobId: job.id,
      userId: job.userId,
      jobType: job.jobType,
      inputFiles: job.inputFiles as any[],
      parameters: job.parameters,
    })

    res.json({ success: true, message: "Job added to queue" })
  } catch (error) {
    console.error("Error queueing job:", error)
    res.status(500).json({ error: "Internal server error" })
  }
})

router.delete("/:id", async (req, res) => {
  try {
    const userId = req.user?.id
    if (!userId) return res.status(401).json({ error: "Unauthorized" })

    await jobService.updateStatus(req.params.id, "cancelled")
    res.json({ success: true, message: "Job cancelled" })
  } catch (error) {
    console.error("Error cancelling job:", error)
    res.status(500).json({ error: "Internal server error" })
  }
})

export default router
