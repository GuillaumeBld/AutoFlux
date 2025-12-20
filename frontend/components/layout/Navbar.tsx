"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Zap } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export function Navbar() {
  const pathname = usePathname()

  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-green-600 to-emerald-600">
            <Zap className="h-5 w-5 text-white" />
          </div>
          <span className="text-xl font-bold text-gradient">AutoFlux</span>
        </Link>

        <div className="flex items-center gap-6">
          <Link
            href="/features"
            className={cn(
              "text-sm font-medium transition-colors hover:text-primary",
              pathname === "/features" ? "text-primary" : "text-muted-foreground"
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

