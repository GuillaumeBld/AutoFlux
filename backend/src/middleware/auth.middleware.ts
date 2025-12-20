import { Request, Response, NextFunction } from "express"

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
  const token = req.headers.authorization?.replace("Bearer ", "")
  
  if (!token) {
    return res.status(401).json({ error: "Unauthorized" })
  }

  // TODO: Verify JWT token and set req.user
  // For now, placeholder
  next()
}

