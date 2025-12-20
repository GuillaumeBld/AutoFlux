import axios from "axios"

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001",
  headers: {
    "Content-Type": "application/json",
  },
})

// Add auth token to requests
api.interceptors.request.use((config) => {
  // Token will be added via middleware or manually
  return config
})

export const jobs = {
  list: () => api.get("/api/jobs"),
  get: (id: string) => api.get(`/api/jobs/${id}`),
  create: (data: any) => api.post("/api/jobs", data),
  cancel: (id: string) => api.delete(`/api/jobs/${id}`),
}

export const files = {
  list: () => api.get("/api/files"),
  get: (id: string) => api.get(`/api/files/${id}`),
  upload: (file: File, onProgress?: (progress: number) => void) => {
    const formData = new FormData()
    formData.append("file", file)
    return api.post("/api/files/upload", formData, {
      headers: { "Content-Type": "multipart/form-data" },
      onUploadProgress: (progressEvent) => {
        if (onProgress && progressEvent.total) {
          onProgress(Math.round((progressEvent.loaded * 100) / progressEvent.total))
        }
      },
    })
  },
  delete: (id: string) => api.delete(`/api/files/${id}`),
  download: (id: string) => api.get(`/api/files/${id}/download`),
}

export const templates = {
  list: () => api.get("/api/templates"),
  get: (id: string) => api.get(`/api/templates/${id}`),
  create: (data: any) => api.post("/api/templates", data),
  update: (id: string, data: any) => api.patch(`/api/templates/${id}`, data),
  delete: (id: string) => api.delete(`/api/templates/${id}`),
}

export default api
