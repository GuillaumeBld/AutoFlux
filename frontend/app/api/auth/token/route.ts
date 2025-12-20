import { NextRequest, NextResponse } from "next/server"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import jwt from "jsonwebtoken"

export async function GET(req: NextRequest) {
  const session = await getServerSession(authOptions)
  
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const secret = process.env.NEXTAUTH_SECRET || process.env.JWT_SECRET || "secret"
  const token = jwt.sign(
    {
      id: session.user.id,
      email: session.user.email,
    },
    secret,
    { expiresIn: "1h" }
  )

  return NextResponse.json({ token })
}


