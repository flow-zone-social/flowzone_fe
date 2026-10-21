import { PostEditor } from "@/features/editor/preset/post-editor";
import { PencilChangeImageIcon } from "@/shared/components/atoms/icon/icon";
import { PhotoGrid } from "@/shared/components/organisms/photo-grid";
import { Button } from "@/shared/components/ui/button";
import type { MediaResponse } from "@/shared/types/post";
import type { AccountResponse } from "@/shared/types/profile";
import { ImageIcon } from "lucide-react";
import { ComposeHeader } from "./compose-header";
import { CREATE_POST_FILE_INPUT_ID, MediaDropzone } from "./media-dropzone";

interface ComposeStepProps {
  user?: AccountResponse | null;
  html: string;
  onContentChange: (content: { text: string; html: string }) => void;
  media: MediaResponse[];
  onFiles: (files: FileList | null) => void;
  onEditMedia: () => void;
  submitting: boolean;
  onSubmit: () => void;
}

export function ComposeStep({
  user,
  html,
  onContentChange,
  media,
  onFiles,
  onEditMedia,
  submitting,
  onSubmit,
}: ComposeStepProps) {
  const hasMedia = media.length > 0;

  return (
    <div className="relative flex flex-col pt-11 sm:h-full sm:max-h-[90dvh]">
      <div className="flex-1 min-h-0 overflow-y-auto scrollable-div space-y-2">
        <ComposeHeader
          avatar={user?.avatar}
          displayName={user?.displayName}
          submitting={submitting}
          onSubmit={onSubmit}
        />

        <div className="px-4">
          <PostEditor
            content={html}
            onSave={onContentChange}
            placeholder="Hôm nay của bạn thế nào ...."
          />
        </div>

        <div className="relative">
          {hasMedia && (
            <div className="max-h-[90vh] max-w-140 overflow-hidden px-3 flex justify-center">
              <PhotoGrid media={media} rounded={8} className=" " />
            </div>
          )}

          <MediaDropzone hasMedia={hasMedia} onFiles={onFiles} />

          {hasMedia && (
            <Button
              type="button"
              className="btn-secondary absolute left-5 top-2 z-10 h-fit w-fit border px-3 py-1 shadow-md"
              onClick={onEditMedia}
            >
              <PencilChangeImageIcon /> Chỉnh sửa
            </Button>
          )}
        </div>
      </div>

      <div className="shrink-0 bg-background">
        <div className="flex justify-between items-center mx-3 my-1 p-4 h-10 border ">
          <span>Thêm vào bài viết của bạn</span>
          <label htmlFor={CREATE_POST_FILE_INPUT_ID} className="cursor-pointer">
            <ImageIcon />
          </label>
        </div>
      </div>
    </div>
  );
}
