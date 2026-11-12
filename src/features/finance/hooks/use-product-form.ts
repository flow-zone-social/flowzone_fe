"use client";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { productSchema, type ProductFormValues } from "../schemas/finance-schema";
import type { FinProduct } from "../types/finance";
import { getFinanceErrorMessage, isolateSubmit } from "../utils/finance-utils";
import { useAvatarUpload } from "./use-avatar-upload";
import { useCreateFinProduct } from "./use-finance-mutations";

export function useProductForm(initialName: string, onCreated: (product: FinProduct) => void) {
  const form = useForm<ProductFormValues>({
    resolver: zodResolver(productSchema),
    defaultValues: { name: initialName, descriptions: "", finCategoryId: "" },
  });
  const avatar = useAvatarUpload();
  const { mutateAsync } = useCreateFinProduct();

  const submit = form.handleSubmit(async (values) => {
    const uploaded = await avatar.upload();
    if (!uploaded.ok) return;

    const resp = await mutateAsync({
      name: values.name,
      descriptions: values.descriptions || undefined,
      avatarUrl: uploaded.url,
      finCategoryId: values.finCategoryId,
    });

    if (!resp?.data) {
      toast.error(getFinanceErrorMessage(resp, "Thêm phân loại thất bại"));
      return;
    }
    toast.success("Đã thêm phân loại");
    onCreated(resp.data);
  });

  return {
    form,
    avatar,
    submit: isolateSubmit(submit),
    isSubmitting: form.formState.isSubmitting,
  };
}
