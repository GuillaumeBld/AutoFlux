import express from "express"
import cors from "cors"
import dotenv from "dotenv"
import jobsRouter from "./routes/jobs.routes"
import filesRouter from "./routes/files.routes"
import stripeRouter from "./routes/stripe.routes"
import { authMiddleware } from "./middleware/auth.middleware"
import { errorHandler } from "./utils/error-handler"

dotenv.config()

const app = express()
const PORT = process.env.PORT || 3001

app.use(cors({ 
  origin: process.env.FRONTEND_URL || "http://localhost:3000",
  credentials: true,
}))

// Stripe webhook needs raw body
app.use("/api/stripe/webhook", express.raw({ type: "application/json" }))
app.use(express.json())

app.get("/health", (req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() })
})

app.use("/api/jobs", authMiddleware, jobsRouter)
app.use("/api/files", authMiddleware, filesRouter)
app.use("/api/stripe", authMiddleware, stripeRouter)

// Error handler must be last
app.use(errorHandler)

import { logger } from "./utils/logger"

app.listen(PORT, () => {
  logger.info("Server started", {
    port: PORT,
    environment: process.env.NODE_ENV || "development",
  })
})
