"use client";
import { Button } from "@/shared/components/ui/button";
import { DialogClose } from "@/shared/components/ui/dialog";
import { Spinner } from "@/shared/components/ui/spinner";

interface FormDialogFooterProps {
  submitLabel: string;
  isSubmitting: boolean;
}

export function FormDialogFooter({ submitLabel, isSubmitting }: FormDialogFooterProps) {
  return (
    <div className="flex justify-end gap-2 pt-2">
      <DialogClose asChild>
        <Button type="button" variant="outline" disabled={isSubmitting}>
          Huỷ
        </Button>
      </DialogClose>
      <Button type="submit" disabled={isSubmitting} className="min-w-32">
        {isSubmitting && <Spinner />}
        {submitLabel}
      </Button>
    </div>
  );
}
