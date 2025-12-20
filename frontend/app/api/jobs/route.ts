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

  const job = await prisma.job.create({
    data: {
      userId: session.user.id,
      jobType,
      inputFiles: inputFiles || [],
      parameters,
      status: "queued",
    },
  })

  // TODO: Add to queue via backend API or trigger worker
  // For now, queue will be processed separately

  return NextResponse.json({ success: true, data: { job } }, { status: 201 })
}

