import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { QueryProvider } from "@/components/providers/QueryProvider"
import { AuthProvider } from "@/components/providers/AuthProvider"
import { ArchitectBackground } from "@/components/layout/ArchitectBackground"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "AutoFlux - Traitement automatisé de fichiers AutoCAD DWG",
  description: "Plateforme SaaS pour le traitement automatisé par lots de fichiers AutoCAD DWG",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr" className="dark">
      <body className={inter.className}>
        <ArchitectBackground />
        <div className="relative z-10">
          <QueryProvider>
            <AuthProvider>
              {children}
            </AuthProvider>
          </QueryProvider>
        </div>
      </body>
    </html>
  )
}

