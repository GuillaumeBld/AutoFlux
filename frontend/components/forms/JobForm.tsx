"use client"

import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { Loader2, Upload, FileText } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

const jobSchema = z.object({
  name: z.string().min(1, "Le nom est requis"),
  description: z.string().optional(),
  outputFormat: z.enum(["pdf", "png", "jpeg"]),
})

type JobFormData = z.infer<typeof jobSchema>

export function JobForm() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<JobFormData>({
    resolver: zodResolver(jobSchema),
    defaultValues: {
      outputFormat: "pdf",
    },
  })

  const onSubmit = async (data: JobFormData) => {
    // TODO: Implement job creation logic
    console.log("Job data:", data)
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
            <label htmlFor="name" className="text-sm font-medium">
              Nom du job
            </label>
            <Input
              id="name"
              placeholder="Mon job de conversion"
              {...register("name")}
            />
            {errors.name && (
              <p className="text-sm text-destructive">{errors.name.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <label htmlFor="description" className="text-sm font-medium">
              Description (optionnel)
            </label>
            <textarea
              id="description"
              className="flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
              placeholder="Description du job..."
              {...register("description")}
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="outputFormat" className="text-sm font-medium">
              Format de sortie
            </label>
            <select
              id="outputFormat"
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              {...register("outputFormat")}
            >
              <option value="pdf">PDF</option>
              <option value="png">PNG</option>
              <option value="jpeg">JPEG</option>
            </select>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">Fichiers DWG</label>
            <div className="border-2 border-dashed rounded-lg p-8 text-center hover:border-primary transition-colors">
              <Upload className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
              <p className="text-sm text-muted-foreground mb-2">
                Glissez-déposez vos fichiers ici ou cliquez pour sélectionner
              </p>
              <Button type="button" variant="outline" size="sm">
                <FileText className="h-4 w-4 mr-2" />
                Sélectionner des fichiers
              </Button>
            </div>
          </div>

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

