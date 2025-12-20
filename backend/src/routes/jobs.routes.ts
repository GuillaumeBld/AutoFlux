import { Router } from "express"
import { JobService } from "../services/job.service"

const router = Router()
const jobService = new JobService()

router.get("/", async (req, res) => {
  try {
    const userId = req.user?.id
    if (!userId) return res.status(401).json({ error: "Unauthorized" })

    const jobs = await jobService.list(userId)
    res.json({ success: true, data: { jobs } })
  } catch (error) {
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
    res.status(500).json({ error: "Internal server error" })
  }
})

router.post("/", async (req, res) => {
  try {
    const userId = req.user?.id
    if (!userId) return res.status(401).json({ error: "Unauthorized" })

    const { jobType, inputFiles, parameters } = req.body
    const job = await jobService.create({ userId, jobType, inputFiles, parameters })

    res.status(201).json({ success: true, data: { job } })
  } catch (error) {
    res.status(500).json({ error: "Internal server error" })
  }
})

router.delete("/:id", async (req, res) => {
  try {
    const userId = req.user?.id
    if (!userId) return res.status(401).json({ error: "Unauthorized" })

    // TODO: Cancel job in queue
    await jobService.updateStatus(req.params.id, "cancelled")
    res.json({ success: true, message: "Job cancelled" })
  } catch (error) {
    res.status(500).json({ error: "Internal server error" })
  }
})

export default router

