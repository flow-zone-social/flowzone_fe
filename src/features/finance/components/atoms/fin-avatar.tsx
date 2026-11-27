"use client";
import { Image } from "@/shared/components/atoms/image";
import { cn } from "@/shared/lib/utils";

interface FinAvatarProps {
  src?: string | null;
  name: string;
  className?: string;
}

export function FinAvatar({ src, name, className }: FinAvatarProps) {
  return (
    <span
      className={cn(
        "relative flex size-10 shrink-0 items-center justify-center overflow-hidden rounded-full",
        "bg-primary-ghost text-sm font-semibold text-primary-text",
        className,
      )}
    >
      {src ? (
        <Image src={src} alt={name} fill sizes="96px" className="object-cover" />
      ) : (
        name.trim().charAt(0).toUpperCase() || "?"
      )}
    </span>
  );
}
