import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { QueryProvider } from "@/components/providers/QueryProvider"
import { AuthProvider } from "@/components/providers/AuthProvider"
import ArchitectBackground from "@/components/layout/ArchitectBackground"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "AutoFlux - Traitement automatisé de fichiers AutoCAD DWG",
  description: "Plateforme SaaS pour le traitement automatisé par lots de fichiers AutoCAD DWG",
}

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr" className="dark" style={{ overflowX: 'hidden', width: '100%' }}>
      <body className={inter.className} style={{ overflowX: 'hidden', width: '100%', position: 'relative' }}>
        <ArchitectBackground />
        <div className="relative z-10" style={{ width: '100%', overflowX: 'hidden' }}>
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

