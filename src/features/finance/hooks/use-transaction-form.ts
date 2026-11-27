"use client";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { transactionSchema, type TransactionFormValues } from "../schemas/finance-schema";
import { getFinanceErrorMessage, isolateSubmit } from "../utils/finance-utils";
import { useAvatarUpload } from "./use-avatar-upload";
import { useCreateFinTransaction } from "./use-finance-mutations";

const DEFAULT_VALUES: TransactionFormValues = {
  name: "",
  descriptions: "",
  amount: "",
  type: "INCOME",
  finProductId: undefined,
};

export function useTransactionForm(onCreated: () => void) {
  const form = useForm<TransactionFormValues>({
    resolver: zodResolver(transactionSchema),
    defaultValues: DEFAULT_VALUES,
  });
  const avatar = useAvatarUpload();
  const { mutateAsync } = useCreateFinTransaction();

  const submit = form.handleSubmit(async (values) => {
    const uploaded = await avatar.upload();
    if (!uploaded.ok) return;

    const resp = await mutateAsync({
      name: values.name,
      descriptions: values.descriptions || undefined,
      avatarUrl: uploaded.url,
      amount: Number(values.amount),
      type: values.type,
      finProductId: values.finProductId || undefined,
    });

    if (!resp?.data) {
      toast.error(getFinanceErrorMessage(resp, "Thêm giao dịch thất bại"));
      return;
    }
    toast.success("Đã thêm giao dịch");
    onCreated();
  });

  return {
    form,
    avatar,
    submit: isolateSubmit(submit),
    isSubmitting: form.formState.isSubmitting,
  };
}
