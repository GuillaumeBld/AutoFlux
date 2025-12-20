"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Briefcase, FileText, CheckCircle2, Clock, TrendingUp } from "lucide-react"
import { JobList } from "@/components/jobs/JobList"
import { cn } from "@/lib/utils"

const stats = [
  {
    title: "Jobs actifs",
    value: "12",
    description: "+3 ce mois",
    icon: Briefcase,
    trend: "up",
  },
  {
    title: "Fichiers traités",
    value: "1,234",
    description: "+12% ce mois",
    icon: FileText,
    trend: "up",
  },
  {
    title: "Taux de réussite",
    value: "98.5%",
    description: "+2.1% ce mois",
    icon: CheckCircle2,
    trend: "up",
  },
  {
    title: "Temps moyen",
    value: "2.3 min",
    description: "-0.5 min ce mois",
    icon: Clock,
    trend: "down",
  },
]

export default function DashboardPage() {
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

