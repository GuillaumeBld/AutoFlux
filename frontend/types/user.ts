export interface User {
  id: string
  email: string
  name: string
  subscriptionTier: "free" | "pro" | "enterprise"
  createdAt: string
  updatedAt: string
}

export interface LoginDto {
  email: string
  password: string
}

export interface RegisterDto {
  name: string
  email: string
  password: string
}


