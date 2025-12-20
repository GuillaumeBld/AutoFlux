"use client"

import Link from "next/link"
import { cn } from "@/lib/utils"

interface LogoProps {
  className?: string
  size?: "sm" | "md" | "lg"
  showText?: boolean
  href?: string
}

export function Logo({ className, size = "md", showText = true, href = "/" }: LogoProps) {
  const sizeClasses = {
    sm: "h-6 w-6",
    md: "h-8 w-8",
    lg: "h-12 w-12",
  }

  const textSizes = {
    sm: "text-base",
    md: "text-xl",
    lg: "text-2xl",
  }

  return (
    <Link href={href} className={cn("flex items-center gap-2.5 group", className)}>
      <div
        className={cn(
          "relative flex items-center justify-center rounded-lg bg-gradient-to-br from-gray-400 via-gray-300 to-white shadow-[0_4px_12px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(255,255,255,0.2)] border-2 border-white/20 transition-all duration-200 group-hover:scale-110 group-hover:shadow-[0_6px_16px_rgba(0,0,0,0.7),inset_0_1px_0_rgba(255,255,255,0.3)]",
          sizeClasses[size]
        )}
      >
        {/* Architectural blueprint-style logo */}
        <svg
          viewBox="0 0 24 24"
          fill="none"
          className="w-[70%] h-[70%] text-black"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Grid pattern background */}
          <defs>
            <pattern
              id="grid"
              width="4"
              height="4"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 4 0 L 0 0 0 4"
                fill="none"
                stroke="currentColor"
                strokeWidth="0.5"
                opacity="0.3"
              />
            </pattern>
          </defs>
          
          {/* Main shape - architectural blueprint style */}
          <rect
            x="2"
            y="4"
            width="20"
            height="16"
            fill="url(#grid)"
            stroke="currentColor"
            strokeWidth="1.5"
            rx="1"
          />
          
          {/* Inner structure lines */}
          <line
            x1="12"
            y1="4"
            x2="12"
            y2="20"
            stroke="currentColor"
            strokeWidth="1"
            opacity="0.6"
          />
          <line
            x1="2"
            y1="12"
            x2="22"
            y2="12"
            stroke="currentColor"
            strokeWidth="1"
            opacity="0.6"
          />
          
          {/* Corner marks - architectural measurement style */}
          <line
            x1="2"
            y1="4"
            x2="4"
            y2="4"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <line
            x1="2"
            y1="4"
            x2="2"
            y2="6"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <line
            x1="22"
            y1="4"
            x2="20"
            y2="4"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <line
            x1="22"
            y1="4"
            x2="22"
            y2="6"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <line
            x1="2"
            y1="20"
            x2="4"
            y2="20"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <line
            x1="2"
            y1="20"
            x2="2"
            y2="18"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <line
            x1="22"
            y1="20"
            x2="20"
            y2="20"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <line
            x1="22"
            y1="20"
            x2="22"
            y2="18"
            stroke="currentColor"
            strokeWidth="1.5"
          />
        </svg>
      </div>
      {showText && (
        <span
          className={cn(
            "font-bold text-gradient tracking-tight transition-all duration-200 group-hover:scale-105",
            textSizes[size]
          )}
        >
          AutoFlux
        </span>
      )}
    </Link>
  )
}

