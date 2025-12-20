"use client"

import { useQuery } from "@tanstack/react-query"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Briefcase, FileText, CheckCircle2, Clock, TrendingUp } from "lucide-react"
import { JobList } from "@/components/jobs/JobList"
import { jobs } from "@/lib/api"
import { cn } from "@/lib/utils"
import { Loader2 } from "lucide-react"

export default function DashboardPage() {
  const { data: jobsData } = useQuery({
    queryKey: ["jobs"],
    queryFn: async () => {
      const res = await jobs.list()
      return res
    },
  })

  const jobsList = jobsData?.data?.jobs || []
  const completed = jobsList.filter((j: any) => j.status === "completed").length
  const processing = jobsList.filter((j: any) => j.status === "processing" || j.status === "queued").length
  const totalFiles = jobsList.reduce((acc: number, job: any) => acc + (job.inputFiles?.length || 0), 0)
  const successRate = jobsList.length > 0 ? ((completed / jobsList.length) * 100).toFixed(1) : 0

  const stats = [
    {
      title: "Jobs actifs",
      value: processing.toString(),
      description: `${jobsList.length} au total`,
      icon: Briefcase,
      trend: "up" as const,
    },
    {
      title: "Fichiers traités",
      value: totalFiles.toString(),
      description: "Total",
      icon: FileText,
      trend: "up" as const,
    },
    {
      title: "Taux de réussite",
      value: `${successRate}%`,
      description: `${completed} terminés`,
      icon: CheckCircle2,
      trend: "up" as const,
    },
    {
      title: "Jobs terminés",
      value: completed.toString(),
      description: "Au total",
      icon: Clock,
      trend: "up" as const,
    },
  ]

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Tableau de bord</h1>
        <p className="text-muted-foreground mt-1">
          Vue d&apos;ensemble de votre activité
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon
          return (
            <Card key={stat.title} className="card-hover">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  {stat.title}
                </CardTitle>
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10">
                  <Icon className="h-4 w-4 text-primary" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stat.value}</div>
                <div className="flex items-center gap-1 text-xs text-muted-foreground mt-1">
                  <TrendingUp className={cn(
                    "h-3 w-3",
                    stat.trend === "up" ? "text-green-600" : "text-red-600 rotate-180"
                  )} />
                  {stat.description}
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      <div>
        <h2 className="text-2xl font-semibold tracking-tight mb-4">Jobs récents</h2>
        <JobList />
      </div>
    </div>
  )
}
