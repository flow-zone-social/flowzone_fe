import { apiPost } from "@/services/core/api-service";
import type { ApiResponse } from "@/shared/types/api-response";

export interface UploadedMediaResponse {
  attachmentId: string;
  url: string;
  type: "image" | "video";
}

export const uploadFiles = async (
  files: File[],
): Promise<ApiResponse<UploadedMediaResponse[]> | null> => {
  const formData = new FormData();
  files.forEach((file) => formData.append("fileUpload", file));
  return apiPost<UploadedMediaResponse[]>("/upload_file", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
};
