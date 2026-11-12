"use client";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/shared/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/shared/components/ui/select";
import { ArrowDownLeftIcon, ArrowUpRightIcon } from "lucide-react";
import { TRANSACTION_TYPE_OPTIONS } from "../../config/finance-options";
import { useTransactionForm } from "../../hooks/use-transaction-form";
import { OptionalHint } from "../atoms/optional-hint";
import { AmountInput } from "../molecules/amount-input";
import { DescriptionField } from "../molecules/description-field";
import { FormDialogFooter } from "../molecules/form-dialog-footer";
import { NameAvatarField } from "../molecules/name-avatar-field";
import { ProductSelectField } from "./product-select-field";

const TYPE_ICONS = {
  INCOME: <ArrowDownLeftIcon className="text-success" />,
  EXPENSE: <ArrowUpRightIcon className="text-error" />,
} as const;

interface TransactionFormProps {
  onCreated: () => void;
}

export function TransactionForm({ onCreated }: TransactionFormProps) {
  const { form, avatar, submit, isSubmitting } = useTransactionForm(onCreated);
  const { control } = form;

  return (
    <Form {...form}>
      <form onSubmit={submit} className="flex flex-col gap-4">
        <FormField
          control={control}
          name="type"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Loại giao dịch</FormLabel>
              <Select value={field.value} onValueChange={field.onChange} disabled={isSubmitting}>
                <FormControl>
                  <SelectTrigger className="h-10 w-full">
                    <SelectValue placeholder="Chọn loại giao dịch" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  {TRANSACTION_TYPE_OPTIONS.map((option) => (
                    <SelectItem key={option.value} value={option.value}>
                      {TYPE_ICONS[option.value]}
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={control}
          name="amount"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Số tiền</FormLabel>
              <FormControl>
                <AmountInput
                  {...field}
                  placeholder="0"
                  disabled={isSubmitting}
                  className="h-11 text-lg font-semibold"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <NameAvatarField
          avatar={avatar}
          label="Tên giao dịch"
          placeholder="VD: Cà phê sáng"
          disabled={isSubmitting}
        />
        <FormField
          control={control}
          name="finProductId"
          render={({ field }) => (
            <FormItem>
              <FormLabel>
                Phân loại <OptionalHint />
              </FormLabel>
              <FormControl>
                <ProductSelectField
                  value={field.value}
                  onChange={field.onChange}
                  disabled={isSubmitting}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <DescriptionField disabled={isSubmitting} />
        <FormDialogFooter submitLabel="Thêm giao dịch" isSubmitting={isSubmitting} />
      </form>
    </Form>
  );
}
