"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Logo } from "@/components/ui/Logo"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { Menu, X } from "lucide-react"
import { cn } from "@/lib/utils"

export function Navbar() {
  const pathname = usePathname()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const navLinks = [
    { href: "/features", label: "Fonctionnalités" },
    { href: "/pricing", label: "Tarification" },
    { href: "/docs", label: "Documentation" },
  ]

  return (
    <nav className="sticky top-0 z-50 w-full border-b-2 border-gray-700/50 bg-black/95 backdrop-blur-xl supports-[backdrop-filter]:bg-black/90 shadow-[0_4px_20px_rgba(0,0,0,0.5)]">
      <div className="container flex h-16 items-center justify-between px-4 sm:px-6">
        <Logo size="md" />

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "text-sm font-medium transition-all duration-150 ease-out hover:text-white hover:scale-105",
                pathname === link.href ? "text-white" : "text-gray-400"
              )}
            >
              {link.label}
            </Link>
          ))}
          <div className="flex items-center gap-3">
            <Button variant="ghost" asChild className="hover:bg-gray-900/80">
              <Link href="/login">Connexion</Link>
            </Button>
            <Button variant="gradient" asChild className="hover:scale-105">
              <Link href="/register">Commencer</Link>
            </Button>
          </div>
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
                <Logo size="md" />
              </SheetTitle>
            </SheetHeader>
            
            <nav className="mt-8 space-y-4">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={cn(
                    "block px-4 py-3 text-base font-medium rounded-xl transition-all duration-150 ease-out border",
                    pathname === link.href
                      ? "bg-gray-800/80 text-white shadow-[0_4px_12px_rgba(0,0,0,0.5)] border-gray-600/50"
                      : "text-gray-400 hover:text-white hover:bg-gray-900/80 hover:border-gray-600/50 hover:shadow-[0_4px_12px_rgba(0,0,0,0.4)]"
                  )}
                >
                  {link.label}
                </Link>
              ))}
            </nav>
            
            <div className="mt-8 pt-6 border-t-2 border-gray-700/50 space-y-3">
              <Button variant="outline" className="w-full" asChild onClick={() => setMobileMenuOpen(false)}>
                <Link href="/login">Connexion</Link>
              </Button>
              <Button variant="gradient" className="w-full" asChild onClick={() => setMobileMenuOpen(false)}>
                <Link href="/register">Commencer</Link>
              </Button>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </nav>
  )
}
