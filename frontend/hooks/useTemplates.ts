import { useQuery } from "@tanstack/react-query"
import api from "@/lib/api"

export interface Template {
  id: string
  name: string
  description?: string
  outputFormat: "pdf" | "png" | "jpeg"
  createdAt: string
}

export function useTemplates() {
  return useQuery({
    queryKey: ["templates"],
    queryFn: async () => {
      const response = await api.get("/templates")
      return response.data.data as Template[]
    },
  })
}


