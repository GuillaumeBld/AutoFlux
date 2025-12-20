import dotenv from "dotenv"
import { conversionQueue } from "../backend/src/config/queue"
import { processConversion } from "./processors/conversion.processor"

dotenv.config()

console.log("Starting job worker...")

conversionQueue.process(async (job) => {
  return processConversion(job)
})

conversionQueue.on("completed", (job) => {
  console.log(`Job ${job.id} completed`)
})

conversionQueue.on("failed", (job, err) => {
  console.error(`Job ${job?.id} failed:`, err)
})

console.log("Job worker ready")


