import { NextRequest, NextResponse } from "next/server"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { prisma } from "@/lib/prisma"

export async function GET(req: NextRequest) {
  const session = await getServerSession(authOptions)
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const jobs = await prisma.job.findMany({
    where: { userId: session.user.id },
    orderBy: { createdAt: "desc" },
    take: 50,
  })

  return NextResponse.json({ success: true, data: { jobs } })
}

export async function POST(req: NextRequest) {
  const session = await getServerSession(authOptions)
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const { jobType, inputFiles, parameters } = await req.json()

  // Check credits before creating job
  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
    select: { creditsRemaining: true, subscriptionTier: true },
  })

  if (!user) {
    return NextResponse.json({ error: "User not found" }, { status: 404 })
  }

  const fileCount = inputFiles?.length || 0
  const isEnterprise = user.subscriptionTier === "enterprise"
  
  if (!isEnterprise && user.creditsRemaining < fileCount) {
    return NextResponse.json(
      { error: "Insufficient credits", creditsRemaining: user.creditsRemaining },
      { status: 402 }
    )
  }

  // Create job
  const job = await prisma.job.create({
    data: {
      userId: session.user.id,
      jobType,
      inputFiles: inputFiles || [],
      parameters,
      status: "queued",
    },
  })

  // Deduct credits (if not enterprise)
  if (!isEnterprise) {
    await prisma.user.update({
      where: { id: session.user.id },
      data: { creditsRemaining: { decrement: fileCount } },
    })
  }

  // Trigger backend API to add to queue (if backend URL is configured)
  const backendUrl = process.env.BACKEND_URL
  if (backendUrl) {
    try {
      // Generate JWT token for backend API
      const jwt = require("jsonwebtoken")
      const token = jwt.sign(
        { id: session.user.id, email: session.user.email },
        process.env.NEXTAUTH_SECRET || process.env.JWT_SECRET || "secret",
        { expiresIn: "1h" }
      )

      await fetch(`${backendUrl}/api/jobs/${job.id}/queue`, {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      })
    } catch (error) {
      console.error("Failed to add job to queue:", error)
      // Job is still created, worker can pick it up later
    }
  }

  return NextResponse.json({ success: true, data: { job } }, { status: 201 })
}

