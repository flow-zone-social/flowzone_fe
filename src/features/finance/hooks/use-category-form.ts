"use client";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { categorySchema, type CategoryFormValues } from "../schemas/finance-schema";
import type { FinCategory } from "../types/finance";
import { getFinanceErrorMessage, isolateSubmit } from "../utils/finance-utils";
import { useAvatarUpload } from "./use-avatar-upload";
import { useCreateFinCategory } from "./use-finance-mutations";

export function useCategoryForm(initialName: string, onCreated: (category: FinCategory) => void) {
  const form = useForm<CategoryFormValues>({
    resolver: zodResolver(categorySchema),
    defaultValues: { name: initialName, descriptions: "" },
  });
  const avatar = useAvatarUpload();
  const { mutateAsync } = useCreateFinCategory();

  const submit = form.handleSubmit(async (values) => {
    const uploaded = await avatar.upload();
    if (!uploaded.ok) return;

    const resp = await mutateAsync({
      name: values.name,
      descriptions: values.descriptions || undefined,
      avatarUrl: uploaded.url,
    });

    if (!resp?.data) {
      toast.error(getFinanceErrorMessage(resp, "Thêm hạng mục thất bại"));
      return;
    }
    toast.success("Đã thêm hạng mục");
    onCreated(resp.data);
  });

  return {
    form,
    avatar,
    submit: isolateSubmit(submit),
    isSubmitting: form.formState.isSubmitting,
  };
}
