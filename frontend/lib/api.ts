import axios from "axios"

// Helper to get auth token from session
const getAuthToken = async (): Promise<string | null> => {
  if (typeof window === "undefined") return null
  
  try {
    const { getSession } = await import("next-auth/react")
    const session = await getSession()
    if (!session) return null
    
    // For NextAuth, token is in the session cookie
    // We need to get it from the API route that handles auth
    const res = await fetch("/api/auth/session")
    const data = await res.json()
    return data.accessToken || null
  } catch {
    return null
  }
}

// Axios instance for hooks
const api = axios.create({
  baseURL: "/api",
  headers: {
    "Content-Type": "application/json",
  },
})

// Add request interceptor to include auth token
api.interceptors.request.use(async (config) => {
  const token = await getAuthToken()
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

export default api

export const jobs = {
  list: async () => {
    const res = await fetch("/api/jobs")
    if (!res.ok) throw new Error(`Failed to fetch jobs: ${res.statusText}`)
    return res.json()
  },
  get: async (id: string) => {
    const res = await fetch(`/api/jobs/${id}`)
    if (!res.ok) throw new Error(`Failed to fetch job: ${res.statusText}`)
    return res.json()
  },
  create: async (data: any) => {
    const res = await fetch("/api/jobs", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    })
    if (!res.ok) {
      const error = await res.json()
      throw new Error(error.error || `Failed to create job: ${res.statusText}`)
    }
    return res.json()
  },
  cancel: async (id: string) => {
    const res = await fetch(`/api/jobs/${id}`, { method: "DELETE" })
    if (!res.ok) throw new Error(`Failed to cancel job: ${res.statusText}`)
    return res.json()
  },
}

export const files = {
  list: async () => {
    const res = await fetch("/api/files")
    return res.json()
  },
  get: async (id: string) => {
    const res = await fetch(`/api/files/${id}`)
    return res.json()
  },
  upload: async (file: File, onProgress?: (progress: number) => void) => {
    const formData = new FormData()
    formData.append("file", file)
    
    const xhr = new XMLHttpRequest()
    
    return new Promise((resolve, reject) => {
      xhr.upload.addEventListener("progress", (e) => {
        if (e.lengthComputable && onProgress) {
          onProgress(Math.round((e.loaded * 100) / e.total))
        }
      })
      
      xhr.addEventListener("load", () => {
        if (xhr.status === 201) {
          resolve(JSON.parse(xhr.responseText))
        } else {
          reject(new Error("Upload failed"))
        }
      })
      
      xhr.addEventListener("error", () => reject(new Error("Upload failed")))
      
      xhr.open("POST", "/api/files/upload")
      xhr.send(formData)
    })
  },
  delete: async (id: string) => {
    const res = await fetch(`/api/files/${id}`, { method: "DELETE" })
    return res.json()
  },
}

export const templates = {
  list: async () => {
    const res = await fetch("/api/templates")
    return res.json()
  },
}
