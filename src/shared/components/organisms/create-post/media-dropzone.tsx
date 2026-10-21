import { UploadDecorIcon } from "@/shared/components/atoms/icon/icon";
import { Input } from "@/shared/components/ui/input";
import { cn } from "@/shared/lib/utils";
import type React from "react";

export const CREATE_POST_FILE_INPUT_ID = "create-post-file-upload";

interface MediaDropzoneProps {
  hasMedia: boolean;
  onFiles: (files: FileList | null) => void;
}

const resetStyle = (el: HTMLElement) => {
  el.style.backgroundColor = "";
  el.style.opacity = "";
};

export function MediaDropzone({ hasMedia, onFiles }: MediaDropzoneProps) {
  const handleDragOver = (e: React.DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    e.stopPropagation();
    e.currentTarget.style.backgroundColor = "var(--gray-2light-clr)";
    e.currentTarget.style.opacity = hasMedia ? "0.7" : "0.2";
  };

  const handleDrop = (e: React.DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    e.stopPropagation();
    resetStyle(e.currentTarget);
    onFiles(e.dataTransfer.files);
  };

  return (
    <label
      htmlFor={CREATE_POST_FILE_INPUT_ID}
      className={cn(
        "rounded-md flex items-center justify-center bg-gray-3light",
        hasMedia ? "opacity-0 absolute inset-0" : "mx-3 cursor-pointer aspect-video",
      )}
      onDragOver={handleDragOver}
      onDragLeave={(e) => resetStyle(e.currentTarget)}
      onDrop={handleDrop}
    >
      <div className="flex flex-col items-center pointer-events-none">
        <UploadDecorIcon className="size-24 text-gray-clr" />
        <span>Chọn hoặc kéo thả ảnh/video vào đây</span>
      </div>
      <Input
        type="file"
        id={CREATE_POST_FILE_INPUT_ID}
        onChange={(e) => onFiles(e.target.files)}
        // Reset value để chọn lại đúng file vừa xoá vẫn kích hoạt onChange
        onClick={(e) => ((e.target as HTMLInputElement).value = "")}
        hidden
        multiple
      />
    </label>
  );
}
