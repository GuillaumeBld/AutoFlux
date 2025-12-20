"use client"

import { use } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { JobStatus } from "@/components/jobs/JobStatus"
import { JobProgress } from "@/components/jobs/JobProgress"
import { FileList } from "@/components/files/FileList"
import { Download, ArrowLeft } from "lucide-react"
import Link from "next/link"

export default function JobDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)

  // Mock data - replace with actual data fetching
  const job = {
    id,
    name: "Conversion Projet A",
    description: "Conversion de fichiers DWG en PDF pour le projet A",
    status: "processing" as const,
    progress: 65,
    createdAt: new Date().toISOString(),
    outputFormat: "pdf",
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" asChild>
          <Link href="/jobs">
            <ArrowLeft className="h-5 w-5" />
          </Link>
        </Button>
        <div>
          <h1 className="text-3xl font-bold tracking-tight">{job.name}</h1>
          <p className="text-muted-foreground mt-1">Détails du job</p>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Informations</CardTitle>
            <CardDescription>Détails du job de traitement</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="text-sm font-medium text-muted-foreground">Statut</label>
              <div className="mt-1">
                <JobStatus status={job.status} />
              </div>
            </div>
            <div>
              <label className="text-sm font-medium text-muted-foreground">Format de sortie</label>
              <p className="mt-1 font-medium">{job.outputFormat.toUpperCase()}</p>
            </div>
            {job.description && (
              <div>
                <label className="text-sm font-medium text-muted-foreground">Description</label>
                <p className="mt-1">{job.description}</p>
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Progression</CardTitle>
            <CardDescription>État actuel du traitement</CardDescription>
          </CardHeader>
          <CardContent>
            <JobProgress progress={job.progress || 0} />
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Fichiers</CardTitle>
              <CardDescription>Fichiers associés à ce job</CardDescription>
            </div>
            {job.status === "completed" && (
              <Button variant="gradient">
                <Download className="h-4 w-4 mr-2" />
                Télécharger tout
              </Button>
            )}
          </div>
        </CardHeader>
        <CardContent>
          <FileList />
        </CardContent>
      </Card>
    </div>
  )
}


