"use client";
import { Image } from "@/shared/components/atoms/image";
import { cn } from "@/shared/lib/utils";
import { ImagePlusIcon, XIcon } from "lucide-react";
import { useId } from "react";

interface AvatarUploadFieldProps {
  previewUrl: string | null;
  onSelect: (file: File | null) => void;
  disabled?: boolean;
}

export function AvatarUploadField({ previewUrl, onSelect, disabled }: AvatarUploadFieldProps) {
  const inputId = useId();

  return (
    <div className="relative mt-5.5 shrink-0">
      <label
        htmlFor={inputId}
        title="Chọn ảnh"
        className={cn(
          "relative flex size-14 cursor-pointer items-center justify-center overflow-hidden rounded-full",
          "border border-dashed border-input bg-muted text-muted-foreground transition-colors",
          "hover:border-brand hover:text-brand",
          disabled && "pointer-events-none opacity-60",
        )}
      >
        {previewUrl ? (
          <Image src={previewUrl} alt="Ảnh đại diện" fill sizes="56px" className="object-cover" />
        ) : (
          <ImagePlusIcon className="size-5" />
        )}
        <span className="sr-only">Chọn ảnh đại diện</span>
      </label>
      <input
        id={inputId}
        type="file"
        accept="image/*"
        className="hidden"
        disabled={disabled}
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) onSelect(file);
          e.target.value = "";
        }}
      />
      {previewUrl && !disabled && (
        <button
          type="button"
          aria-label="Xoá ảnh"
          onClick={() => onSelect(null)}
          className="absolute -top-0.5 -right-0.5 flex size-5 items-center justify-center rounded-full bg-foreground text-background shadow"
        >
          <XIcon className="size-3" />
        </button>
      )}
    </div>
  );
}
