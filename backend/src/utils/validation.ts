import { z } from "zod"

export const jobTypeSchema = z.enum(["dwg_to_pdf", "dwg_to_png", "dwg_to_jpeg", "extract_metadata", "batch_convert"])

export const createJobSchema = z.object({
  jobType: jobTypeSchema,
  inputFiles: z.array(z.object({
    fileId: z.string().uuid(),
  })).min(1, "At least one input file is required"),
  parameters: z.object({
    quality: z.enum(["low", "medium", "high"]).optional(),
    scale: z.number().optional(),
  }).optional(),
})

export type CreateJobInput = z.infer<typeof createJobSchema>


