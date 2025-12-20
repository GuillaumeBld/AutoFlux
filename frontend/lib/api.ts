export const jobs = {
  list: async () => {
    const res = await fetch("/api/jobs")
    return res.json()
  },
  get: async (id: string) => {
    const res = await fetch(`/api/jobs/${id}`)
    return res.json()
  },
  create: async (data: any) => {
    const res = await fetch("/api/jobs", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    })
    return res.json()
  },
  cancel: async (id: string) => {
    const res = await fetch(`/api/jobs/${id}`, { method: "DELETE" })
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
