import * as React from "react"

import { cn } from "@/lib/utils"

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        "flex h-11 w-full rounded-md border border-apex-soft bg-white px-4 py-2 text-sm text-apex-charcoal placeholder:text-apex-charcoal/40 transition-colors",
        "focus:outline-none focus:ring-2 focus:ring-apex-blue focus:border-transparent",
        "disabled:cursor-not-allowed disabled:opacity-50",
        "aria-invalid:border-red-400 aria-invalid:ring-red-400/30",
        className
      )}
      {...props}
    />
  )
}

export { Input }
