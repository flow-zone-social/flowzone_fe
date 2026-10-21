"use client";
import { cn } from "@/shared/lib/utils";

interface ExploreBadgeProps {
  label: string;
  className?: string;
}

export function ExploreBadge({ label, className }: ExploreBadgeProps) {
  return (
    <span className={cn("rounded-full bg-muted px-2 py-0.5 text-xs text-muted-foreground", className)}>
      {label}
    </span>
  );
}
