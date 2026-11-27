"use client";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/shared/components/ui/form";
import { useProductForm } from "../../hooks/use-product-form";
import type { FinProduct } from "../../types/finance";
import { DescriptionField } from "../molecules/description-field";
import { FormDialogFooter } from "../molecules/form-dialog-footer";
import { NameAvatarField } from "../molecules/name-avatar-field";
import { CategorySelectField } from "./category-select-field";

interface ProductFormProps {
  initialName: string;
  onCreated: (product: FinProduct) => void;
}

export function ProductForm({ initialName, onCreated }: ProductFormProps) {
  const { form, avatar, submit, isSubmitting } = useProductForm(initialName, onCreated);

  return (
    <Form {...form}>
      <form onSubmit={submit} className="flex flex-col gap-4">
        <NameAvatarField
          avatar={avatar}
          label="Tên phân loại"
          placeholder="VD: Cà phê"
          disabled={isSubmitting}
        />
        <FormField
          control={form.control}
          name="finCategoryId"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Hạng mục</FormLabel>
              <FormControl>
                <CategorySelectField
                  value={field.value || undefined}
                  onChange={(id) => field.onChange(id ?? "")}
                  disabled={isSubmitting}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <DescriptionField disabled={isSubmitting} />
        <FormDialogFooter submitLabel="Thêm phân loại" isSubmitting={isSubmitting} />
      </form>
    </Form>
  );
}
