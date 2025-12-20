"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Logo } from "@/components/ui/Logo"
import { cn } from "@/lib/utils"

export function Navbar() {
  const pathname = usePathname()

  return (
    <nav className="sticky top-0 z-50 w-full border-b-2 border-gray-700/50 bg-black/95 backdrop-blur-xl supports-[backdrop-filter]:bg-black/90 shadow-[0_4px_20px_rgba(0,0,0,0.5)]">
      <div className="container flex h-16 items-center justify-between">
        <Logo size="md" />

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
              "text-sm font-medium transition-all duration-150 ease-out hover:text-white hover:scale-105",
              pathname === "/pricing" ? "text-white" : "text-gray-400"
            )}
          >
            Tarification
          </Link>
          <Link
            href="/docs"
            className={cn(
              "text-sm font-medium transition-all duration-150 ease-out hover:text-white hover:scale-105",
              pathname === "/docs" ? "text-white" : "text-gray-400"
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

