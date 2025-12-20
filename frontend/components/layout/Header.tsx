"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { signOut, useSession } from "next-auth/react"
import { Menu, X, Zap, User, LogOut, Settings } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export function Header() {
  const { data: session } = useSession()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const pathname = usePathname()

  const handleSignOut = () => {
    signOut({ callbackUrl: "/login" })
  }

  const navItems = [
    { href: "/dashboard", label: "Tableau de bord" },
    { href: "/jobs", label: "Jobs" },
    { href: "/files", label: "Fichiers" },
    { href: "/templates", label: "Modèles" },
  ]

  return (
    <header className="sticky top-0 z-50 w-full border-b-2 border-gray-700/50 bg-black/95 backdrop-blur-xl supports-[backdrop-filter]:bg-black/90 shadow-[0_4px_20px_rgba(0,0,0,0.5)]">
      <div className="container flex h-16 items-center justify-between">
        <div className="flex items-center gap-6">
          <Link href="/dashboard" className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-gray-400 via-gray-300 to-white shadow-[0_4px_12px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(255,255,255,0.2)] border border-white/20">
              <Zap className="h-5 w-5 text-white" />
            </div>
            <span className="text-xl font-bold text-gradient">AutoFlux</span>
          </Link>
          
          <nav className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "px-4 py-2 text-sm font-medium rounded-lg transition-all duration-150 ease-out",
                  pathname === item.href
                    ? "bg-gray-800/80 text-white shadow-[0_2px_8px_rgba(0,0,0,0.4)]"
                    : "text-gray-400 hover:text-white hover:bg-gray-900/80 hover:shadow-[0_2px_8px_rgba(0,0,0,0.3)]"
                )}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-4">
          <div className="hidden md:flex items-center gap-2">
            <Button variant="ghost" size="icon" asChild className="hover:bg-gray-900/80 hover:scale-110">
              <Link href="/settings">
                <Settings className="h-5 w-5 transition-transform duration-150 hover:rotate-90" />
              </Link>
            </Button>
            <Button variant="ghost" size="icon" title={session?.user?.email} className="hover:bg-gray-900/80 hover:scale-110">
              <User className="h-5 w-5 transition-transform duration-150 hover:scale-110" />
            </Button>
            <Button variant="ghost" size="sm" onClick={handleSignOut} className="hover:bg-gray-900/80 hover:scale-105 group">
              <LogOut className="h-4 w-4 mr-2 transition-transform duration-150 group-hover:translate-x-1" />
              Déconnexion
            </Button>
          </div>

          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </Button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden border-t bg-background">
          <nav className="container py-4 space-y-2">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className={cn(
                  "block px-4 py-2 text-sm font-medium rounded-md transition-all",
                  pathname === item.href
                    ? "bg-primary/10 text-primary"
                    : "text-muted-foreground hover:text-foreground hover:bg-accent"
                )}
              >
                {item.label}
              </Link>
            ))}
            <div className="pt-4 border-t space-y-2">
              <Link
                href="/settings"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-accent rounded-md"
              >
                <Settings className="h-4 w-4" />
                Paramètres
              </Link>
              <button 
                onClick={handleSignOut}
                className="flex items-center gap-2 w-full px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-accent rounded-md"
              >
                <LogOut className="h-4 w-4" />
                Déconnexion
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  )
}

