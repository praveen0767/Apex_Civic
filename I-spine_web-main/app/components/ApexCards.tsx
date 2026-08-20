import React from "react";
import { cn } from "@/lib/utils";

/**
 * Service card — for "What We Do" section
 */
export function ServiceCard({
  icon,
  title,
  description,
  className,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "group flex flex-col gap-5 bg-white rounded-xl border border-apex-soft p-8 shadow-sm hover:shadow-md hover:border-apex-blue/30 transition-all duration-300",
        className
      )}
    >
      <div className="w-12 h-12 rounded-lg bg-apex-blue/10 flex items-center justify-center text-apex-blue group-hover:bg-apex-blue group-hover:text-white transition-all duration-300">
        {icon}
      </div>
      <div>
        <h3 className="text-lg font-bold text-apex-deep mb-2">{title}</h3>
        <p className="text-sm text-apex-charcoal/70 leading-relaxed">{description}</p>
      </div>
    </div>
  );
}

/**
 * Research/Insight card — for Research and Insights sections
 */
export function InsightCard({
  category,
  title,
  excerpt,
  date,
  href = "#",
  className,
}: {
  category?: string;
  title: string;
  excerpt?: string;
  date?: string;
  href?: string;
  className?: string;
}) {
  return (
    <a
      href={href}
      className={cn(
        "group flex flex-col gap-4 bg-white rounded-xl border border-apex-soft p-6 shadow-sm hover:shadow-md hover:border-apex-blue/30 transition-all duration-300",
        className
      )}
    >
      {category && (
        <span className="inline-block text-[11px] font-bold uppercase tracking-widest text-apex-blue">
          {category}
        </span>
      )}
      <h3 className="text-base font-bold text-apex-deep leading-snug group-hover:text-apex-blue transition-colors duration-200">
        {title}
      </h3>
      {excerpt && (
        <p className="text-sm text-apex-charcoal/70 leading-relaxed line-clamp-3">
          {excerpt}
        </p>
      )}
      {date && (
        <span className="text-xs text-apex-charcoal/40 font-medium mt-auto">{date}</span>
      )}
    </a>
  );
}

/**
 * Statistic / metric card
 */
export function StatCard({
  value,
  label,
  description,
  className,
}: {
  value: string;
  label: string;
  description?: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-col gap-2 bg-apex-soft rounded-xl border border-apex-blue/10 p-8",
        className
      )}
    >
      <span className="text-4xl font-bold text-apex-deep">{value}</span>
      <span className="text-sm font-semibold text-apex-charcoal">{label}</span>
      {description && (
        <p className="text-xs text-apex-charcoal/60 leading-relaxed">{description}</p>
      )}
    </div>
  );
}
