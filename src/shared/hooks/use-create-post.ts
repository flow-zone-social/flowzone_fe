import { createPost } from "@/services/posts/posts-api";
import { createPostFormData } from "@/shared/hooks/post-form";
import { ownerAccountStore } from "@/shared/stores/owner-account-store";
import { usePopupStore } from "@/shared/stores/popup-store";
import type { MediaResponse } from "@/shared/types/post";
import { convertImageToPng } from "@/shared/utils/convert-image-to-png";
import { measureMedia } from "@/shared/utils/measure-media";
import { useState } from "react";
import { toast } from "sonner";

// Mỗi thao tác của form là một step riêng; thêm thao tác mới = thêm step + component tương ứng
export type CreatePostStep = "compose" | "edit-media";

export function useCreatePost() {
  const hidePopup = usePopupStore((state) => state.hidePopup);
  const user = ownerAccountStore((state) => state.user);

  const [step, setStep] = useState<CreatePostStep>("compose");
  const [fileUploads, setFileUploads] = useState<File[]>([]);
  const [filePreviews, setFilePreviews] = useState<MediaResponse[]>([]);
  const [content, setContent] = useState({ text: "", html: "" });
  const [submitting, setSubmitting] = useState(false);

  // Không còn ảnh để chỉnh sửa thì quay lại màn hình soạn bài
  const currentStep: CreatePostStep = filePreviews.length === 0 ? "compose" : step;

  const addFiles = async (files: FileList | null) => {
    if (!files || files.length === 0) return;

    const normalizedFiles = await Promise.all(
      Array.from(files).map((file) => convertImageToPng(file)),
    );
    const previews = await Promise.all(
      normalizedFiles.map((file) => measureMedia(file, URL.createObjectURL(file))),
    );

    setFileUploads((prev) => [...prev, ...normalizedFiles]);
    setFilePreviews((prev) => [...prev, ...previews]);
    setStep("compose");
  };

  const removeFile = (index: number) => {
    setFileUploads((prev) => prev.filter((_, i) => i !== index));
    setFilePreviews((prev) => prev.filter((_, i) => i !== index));
  };

  const submit = async () => {
    setSubmitting(true);
    const resp = await createPost(
      createPostFormData({
        userId: user?.id ?? "",
        text: content.text,
        html: content.html,
        media: fileUploads,
      }),
    );
    setSubmitting(false);

    if (resp?.statusCode == 201) {
      toast.success("Đăng bài thành công");
      hidePopup();
    } else {
      toast.error("Đăng bài thất bại");
    }
  };

  return {
    user,
    step: currentStep,
    setStep,
    content,
    setContent,
    filePreviews,
    hasMedia: filePreviews.length > 0,
    addFiles,
    removeFile,
    submitting,
    submit,
  };
}
