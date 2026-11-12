"use client";
import { cn } from "@/shared/lib/utils";
import { TRANSACTION_TYPE_LABELS } from "../../config/finance-options";
import type { FinTransactionType } from "../../types/finance";

const TYPE_STYLES: Record<FinTransactionType, string> = {
  INCOME: "bg-success-bg text-success",
  EXPENSE: "bg-error-bg text-error",
  DEBT: "bg-warning-bg text-warning",
};

interface TransactionTypeBadgeProps {
  type: FinTransactionType;
  className?: string;
}

export function TransactionTypeBadge({ type, className }: TransactionTypeBadgeProps) {
  return (
    <span
      className={cn(
        "shrink-0 rounded-full px-2 py-0.5 text-[11px] font-medium leading-none",
        TYPE_STYLES[type],
        className,
      )}
    >
      {TRANSACTION_TYPE_LABELS[type]}
    </span>
  );
}
