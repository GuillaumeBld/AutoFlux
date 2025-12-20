import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center whitespace-nowrap rounded-lg text-sm font-medium ring-offset-background transition-all duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 active:scale-[0.97] shadow-lg hover:scale-105",
  {
    variants: {
      variant: {
        default: "bg-gray-500 text-white hover:bg-gray-400 border-2 border-gray-400/30 shadow-[0_4px_14px_0_rgba(0,0,0,0.6)] hover:shadow-[0_8px_24px_rgba(0,0,0,0.9)] hover:border-gray-300/60 hover:brightness-110",
        destructive:
          "bg-red-600 text-white hover:bg-red-500 border-2 border-red-500/30 shadow-[0_4px_14px_0_rgba(220,38,38,0.4)] hover:shadow-[0_8px_24px_rgba(220,38,38,0.7)] hover:brightness-110",
        outline:
          "border-2 border-gray-600/50 bg-black/40 backdrop-blur-sm hover:bg-gray-900/80 hover:text-white hover:border-gray-400/80 shadow-[0_2px_8px_rgba(0,0,0,0.4)] hover:shadow-[0_6px_16px_rgba(0,0,0,0.7)] hover:brightness-110",
        secondary:
          "bg-gray-800/80 text-gray-200 hover:bg-gray-700 hover:text-white border border-gray-700/50 shadow-[0_2px_8px_rgba(0,0,0,0.5)] hover:shadow-[0_6px_16px_rgba(0,0,0,0.8)] hover:border-gray-600/70",
        ghost: "hover:bg-gray-900/80 hover:text-white border border-transparent hover:border-gray-700/50 hover:shadow-[0_2px_8px_rgba(0,0,0,0.4)]",
        link: "text-gray-400 underline-offset-4 hover:text-white hover:underline hover:decoration-2",
        gradient: "gradient-primary text-black border-2 border-white/20 hover:opacity-95 hover:brightness-110 shadow-[0_4px_16px_rgba(255,255,255,0.1)] hover:shadow-[0_8px_28px_rgba(255,255,255,0.2)]",
      },
      size: {
        default: "h-10 px-4 py-2",
        sm: "h-9 rounded-md px-3",
        lg: "h-11 rounded-md px-8",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button"
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    )
  }
)
Button.displayName = "Button"

export { Button, buttonVariants }

