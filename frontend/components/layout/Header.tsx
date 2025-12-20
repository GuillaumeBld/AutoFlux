"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { signOut, useSession } from "next-auth/react"
import { Menu, X, User, LogOut, Settings } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Logo } from "@/components/ui/Logo"
import { SidebarMobileButton } from "@/components/layout/SidebarMobileButton"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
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
      <div className="container flex h-16 items-center justify-between px-4 sm:px-6">
        <div className="flex items-center gap-4 sm:gap-6">
          {/* Mobile Sidebar Toggle - only show on mobile in dashboard */}
          <div className="lg:hidden">
            <SidebarMobileButton />
          </div>
          
          <Logo size="md" href="/dashboard" />
          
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

        <div className="flex items-center gap-2 sm:gap-4">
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
              <span className="hidden lg:inline">Déconnexion</span>
            </Button>
          </div>

          {/* Mobile Menu */}
          <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="md:hidden hover:bg-gray-900/80"
              >
                <Menu className="h-5 w-5" />
                <span className="sr-only">Toggle menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[400px] border-2 border-gray-700/50">
              <SheetHeader>
                <SheetTitle className="text-left">
                  <Logo size="md" href="/dashboard" />
                </SheetTitle>
              </SheetHeader>
              
              <nav className="mt-8 space-y-2">
                {navItems.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={cn(
                      "flex items-center px-4 py-3 text-base font-medium rounded-xl transition-all duration-150 ease-out border",
                      pathname === item.href
                        ? "bg-gray-800/80 text-white shadow-[0_4px_12px_rgba(0,0,0,0.5)] border-gray-600/50"
                        : "text-gray-400 hover:text-white hover:bg-gray-900/80 hover:border-gray-600/50 hover:shadow-[0_4px_12px_rgba(0,0,0,0.4)]"
                    )}
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>
              
              <div className="mt-8 pt-6 border-t-2 border-gray-700/50 space-y-2">
                <Link
                  href="/settings"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-3 px-4 py-3 text-base font-medium text-gray-400 hover:text-white hover:bg-gray-900/80 rounded-xl transition-all duration-150"
                >
                  <Settings className="h-5 w-5" />
                  Paramètres
                </Link>
                {session?.user?.email && (
                  <div className="px-4 py-2 text-sm text-gray-400">
                    <User className="h-4 w-4 inline mr-2" />
                    {session.user.email}
                  </div>
                )}
                <button 
                  onClick={() => {
                    handleSignOut()
                    setMobileMenuOpen(false)
                  }}
                  className="flex items-center gap-3 w-full px-4 py-3 text-base font-medium text-gray-400 hover:text-white hover:bg-gray-900/80 rounded-xl transition-all duration-150"
                >
                  <LogOut className="h-5 w-5" />
                  Déconnexion
                </button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}
