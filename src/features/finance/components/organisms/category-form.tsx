"use client";
import { Form } from "@/shared/components/ui/form";
import { useCategoryForm } from "../../hooks/use-category-form";
import type { FinCategory } from "../../types/finance";
import { DescriptionField } from "../molecules/description-field";
import { FormDialogFooter } from "../molecules/form-dialog-footer";
import { NameAvatarField } from "../molecules/name-avatar-field";

interface CategoryFormProps {
  initialName: string;
  onCreated: (category: FinCategory) => void;
}

export function CategoryForm({ initialName, onCreated }: CategoryFormProps) {
  const { form, avatar, submit, isSubmitting } = useCategoryForm(initialName, onCreated);

  return (
    <Form {...form}>
      <form onSubmit={submit} className="flex flex-col gap-4">
        <NameAvatarField
          avatar={avatar}
          label="Tên hạng mục"
          placeholder="VD: Ăn uống"
          disabled={isSubmitting}
        />
        <DescriptionField disabled={isSubmitting} />
        <FormDialogFooter submitLabel="Thêm hạng mục" isSubmitting={isSubmitting} />
      </form>
    </Form>
  );
}
