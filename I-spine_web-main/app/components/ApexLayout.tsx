import React from "react";
import { cn } from "@/lib/utils";

/**
 * ApexContainer — Standard max-width page wrapper with responsive horizontal padding.
 */
export function ApexContainer({
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn("max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 xl:px-16", className)}
      {...props}
    >
      {children}
    </div>
  );
}

/**
 * ApexSection — Standard vertical section spacing.
 * variant="soft" applies a light blue background.
 * variant="white" (default) keeps a white background.
 * variant="dark" uses apex-charcoal for closing sections.
 */
export function ApexSection({
  className,
  variant = "white",
  children,
  ...props
}: React.HTMLAttributes<HTMLElement> & {
  variant?: "white" | "soft" | "dark";
}) {
  const variantClasses = {
    white: "bg-white",
    soft: "bg-apex-soft",
    dark: "bg-apex-charcoal text-white",
  };

  return (
    <section
      className={cn("py-20 md:py-28", variantClasses[variant], className)}
      {...props}
    >
      {children}
    </section>
  );
}

/**
 * SectionHeader — Reusable editorial section heading block.
 * Supports eyebrow, title, description, and optional CTA slot.
 */
export function SectionHeader({
  eyebrow,
  title,
  description,
  align = "left",
  className,
  children,
}: {
  eyebrow?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  align?: "left" | "center";
  className?: string;
  children?: React.ReactNode; // Optional CTA
}) {
  const alignClasses = align === "center" ? "text-center items-center" : "text-left items-start";
  return (
    <div className={cn("flex flex-col gap-4 mb-12", alignClasses, className)}>
      {eyebrow && (
        <span className="text-apex-blue text-xs font-bold uppercase tracking-widest">
          {eyebrow}
        </span>
      )}
      <h2 className="text-apex-deep">{title}</h2>
      {description && (
        <p className={cn("text-apex-charcoal/70 text-base leading-relaxed", align === "center" ? "max-w-2xl" : "max-w-xl")}>
          {description}
        </p>
      )}
      {children}
    </div>
  );
}

/**
 * ApexDivider — Thin horizontal accent line.
 */
export function ApexDivider({ className }: { className?: string }) {
  return (
    <div className={cn("w-12 h-[2px] bg-apex-blue/50 my-6", className)} />
  );
}

/**
 * ApexBadge — Small categorical label tag.
 */
export function ApexBadge({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-block text-[11px] font-bold uppercase tracking-widest px-3 py-1 rounded-full bg-apex-blue/10 text-apex-deep",
        className
      )}
    >
      {children}
    </span>
  );
}
