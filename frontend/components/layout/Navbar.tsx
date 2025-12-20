"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Zap } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export function Navbar() {
  const pathname = usePathname()

  return (
    <nav className="sticky top-0 z-50 w-full border-b-2 border-gray-700/50 bg-black/95 backdrop-blur-xl supports-[backdrop-filter]:bg-black/90 shadow-[0_4px_20px_rgba(0,0,0,0.5)]">
      <div className="container flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-gray-400 via-gray-300 to-white shadow-[0_4px_12px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(255,255,255,0.2)] border border-white/20">
            <Zap className="h-5 w-5 text-white" />
          </div>
          <span className="text-xl font-bold text-gradient">AutoFlux</span>
        </Link>

        <div className="flex items-center gap-6">
          <Link
            href="/features"
            className={cn(
              "text-sm font-medium transition-all duration-150 ease-out hover:text-white hover:scale-105",
              pathname === "/features" ? "text-white" : "text-gray-400"
            )}
          >
            Fonctionnalités
          </Link>
          <Link
            href="/pricing"
            className={cn(
              "text-sm font-medium transition-colors hover:text-primary",
              pathname === "/pricing" ? "text-primary" : "text-muted-foreground"
            )}
          >
            Tarification
          </Link>
          <Link
            href="/docs"
            className={cn(
              "text-sm font-medium transition-colors hover:text-primary",
              pathname === "/docs" ? "text-primary" : "text-muted-foreground"
            )}
          >
            Documentation
          </Link>
          <div className="flex items-center gap-3">
            <Button variant="ghost" asChild>
              <Link href="/login">Connexion</Link>
            </Button>
            <Button variant="gradient" asChild>
              <Link href="/register">Commencer</Link>
            </Button>
          </div>
        </div>
      </div>
    </nav>
  )
}

