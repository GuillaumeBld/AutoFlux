import { Router } from "express"
import { prisma } from "../config/database"

const router = Router()

router.get("/", async (req, res) => {
  try {
    const userId = req.user?.id
    if (!userId) return res.status(401).json({ error: "Unauthorized" })

    const files = await prisma.file.findMany({
      where: { userId },
      orderBy: { createdAt: "desc" },
      take: 100,
    })

    res.json({ success: true, data: { files } })
  } catch (error) {
    res.status(500).json({ error: "Internal server error" })
  }
})

router.get("/:id", async (req, res) => {
  try {
    const userId = req.user?.id
    const { id } = req.params

    const file = await prisma.file.findFirst({
      where: { id, userId },
    })

    if (!file) return res.status(404).json({ error: "File not found" })

    res.json({ success: true, data: { file } })
  } catch (error) {
    res.status(500).json({ error: "Internal server error" })
  }
})

router.post("/upload", async (req, res) => {
  try {
    const userId = req.user?.id
    if (!userId) return res.status(401).json({ error: "Unauthorized" })

    // TODO: Handle file upload with multer/S3
    res.status(501).json({ error: "File upload not yet implemented" })
  } catch (error) {
    res.status(500).json({ error: "Internal server error" })
  }
})

router.delete("/:id", async (req, res) => {
  try {
    const userId = req.user?.id
    const { id } = req.params

    await prisma.file.deleteMany({
      where: { id, userId },
    })

    res.json({ success: true, message: "File deleted" })
  } catch (error) {
    res.status(500).json({ error: "Internal server error" })
  }
})

export default router


