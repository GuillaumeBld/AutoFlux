"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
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

export function Sidebar() {
  const pathname = usePathname()

  return (
    <aside className="hidden lg:flex lg:flex-col lg:w-64 lg:fixed lg:inset-y-0 lg:pt-16">
      <div className="flex flex-col flex-grow border-r border-gray-800 bg-black/50 backdrop-blur-sm overflow-y-auto">
        <nav className="flex-1 px-4 py-6 space-y-2">
          {navigation.map((item) => {
            const isActive = pathname === item.href || pathname?.startsWith(item.href + "/")
            return (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  "group flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-all duration-200",
                  isActive
                    ? "bg-gray-800 text-white shadow-sm"
                    : "text-gray-400 hover:text-white hover:bg-gray-900"
                )}
              >
                <item.icon
                  className={cn(
                    "mr-3 h-5 w-5 flex-shrink-0 transition-colors",
                    isActive ? "text-white" : "text-gray-400 group-hover:text-white"
                  )}
                />
                {item.name}
              </Link>
            )
          })}
        </nav>
        
        <div className="p-4 border-t border-gray-800">
          <div className="rounded-lg bg-gradient-to-br from-gray-900 to-black border border-gray-700 p-4">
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
              className="text-xs font-medium text-gray-300 hover:text-white hover:underline transition-colors"
            >
              En savoir plus →
            </Link>
          </div>
        </div>
      </div>
    </aside>
  )
}

