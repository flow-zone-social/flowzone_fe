"use client";

import { updateAvatar, updateBanner } from "@/services/profile/update-profile-api";
import { useProfileImageUpload } from "@/shared/hooks/use-profile-image-upload";
import { usePopupStore } from "@/shared/stores/popup-store";
import type React from "react";
import { AvatarPreview } from "../components/organisms/avatar-preview";
import { BackgroundCropper } from "../components/organisms/background-cropper";

export function useProfileImageSelect() {
  const { showPopup, hidePopup } = usePopupStore();
  const { selectImageFile, uploadImage } = useProfileImageUpload();

  const handleSelectBackground = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = selectImageFile(e);
    if (!selected) return;
    const { file, previewURL } = selected;
    showPopup("Cập nhật ảnh bìa", () => (
      <BackgroundCropper
        imageSrc={previewURL}
        fileName={file.name}
        fileType={file.type}
        onConfirm={async (croppedFile) => {
          hidePopup();
          const croppedPreviewURL = URL.createObjectURL(croppedFile);
          await uploadImage(croppedFile, croppedPreviewURL, {
            uploadFn: updateBanner,
            optimisticField: "background",
            successMessage: "Đã cập nhật ảnh bìa",
            errorMessage: "Cập nhật ảnh bìa thất bại",
            resolveServerUrl: (resp) => {
              const data = (resp as { data?: { background?: string; url?: string } })?.data;
              return data?.background ?? data?.url ?? (data as unknown as string | undefined);
            },
          });
        }}
      />
    ));
  };

  const handleSelectAvatar = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = selectImageFile(e);
    if (!selected) return;
    const { file, previewURL } = selected;
    showPopup("Cập nhật ảnh đại diện", () => (
      <AvatarPreview
        imageSrc={previewURL}
        onConfirm={async () => {
          hidePopup();
          await uploadImage(file, previewURL, {
            uploadFn: updateAvatar,
            optimisticField: "avatar",
            successMessage: "Đã cập nhật ảnh đại diện",
            errorMessage: "Cập nhật ảnh đại diện thất bại",
          });
        }}
      />
    ));
  };

  return { handleSelectBackground, handleSelectAvatar };
}
