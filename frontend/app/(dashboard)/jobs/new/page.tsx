"use client"

import { useState } from "react"
import { JobForm } from "@/components/forms/JobForm"

export default function NewJobPage() {
  const [uploadedFileIds, setUploadedFileIds] = useState<string[]>([])

  return (
    <div className="max-w-3xl">
      <div className="mb-6">
        <h1 className="text-3xl font-bold tracking-tight">Nouveau Job</h1>
        <p className="text-muted-foreground mt-1">
          Créez un nouveau job de traitement pour vos fichiers DWG
        </p>
      </div>
      <JobForm fileIds={uploadedFileIds} />
    </div>
  )
}


