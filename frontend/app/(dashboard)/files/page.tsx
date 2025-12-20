"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { FileUpload } from "@/components/files/FileUpload"
import { FileList } from "@/components/files/FileList"
import { FilePreview } from "@/components/files/FilePreview"
import { Plus, Upload } from "lucide-react"
import type { File } from "@/types"

export default function FilesPage() {
  const [showUpload, setShowUpload] = useState(false)
  const [previewFile, setPreviewFile] = useState<File | null>(null)

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Fichiers</h1>
          <p className="text-muted-foreground mt-1">
            Gérez vos fichiers DWG et fichiers convertis
          </p>
        </div>
        <Button variant="gradient" size="lg" onClick={() => setShowUpload(!showUpload)}>
          {showUpload ? (
            <>
              <Upload className="h-5 w-5 mr-2" />
              Masquer l&apos;upload
            </>
          ) : (
            <>
              <Plus className="h-5 w-5 mr-2" />
              Uploader des fichiers
            </>
          )}
        </Button>
      </div>

      {showUpload && (
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle>Uploader des fichiers</CardTitle>
            <CardDescription>
              Sélectionnez vos fichiers DWG à uploader
            </CardDescription>
          </CardHeader>
          <CardContent>
            <FileUpload />
          </CardContent>
        </Card>
      )}

      <Card>
        <CardHeader>
          <CardTitle>Mes fichiers</CardTitle>
          <CardDescription>
            Liste de tous vos fichiers uploadés
          </CardDescription>
        </CardHeader>
        <CardContent>
          <FileList />
        </CardContent>
      </Card>

      <FilePreview file={previewFile} open={!!previewFile} onOpenChange={(open) => !open && setPreviewFile(null)} />
    </div>
  )
}

