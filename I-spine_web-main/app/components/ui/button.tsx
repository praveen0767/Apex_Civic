import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-apex-blue focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        // Primary: Civic Blue background, white text
        default: "bg-apex-blue text-white hover:bg-apex-deep shadow-sm hover:shadow-md",
        // Secondary: Light background, deep blue text, subtle border
        secondary: "bg-apex-soft text-apex-deep border border-apex-soft hover:bg-white hover:border-apex-blue/30",
        // Outline: White background, deep blue text, clear border
        outline: "border border-apex-blue text-apex-deep bg-white hover:bg-apex-soft",
        // Ghost: Transparent, civic blue hover
        ghost: "text-apex-charcoal hover:text-apex-blue hover:bg-apex-soft",
        // Destructive: Standard red
        destructive: "bg-red-600 text-white hover:bg-red-700",
        // Link: Text only
        link: "text-apex-blue underline-offset-4 hover:underline",
      },
      size: {
        default: "h-10 px-6 py-2",
        sm: "h-9 px-4 text-xs",
        lg: "h-12 px-8 text-base",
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
