import { z } from "zod";

const AMOUNT_PATTERN = /^\d+(\.\d{1,2})?$/;

export const transactionSchema = z.object({
  name: z.string().trim().min(1, "Vui lòng nhập tên giao dịch"),
  descriptions: z.string().trim().optional(),
  amount: z
    .string()
    .min(1, "Vui lòng nhập số tiền")
    .regex(AMOUNT_PATTERN, "Số tiền tối đa 2 chữ số thập phân")
    .refine((value) => Number(value) > 0, "Số tiền phải lớn hơn 0"),
  type: z.enum(["INCOME", "EXPENSE"]),
  finProductId: z.string().optional(),
});

export const productSchema = z.object({
  name: z.string().trim().min(1, "Vui lòng nhập tên phân loại"),
  descriptions: z.string().trim().optional(),
  finCategoryId: z.string().min(1, "Vui lòng chọn hạng mục"),
});

export const categorySchema = z.object({
  name: z.string().trim().min(1, "Vui lòng nhập tên hạng mục"),
  descriptions: z.string().trim().optional(),
});

export type TransactionFormValues = z.infer<typeof transactionSchema>;
export type ProductFormValues = z.infer<typeof productSchema>;
export type CategoryFormValues = z.infer<typeof categorySchema>;
export type BasicInfoValues = Pick<CategoryFormValues, "name" | "descriptions">;
