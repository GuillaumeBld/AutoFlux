import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"
import api from "@/lib/api"
import type { Job, CreateJobDto } from "@/types"

export function useJobs() {
  return useQuery({
    queryKey: ["jobs"],
    queryFn: async () => {
      const response = await api.get("/jobs")
      return response.data.data as Job[]
    },
  })
}

export function useJob(id: string) {
  return useQuery({
    queryKey: ["jobs", id],
    queryFn: async () => {
      const response = await api.get(`/jobs/${id}`)
      return response.data.data as Job
    },
    enabled: !!id,
  })
}

export function useCreateJob() {
  const queryClient = useQueryClient()
  
  return useMutation({
    mutationFn: async (data: CreateJobDto) => {
      const response = await api.post("/jobs", data)
      return response.data.data as Job
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["jobs"] })
    },
  })
}


