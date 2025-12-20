"use client"

import { useQuery } from "@tanstack/react-query"
import { jobs } from "@/lib/api"
import { JobCard } from "./JobCard"
import { Loader2, Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export function JobList() {
  const { data, isLoading } = useQuery({
    queryKey: ["jobs"],
    queryFn: async () => {
      const res = await jobs.list()
      return res
    },
  })

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
      </div>
    )
  }

  const jobsList = data?.data?.jobs || []

  if (jobsList.length === 0) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Jobs</h1>
            <p className="text-muted-foreground mt-1">
              Gérez vos jobs de traitement DWG
            </p>
          </div>
          <Button variant="gradient" size="lg" asChild>
            <Link href="/dashboard/jobs/new">
              <Plus className="h-5 w-5 mr-2" />
              Nouveau Job
            </Link>
          </Button>
        </div>
        <div className="text-center py-12">
          <p className="text-muted-foreground mb-4">Aucun job pour le moment</p>
          <Button variant="gradient" asChild>
            <Link href="/dashboard/jobs/new">
              <Plus className="h-5 w-5 mr-2" />
              Créer votre premier job
            </Link>
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Jobs</h1>
          <p className="text-muted-foreground mt-1">
            Gérez vos jobs de traitement DWG
          </p>
        </div>
        <Button variant="gradient" size="lg" asChild>
          <Link href="/dashboard?new=job">
            <Plus className="h-5 w-5 mr-2" />
            Nouveau Job
          </Link>
        </Button>
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {jobsList.map((job: any) => (
          <JobCard key={job.id} job={job} />
        ))}
      </div>
    </div>
  )
}
