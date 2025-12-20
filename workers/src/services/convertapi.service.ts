import fetch from "node-fetch"

const CONVERTAPI_SECRET = process.env.CONVERTAPI_SECRET || ""
const CONVERTAPI_URL = "https://v2.convertapi.com"

export interface ConversionOptions {
  format: "pdf" | "png" | "jpeg"
  quality?: "low" | "medium" | "high"
}

export class ConvertAPIService {
  async convertDWG(fileUrl: string, options: ConversionOptions): Promise<string> {
    const endpoint = `${CONVERTAPI_URL}/convert/dwg/to/${options.format}`
    
    const params = new URLSearchParams({
      Secret: CONVERTAPI_SECRET,
      File: fileUrl,
      StoreFile: "true",
    })

    if (options.quality) {
      params.append("Quality", options.quality === "high" ? "100" : options.quality === "medium" ? "75" : "50")
    }

    const response = await fetch(endpoint, {
      method: "POST",
      body: params,
    })

    if (!response.ok) {
      throw new Error(`ConvertAPI error: ${response.statusText}`)
    }

    const result = await response.json() as any
    return result.Files[0]?.Url || ""
  }

  async convertBatch(fileUrls: string[], options: ConversionOptions): Promise<string[]> {
    const results = await Promise.all(
      fileUrls.map(url => this.convertDWG(url, options))
    )
    return results
  }
}

export const convertAPI = new ConvertAPIService()


