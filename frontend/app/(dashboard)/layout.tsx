import { redirect } from "next/navigation"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { Header } from "@/components/layout/Header"
import { Sidebar } from "@/components/layout/Sidebar"

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const session = await getServerSession(authOptions)
  
  if (!session) {
    redirect("/login")
  }

  return (
    <div className="flex min-h-screen flex-col relative">
      <Header />
      <div className="flex flex-1 relative z-10">
        <Sidebar />
        <main className="flex-1 lg:pl-64 relative z-10 w-full">
          <div className="container py-4 sm:py-6 lg:py-8 px-4 sm:px-6">
            {children}
          </div>
        </main>
      </div>
    </div>
  )
}
