"use client"

import { Clock, CheckCircle2, XCircle, Loader2 } from "lucide-react"
import { JOB_STATUS, JOB_STATUS_LABELS } from "@/lib/constants"
import { cn } from "@/lib/utils"

interface JobStatusProps {
  status: string
  className?: string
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

export function JobStatus({ status, className }: JobStatusProps) {
  const statusKey = status as keyof typeof JOB_STATUS
  const config = statusConfig[statusKey] || statusConfig[JOB_STATUS.QUEUED]
  const Icon = config.icon
  const isProcessing = status === JOB_STATUS.PROCESSING

  return (
    <div className={cn("inline-flex items-center gap-2 px-3 py-1.5 rounded-full", config.bgColor, className)}>
      <Icon className={cn("h-4 w-4", config.color, isProcessing && "animate-spin")} />
      <span className={cn("text-sm font-medium", config.color)}>
        {JOB_STATUS_LABELS[statusKey] || status}
      </span>
    </div>
  )
}

