"use client"

import { File, Download, Trash2, Calendar } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { formatDate, formatFileSize } from "@/lib/utils"

// Mock data
const mockFiles = [
  {
    id: "1",
    name: "projet-architecture.dwg",
    size: 5242880,
    uploadedAt: new Date().toISOString(),
    type: "dwg",
  },
  {
    id: "2",
    name: "plan-etage-1.dwg",
    size: 3145728,
    uploadedAt: new Date().toISOString(),
    type: "dwg",
  },
]

export function FileList() {
  return (
    <div className="space-y-4">
      {mockFiles.map((file) => (
        <Card key={file.id} className="card-hover cursor-pointer group">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4 flex-1 min-w-0">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                  <File className="h-5 w-5 text-primary" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium truncate">{file.name}</p>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground mt-1">
                    <span>{formatFileSize(file.size)}</span>
                    <div className="flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      {formatDate(file.uploadedAt)}
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Button variant="ghost" size="icon" className="hover:bg-gray-900/80 hover:scale-110 hover:text-white">
                  <Download className="h-4 w-4 transition-transform duration-150 hover:-translate-y-0.5" />
                </Button>
                <Button variant="ghost" size="icon" className="hover:bg-red-900/30 hover:scale-110 hover:text-red-400">
                  <Trash2 className="h-4 w-4 transition-transform duration-150 hover:rotate-12" />
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}

