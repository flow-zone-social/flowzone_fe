import type { FinTransactionType } from "../types/finance";

export const FIN_PAGE_SIZE = 20;
export const FIN_SELECT_LIMIT = 5;

export const TRANSACTION_TYPE_LABELS: Record<FinTransactionType, string> = {
  INCOME: "Thu",
  EXPENSE: "Chi",
  DEBT: "Nợ",
};

export const TRANSACTION_TYPE_OPTIONS = [
  { value: "INCOME", label: "Thu nhập" },
  { value: "EXPENSE", label: "Chi tiêu" },
] as const;

export const FIN_ERROR_MESSAGES: Record<number, string> = {
  320: "Hạng mục không tồn tại",
  321: "Tên hạng mục đã tồn tại",
  323: "Phân loại không tồn tại",
  324: "Tên phân loại đã tồn tại trong hạng mục này",
  403: "Bạn không có quyền thực hiện thao tác này",
};
