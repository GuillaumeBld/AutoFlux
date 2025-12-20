import { useQuery } from "@tanstack/react-query"
import api from "@/lib/api"
import type { File } from "@/types"

export function useFiles() {
  return useQuery({
    queryKey: ["files"],
    queryFn: async () => {
      const response = await api.get("/files")
      return response.data.data as File[]
    },
  })
}


