"use client"

import { Progress } from "@/components/ui/progress"
import { cn } from "@/lib/utils"

interface JobProgressProps {
  progress: number
  className?: string
  showLabel?: boolean
}

export function JobProgress({ progress, className, showLabel = true }: JobProgressProps) {
  return (
    <div className={cn("space-y-2", className)}>
      {showLabel && (
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">Progression</span>
          <span className="font-medium">{Math.round(progress)}%</span>
        </div>
      )}
      <Progress value={progress} className="h-2" />
    </div>
  )
}


