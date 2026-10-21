"use client";

import { Image } from "@/shared/components/atoms/image";
import { Button } from "@/shared/components/ui/button";

interface AvatarPreviewProps {
  imageSrc: string;
  onConfirm: () => void;
}

export function AvatarPreview({ imageSrc, onConfirm }: AvatarPreviewProps) {
  return (
    <div className="p-4 text-center">
      <Image
        src={imageSrc}
        alt="preview"
        width={128}
        height={128}
        className="size-100 mt-5 rounded-full mx-auto object-cover"
      />
      <Button type="button" className="btn-primary mt-1 px-6" onClick={onConfirm}>
        Xác nhận
      </Button>
    </div>
  );
}
