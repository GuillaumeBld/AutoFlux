"use client"

import { useState, useCallback } from "react"
import { Upload, File, X, CheckCircle2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Card } from "@/components/ui/card"
import { formatFileSize } from "@/lib/utils"
import { cn } from "@/lib/utils"

interface FileWithProgress {
  file: File
  progress: number
  status: "uploading" | "completed" | "error"
}

export function FileUpload() {
  const [files, setFiles] = useState<FileWithProgress[]>([])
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
    const fileObjects: FileWithProgress[] = newFiles.map((file) => ({
      file,
      progress: 0,
      status: "uploading" as const,
    }))
    
    setFiles((prev) => [...prev, ...fileObjects])
    
    // Upload files
    const { files: uploadFiles } = await import("@/lib/api")
    fileObjects.forEach(async (fileObj, index) => {
      try {
        const fileIndex = files.length + index
        await uploadFiles.upload(fileObj.file, (progress) => {
          setFiles((prev) => {
            const updated = [...prev]
            updated[fileIndex].progress = progress
            if (progress === 100) {
              updated[fileIndex].status = "completed"
            }
            return updated
          })
        })
      } catch (error) {
        setFiles((prev) => {
          const updated = [...prev]
          updated[files.length + index].status = "error"
          return updated
        })
      }
    })
  }

  const removeFile = (index: number) => {
    setFiles((prev) => prev.filter((_, i) => i !== index))
  }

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

      {files.length > 0 && (
        <div className="space-y-2">
          {files.map((fileObj, index) => (
            <Card key={index} className="p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3 flex-1 min-w-0">
                  <File className="h-5 w-5 text-muted-foreground flex-shrink-0" />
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
                  {fileObj.status === "completed" && (
                    <CheckCircle2 className="h-5 w-5 text-green-600" />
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
    </div>
  )
}

