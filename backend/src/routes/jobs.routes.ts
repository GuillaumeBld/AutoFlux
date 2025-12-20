import { Router } from "express"
import { prisma } from "../config/database"

const router = Router()

router.get("/", async (req, res) => {
  try {
    const userId = req.user?.id
    if (!userId) return res.status(401).json({ error: "Unauthorized" })

    const jobs = await prisma.job.findMany({
      where: { userId },
      orderBy: { createdAt: "desc" },
      take: 50,
    })

    res.json({ success: true, data: { jobs } })
  } catch (error) {
    res.status(500).json({ error: "Internal server error" })
  }
})

router.get("/:id", async (req, res) => {
  try {
    const userId = req.user?.id
    const { id } = req.params

    const job = await prisma.job.findFirst({
      where: { id, userId },
    })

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

    const job = await prisma.job.create({
      data: {
        userId,
        jobType,
        inputFiles,
        parameters,
        status: "queued",
      },
    })

    res.status(201).json({ success: true, data: { job } })
  } catch (error) {
    res.status(500).json({ error: "Internal server error" })
  }
})

export default router

