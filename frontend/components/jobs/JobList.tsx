"use client"

import { useQuery } from "@tanstack/react-query"
import { jobs } from "@/lib/api"
import { JobCard } from "./JobCard"
import { Loader2 } from "lucide-react"

export function JobList() {
  const { data, isLoading } = useQuery({
    queryKey: ["jobs"],
    queryFn: async () => {
      const res = await jobs.list()
      return res.data
    },
  })

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
      </div>
    )
  }

  if (!data?.jobs || data.jobs.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground">Aucun job trouvé</p>
      </div>
    )
  }

  return (
    <div className="grid gap-4">
      {data.jobs.map((job: any) => (
        <JobCard key={job.id} job={job} />
      ))}
    </div>
  )
}
