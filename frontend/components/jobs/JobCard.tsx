"use client"

import Link from "next/link"
import { Clock, CheckCircle2, XCircle, Loader2, FileText, Calendar } from "lucide-react"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { JOB_STATUS, JOB_STATUS_LABELS } from "@/lib/constants"
import { formatDate } from "@/lib/utils"
import { cn } from "@/lib/utils"

interface JobCardProps {
  job: {
    id: string
    jobType: string
    status: string
    progress?: number
    createdAt: string
    completedAt?: string | null
    inputFiles?: any[]
  }
}

const statusConfig = {
  [JOB_STATUS.QUEUED]: {
    icon: Clock,
    color: "text-yellow-600 dark:text-yellow-400",
    bgColor: "bg-yellow-100 dark:bg-yellow-900/20",
  },
  [JOB_STATUS.PROCESSING]: {
    icon: Loader2,
    color: "text-blue-600 dark:text-blue-400",
    bgColor: "bg-blue-100 dark:bg-blue-900/20",
  },
  [JOB_STATUS.COMPLETED]: {
    icon: CheckCircle2,
    color: "text-green-600 dark:text-green-400",
    bgColor: "bg-green-100 dark:bg-green-900/20",
  },
  [JOB_STATUS.FAILED]: {
    icon: XCircle,
    color: "text-red-600 dark:text-red-400",
    bgColor: "bg-red-100 dark:bg-red-900/20",
  },
  [JOB_STATUS.CANCELLED]: {
    icon: XCircle,
    color: "text-gray-600 dark:text-gray-400",
    bgColor: "bg-gray-100 dark:bg-gray-900/20",
  },
}

export function JobCard({ job }: JobCardProps) {
  const { id, jobType, status, progress, createdAt, completedAt, inputFiles } = job
  const statusKey = status as keyof typeof JOB_STATUS
  const config = statusConfig[statusKey] || statusConfig[JOB_STATUS.QUEUED]
  const Icon = config.icon
  const isProcessing = status === "processing"
  const fileCount = inputFiles?.length || 0

  return (
    <Card className="card-hover group border-2 border-gray-700/50 cursor-pointer">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <CardTitle className="text-lg mb-2 group-hover:text-primary transition-colors">
              {jobType.replace("_", " ").replace(/\b\w/g, (l) => l.toUpperCase())}
            </CardTitle>
            <div className="flex items-center gap-4 text-sm text-gray-400">
              <div className="flex items-center gap-1">
                <Calendar className="h-4 w-4" />
                {formatDate(createdAt)}
              </div>
              {fileCount !== undefined && (
                <div className="flex items-center gap-1">
                  <FileText className="h-4 w-4" />
                  {fileCount} fichier{fileCount > 1 ? "s" : ""}
                </div>
              )}
            </div>
          </div>
          <div className={cn("flex items-center gap-2 px-3 py-1 rounded-full", config.bgColor)}>
            <Icon className={cn("h-4 w-4", config.color, isProcessing && "animate-spin")} />
            <span className={cn("text-sm font-medium", config.color)}>
              {JOB_STATUS_LABELS[statusKey] || status}
            </span>
          </div>
        </div>
      </CardHeader>
      
      {isProcessing && progress !== undefined && (
        <CardContent>
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Progression</span>
              <span className="font-medium">{progress}%</span>
            </div>
            <Progress value={progress} className="h-2" />
          </div>
        </CardContent>
      )}
      
      <CardFooter className="flex justify-between">
        <Button variant="ghost" size="sm" asChild className="hover:bg-gray-900/80 hover:scale-105">
          <Link href={`/dashboard/jobs/${id}`} className="group/link">
            Voir les détails
            <span className="inline-block ml-1 transition-transform duration-150 group-hover/link:translate-x-1">→</span>
          </Link>
        </Button>
        {status === JOB_STATUS.COMPLETED && (
          <Button variant="gradient" size="sm" className="hover:scale-105">
            Télécharger
          </Button>
        )}
      </CardFooter>
    </Card>
  )
}

