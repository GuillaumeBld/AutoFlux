"use client"

import { useState, useCallback } from "react"
import { Upload, File, X, CheckCircle2, AlertCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Card } from "@/components/ui/card"
import { formatFileSize } from "@/lib/utils"
import { cn } from "@/lib/utils"
import { files } from "@/lib/api"

interface FileWithProgress {
  id?: string
  file: File
  progress: number
  status: "uploading" | "completed" | "error"
}

interface FileUploadProps {
  onFileUploaded?: (fileId: string) => void
}

export function FileUpload({ onFileUploaded }: FileUploadProps) {
  const [fileObjects, setFileObjects] = useState<FileWithProgress[]>([])
  const [isDragging, setIsDragging] = useState(false)

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }, [])

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
  }, [])

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
    
    const droppedFiles = Array.from(e.dataTransfer.files).filter(
      (file) => file.name.endsWith(".dwg")
    )
    
    handleFiles(droppedFiles)
  }, [])

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const selectedFiles = Array.from(e.target.files).filter(
        (file) => file.name.endsWith(".dwg")
      )
      handleFiles(selectedFiles)
    }
  }

  const handleFiles = async (newFiles: File[]) => {
    const newFileObjects: FileWithProgress[] = newFiles.map((file) => ({
      file,
      progress: 0,
      status: "uploading" as const,
    }))
    
    setFileObjects((prev) => [...prev, ...newFileObjects])
    
    // Upload files
    newFileObjects.forEach(async (fileObj, index) => {
      try {
        const result = await files.upload(fileObj.file, (progress) => {
          setFileObjects((prev) => {
            const updated = [...prev]
            const fileIndex = prev.length - newFileObjects.length + index
            if (updated[fileIndex]) {
              updated[fileIndex].progress = progress
              if (progress === 100) {
                updated[fileIndex].status = "completed"
              }
            }
            return updated
          })
        })

        if (result?.data?.file?.id) {
          setFileObjects((prev) => {
            const updated = [...prev]
            const fileIndex = prev.length - newFileObjects.length + index
            if (updated[fileIndex]) {
              updated[fileIndex].id = result.data.file.id
            }
            return updated
          })
          onFileUploaded?.(result.data.file.id)
        }
      } catch (error) {
        setFileObjects((prev) => {
          const updated = [...prev]
          const fileIndex = prev.length - newFileObjects.length + index
          if (updated[fileIndex]) {
            updated[fileIndex].status = "error"
          }
          return updated
        })
      }
    })
  }

  const removeFile = (index: number) => {
    setFileObjects((prev) => prev.filter((_, i) => i !== index))
  }

  const completedFiles = fileObjects.filter((f) => f.status === "completed" && f.id)

  return (
    <div className="space-y-4">
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={cn(
          "border-2 border-dashed rounded-lg p-12 text-center transition-all duration-200",
          isDragging
            ? "border-primary bg-primary/5"
            : "border-muted-foreground/25 hover:border-primary/50"
        )}
      >
        <Upload className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
        <p className="text-lg font-medium mb-2">
          Glissez-déposez vos fichiers DWG ici
        </p>
        <p className="text-sm text-muted-foreground mb-4">
          ou cliquez pour sélectionner des fichiers
        </p>
        <input
          type="file"
          id="file-upload"
          className="hidden"
          accept=".dwg"
          multiple
          onChange={handleFileSelect}
        />
        <Button
          type="button"
          variant="outline"
          onClick={() => document.getElementById("file-upload")?.click()}
        >
          <File className="h-4 w-4 mr-2" />
          Sélectionner des fichiers
        </Button>
      </div>

      {fileObjects.length > 0 && (
        <div className="space-y-2">
          {fileObjects.map((fileObj, index) => (
            <Card key={index} className="p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3 flex-1 min-w-0">
                  {fileObj.status === "error" ? (
                    <AlertCircle className="h-5 w-5 text-destructive flex-shrink-0" />
                  ) : fileObj.status === "completed" ? (
                    <CheckCircle2 className="h-5 w-5 text-green-600 flex-shrink-0" />
                  ) : (
                    <File className="h-5 w-5 text-muted-foreground flex-shrink-0" />
                  )}
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">{fileObj.file.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {formatFileSize(fileObj.file.size)}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  {fileObj.status === "uploading" && (
                    <div className="w-32">
                      <Progress value={fileObj.progress} className="h-2" />
                    </div>
                  )}
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => removeFile(index)}
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}

      {completedFiles.length > 0 && (
        <input type="hidden" name="fileIds" value={JSON.stringify(completedFiles.map(f => f.id))} />
      )}
    </div>
  )
}
