import type { ApiResponse } from "@/shared/types/api-response";
import type { BaseSyntheticEvent, FormEvent } from "react";
import { FIN_ERROR_MESSAGES } from "../config/finance-options";
import type { FinTransactionType } from "../types/finance";

const VND_FORMATTER = new Intl.NumberFormat("vi-VN", {
  style: "currency",
  currency: "VND",
  maximumFractionDigits: 2,
});

const TIME_FORMATTER = new Intl.DateTimeFormat("vi-VN", {
  hour: "2-digit",
  minute: "2-digit",
  day: "2-digit",
  month: "2-digit",
  year: "numeric",
});

export function formatVnd(amount: number): string {
  return VND_FORMATTER.format(amount);
}

export function formatSignedAmount(amount: number, type: FinTransactionType): string {
  const sign = type === "INCOME" ? "+" : type === "EXPENSE" ? "−" : "";
  return `${sign}${formatVnd(amount)}`;
}

export function formatTransactionTime(createdAt: string): string {
  const date = new Date(createdAt);
  return Number.isNaN(date.getTime()) ? "" : TIME_FORMATTER.format(date);
}

/** Bỏ dấu tiếng Việt để "ca phe" khớp "Cà phê". */
export function normalizeSearch(text: string): string {
  return text
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/đ/g, "d")
    .replace(/Đ/g, "D")
    .toLowerCase()
    .trim();
}

export function filterByName<T extends { name: string }>(
  items: T[],
  query: string,
  limit: number,
): T[] {
  const keyword = normalizeSearch(query);
  const matched = keyword
    ? items.filter((item) => normalizeSearch(item.name).includes(keyword))
    : items;
  return matched.slice(0, limit);
}

/** "45.000,5" (hiển thị vi-VN) → "45000.5" (giá trị lưu trong form). */
export function parseAmountInput(raw: string): string {
  const [intRaw, ...rest] = raw.replace(/[^\d,]/g, "").split(",");
  const intPart = intRaw.replace(/^0+(?=\d)/, "");
  if (rest.length === 0) return intPart;
  return `${intPart || "0"}.${rest.join("").slice(0, 2)}`;
}

/** "45000.5" → "45.000,5" */
export function formatAmountInput(value: string): string {
  if (!value) return "";
  const [intPart, decimals] = value.split(".");
  const grouped = intPart.replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  return decimals === undefined ? grouped : `${grouped},${decimals}`;
}

export function getFinanceErrorMessage(
  resp: ApiResponse<unknown> | null,
  fallback: string,
): string {
  const known = resp?.statusCode ? FIN_ERROR_MESSAGES[resp.statusCode] : undefined;
  return known ?? resp?.message ?? fallback;
}

/**
 * Dialog con render qua portal nhưng vẫn nằm trong cây React của form cha,
 * nên sự kiện submit của nó sẽ nổi bọt lên và submit luôn form cha nếu không chặn.
 */
export function isolateSubmit(handler: (e?: BaseSyntheticEvent) => Promise<void>) {
  return (e: FormEvent<HTMLFormElement>) => {
    e.stopPropagation();
    return handler(e);
  };
}
