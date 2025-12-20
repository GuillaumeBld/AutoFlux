import { Request, Response, NextFunction } from "express"
import jwt from "jsonwebtoken"
import { prisma } from "../config/database"

declare global {
  namespace Express {
    interface Request {
      user?: {
        id: string
        email: string
      }
    }
  }
}

export async function authMiddleware(req: Request, res: Response, next: NextFunction) {
  try {
    const authHeader = req.headers.authorization
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({ error: "Unauthorized - No token provided" })
    }

    const token = authHeader.replace("Bearer ", "")
    const jwtSecret = process.env.NEXTAUTH_SECRET || process.env.JWT_SECRET

    if (!jwtSecret) {
      console.error("JWT_SECRET not configured")
      return res.status(500).json({ error: "Server configuration error" })
    }

    try {
      const decoded = jwt.verify(token, jwtSecret) as { id: string; email: string }
      
      // Verify user exists
      const user = await prisma.user.findUnique({
        where: { id: decoded.id },
        select: { id: true, email: true, deletedAt: true },
      })

      if (!user || user.deletedAt) {
        return res.status(401).json({ error: "Unauthorized - User not found" })
      }

      req.user = {
        id: user.id,
        email: user.email,
      }

      next()
    } catch (jwtError) {
      return res.status(401).json({ error: "Unauthorized - Invalid token" })
    }
  } catch (error) {
    console.error("Auth middleware error:", error)
    return res.status(500).json({ error: "Internal server error" })
  }
}
