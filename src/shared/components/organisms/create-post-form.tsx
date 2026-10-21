"use client";

import { EditMediaStep } from "@/shared/components/organisms/create-post/edit-media-step";
import { ComposeStep } from "@/shared/components/organisms/create-post/compose-step";
import { useCreatePost } from "@/shared/hooks/use-create-post";

export default function CreatePostForm() {
  const form = useCreatePost();

  return (
    <div className="w-screen h-fit sm:w-[80dvh]">
      {form.step === "compose" && (
        <ComposeStep
          user={form.user}
          html={form.content.html}
          onContentChange={form.setContent}
          media={form.filePreviews}
          onFiles={form.addFiles}
          onEditMedia={() => form.setStep("edit-media")}
          submitting={form.submitting}
          onSubmit={form.submit}
        />
      )}

      {form.step === "edit-media" && (
        <EditMediaStep
          media={form.filePreviews}
          onRemove={form.removeFile}
          onBack={() => form.setStep("compose")}
        />
      )}
    </div>
  );
}
