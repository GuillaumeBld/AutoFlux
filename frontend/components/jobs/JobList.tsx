"use client"

import { JobCard } from "./JobCard"
import { Button } from "@/components/ui/button"
import { Plus } from "lucide-react"

// Mock data - replace with actual data fetching
const mockJobs = [
  {
    id: "1",
    name: "Conversion Projet A",
    status: "completed" as const,
    createdAt: new Date().toISOString(),
    completedAt: new Date().toISOString(),
    fileCount: 5,
  },
  {
    id: "2",
    name: "Conversion Projet B",
    status: "processing" as const,
    progress: 65,
    createdAt: new Date().toISOString(),
    fileCount: 3,
  },
  {
    id: "3",
    name: "Conversion Projet C",
    status: "pending" as const,
    createdAt: new Date().toISOString(),
    fileCount: 2,
  },
]

export function JobList() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Jobs</h1>
          <p className="text-muted-foreground mt-1">
            Gérez vos jobs de traitement DWG
          </p>
        </div>
        <Button variant="gradient" size="lg">
          <Plus className="h-5 w-5 mr-2" />
          Nouveau Job
        </Button>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {mockJobs.map((job) => (
          <JobCard key={job.id} {...job} />
        ))}
      </div>

      {mockJobs.length === 0 && (
        <div className="text-center py-12">
          <p className="text-muted-foreground mb-4">Aucun job pour le moment</p>
          <Button variant="gradient">
            <Plus className="h-5 w-5 mr-2" />
            Créer votre premier job
          </Button>
        </div>
      )}
    </div>
  )
}

