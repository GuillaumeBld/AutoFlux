"use client"

import { useState, useEffect } from "react"
import { Menu } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { Logo } from "@/components/ui/Logo"
import { usePathname } from "next/navigation"
import Link from "next/link"
import {
  LayoutDashboard,
  Briefcase,
  FolderOpen,
  FileText,
  Settings,
  Zap,
} from "lucide-react"
import { cn } from "@/lib/utils"

const navigation = [
  { name: "Tableau de bord", href: "/dashboard", icon: LayoutDashboard },
  { name: "Jobs", href: "/jobs", icon: Briefcase },
  { name: "Fichiers", href: "/files", icon: FolderOpen },
  { name: "Modèles", href: "/templates", icon: FileText },
  { name: "Paramètres", href: "/settings", icon: Settings },
]

export function SidebarMobileButton() {
  const pathname = usePathname()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  // Close menu when route changes
  useEffect(() => {
    setMobileMenuOpen(false)
  }, [pathname])

  return (
    <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
      <SheetTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="lg:hidden hover:bg-gray-900/80"
        >
          <Menu className="h-5 w-5" />
          <span className="sr-only">Toggle menu</span>
        </Button>
      </SheetTrigger>
      <SheetContent side="left" className="w-[280px] sm:w-[320px] border-2 border-gray-700/50 p-0">
        <SheetHeader className="px-6 py-4 border-b-2 border-gray-700/50">
          <SheetTitle className="text-left">
            <Logo size="md" href="/dashboard" />
          </SheetTitle>
        </SheetHeader>
        
        <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto">
          {navigation.map((item) => {
            const isActive = pathname === item.href || pathname?.startsWith(item.href + "/")
            return (
              <Link
                key={item.name}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className={cn(
                  "group flex items-center px-4 py-3 text-base font-medium rounded-xl transition-all duration-150 ease-out border",
                  isActive
                    ? "bg-gray-800/80 text-white shadow-[0_4px_12px_rgba(0,0,0,0.5)] border-gray-600/50"
                    : "text-gray-400 hover:text-white hover:bg-gray-900/80 hover:border-gray-600/50 hover:shadow-[0_4px_12px_rgba(0,0,0,0.4)]"
                )}
              >
                <item.icon
                  className={cn(
                    "mr-3 h-5 w-5 flex-shrink-0 transition-all duration-150",
                    isActive ? "text-white" : "text-gray-400 group-hover:text-white group-hover:scale-110"
                  )}
                />
                {item.name}
              </Link>
            )
          })}
        </nav>
        
        <div className="p-4 border-t-2 border-gray-700/50">
          <div className="rounded-xl bg-gradient-to-br from-gray-900/90 to-black/90 border-2 border-gray-700/50 p-4 shadow-[0_4px_16px_rgba(0,0,0,0.5)]">
            <div className="flex items-center gap-2 mb-2">
              <Zap className="h-5 w-5 text-gray-300" />
              <span className="text-sm font-semibold text-white">
                AutoFlux Pro
              </span>
            </div>
            <p className="text-xs text-gray-400 mb-3">
              Passez à la version Pro pour débloquer toutes les fonctionnalités.
            </p>
            <Link
              href="/settings/subscription"
              onClick={() => setMobileMenuOpen(false)}
              className="text-xs font-medium text-gray-300 hover:text-white hover:underline transition-colors"
            >
              En savoir plus →
            </Link>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  )
}

