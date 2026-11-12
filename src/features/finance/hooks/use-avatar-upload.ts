"use client";
import { uploadFiles } from "@/services/media/media-api";
import { useCallback, useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import type { AvatarUploadResult } from "../types/finance";

export function useAvatarUpload() {
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  // Giữ URL đã upload để submit lại (khi bước tạo bản ghi lỗi) không phải upload lần nữa.
  const uploadedRef = useRef<{ file: File; url: string } | null>(null);

  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  const selectFile = useCallback((next: File | null) => {
    if (next && !next.type.startsWith("image/")) {
      toast.error("Vui lòng chọn file ảnh");
      return;
    }
    setFile(next);
    setPreviewUrl(next ? URL.createObjectURL(next) : null);
  }, []);

  const upload = useCallback(async (): Promise<AvatarUploadResult> => {
    if (!file) return { ok: true };
    if (uploadedRef.current?.file === file) return { ok: true, url: uploadedRef.current.url };

    setIsUploading(true);
    const resp = await uploadFiles([file]);
    setIsUploading(false);

    const url = resp?.data?.[0]?.url;
    if (!url) {
      toast.error(resp?.message ?? "Tải ảnh lên thất bại");
      return { ok: false };
    }
    uploadedRef.current = { file, url };
    return { ok: true, url };
  }, [file]);

  return { previewUrl, selectFile, upload, isUploading };
}

export type AvatarUploadState = ReturnType<typeof useAvatarUpload>;
