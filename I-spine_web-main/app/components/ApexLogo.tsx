import React from "react";
import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface ApexLogoProps {
  /** Visual variant of the logo */
  variant?: "full" | "symbol"; // full = logo image, symbol = could be text fallback
  /** Size in pixels (applies to both width and height for the circular logo) */
  size?: number;
  /** Additional CSS classes */
  className?: string;
  /** Whether the logo wraps in a Link to home */
  linked?: boolean;
}

/**
 * ApexLogo — Reusable, accessible logo component.
 * Uses the approved Apex Civic Consulting logo from public/brand/logo/primary/.
 */
export function ApexLogo({
  variant = "full",
  size = 56,
  className,
  linked = true,
}: ApexLogoProps) {
  const logo = (
    <div className={cn("flex items-center shrink-0", className)}>
      <img
        src="/brand/logo/primary/apex-logo.png"
        alt="Apex Civic Consulting"
        width={size}
        height={size}
        className="rounded-full object-cover"
        style={{ width: size, height: size }}
      />
    </div>
  );

  if (linked) {
    return (
      <Link href="/" aria-label="Apex Civic Consulting — Home">
        {logo}
      </Link>
    );
  }

  return logo;
}
