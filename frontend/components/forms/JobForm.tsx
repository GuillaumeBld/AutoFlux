"use client"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { useRouter } from "next/navigation"
import { useQueryClient } from "@tanstack/react-query"
import * as z from "zod"
import { Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { FileUpload } from "@/components/files/FileUpload"
import { jobs } from "@/lib/api"

const jobSchema = z.object({
  jobType: z.enum(["dwg_to_pdf", "dwg_to_png", "dwg_to_jpeg"]),
  parameters: z.object({
    quality: z.enum(["low", "medium", "high"]).optional(),
  }).optional(),
})

type JobFormData = z.infer<typeof jobSchema>

export function JobForm({ fileIds }: { fileIds: string[] }) {
  const router = useRouter()
  const queryClient = useQueryClient()
  const [error, setError] = useState<string>()

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<JobFormData>({
    resolver: zodResolver(jobSchema),
    defaultValues: {
      jobType: "dwg_to_pdf",
    },
  })

  const onSubmit = async (data: JobFormData) => {
    setError(undefined)
    try {
      const result = await jobs.create({
        jobType: data.jobType,
        inputFiles: fileIds.map(id => ({ fileId: id })),
        parameters: data.parameters,
      })

      if (result.success) {
        queryClient.invalidateQueries({ queryKey: ["jobs"] })
        router.push("/jobs")
      } else {
        setError(result.error || "Erreur lors de la création du job")
      }
    } catch (err) {
      setError("Erreur lors de la création du job")
    }
  }

  return (
    <Card className="shadow-lg">
      <CardHeader>
        <CardTitle className="text-2xl">Nouveau Job</CardTitle>
        <CardDescription>
          Créez un nouveau job de traitement pour vos fichiers DWG
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div className="space-y-2">
            <label htmlFor="jobType" className="text-sm font-medium">
              Type de conversion
            </label>
            <select
              id="jobType"
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              {...register("jobType")}
            >
              <option value="dwg_to_pdf">DWG → PDF</option>
              <option value="dwg_to_png">DWG → PNG</option>
              <option value="dwg_to_jpeg">DWG → JPEG</option>
            </select>
            {errors.jobType && (
              <p className="text-sm text-destructive">{errors.jobType.message}</p>
            )}
          </div>

          {fileIds.length === 0 && (
            <div className="space-y-2">
              <label className="text-sm font-medium">Fichiers DWG</label>
              <FileUpload />
            </div>
          )}

          {fileIds.length > 0 && (
            <div className="rounded-lg bg-muted p-4">
              <p className="text-sm font-medium mb-2">{fileIds.length} fichier(s) sélectionné(s)</p>
            </div>
          )}

          {error && (
            <p className="text-sm text-destructive">{error}</p>
          )}

          <div className="flex justify-end gap-3">
            <Button type="button" variant="outline">
              Annuler
            </Button>
            <Button type="submit" variant="gradient" disabled={isSubmitting}>
              {isSubmitting ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Création...
                </>
              ) : (
                "Créer le job"
              )}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}

