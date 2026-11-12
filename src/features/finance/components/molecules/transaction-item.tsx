"use client";
import { cn } from "@/shared/lib/utils";
import type { FinTransaction, FinTransactionType } from "../../types/finance";
import { formatSignedAmount, formatTransactionTime } from "../../utils/finance-utils";
import { FinAvatar } from "../atoms/fin-avatar";
import { TransactionTypeBadge } from "../atoms/transaction-type-badge";

const AMOUNT_STYLES: Record<FinTransactionType, string> = {
  INCOME: "text-success",
  EXPENSE: "text-error",
  DEBT: "text-warning",
};

interface TransactionItemProps {
  transaction: FinTransaction;
}

export function TransactionItem({ transaction }: TransactionItemProps) {
  const { name, avatarUrl, descriptions, amount, type, createdAt } = transaction;
  const classification = [transaction.finProductName, transaction.finCategoryName]
    .filter(Boolean)
    .join(" · ");

  return (
    <div className="flex items-center gap-3 rounded-xl border bg-background p-3">
      <FinAvatar src={avatarUrl} name={name} className="size-11" />

      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2">
          <p className="truncate text-sm font-medium">{name}</p>
          <TransactionTypeBadge type={type} />
        </div>
        <p className="truncate text-xs text-muted-foreground">
          {classification || "Chưa phân loại"}
        </p>
        {descriptions && (
          <p className="truncate text-xs text-muted-foreground/80">{descriptions}</p>
        )}
      </div>

      <div className="shrink-0 text-right">
        <p className={cn("text-sm font-semibold tabular-nums", AMOUNT_STYLES[type])}>
          {formatSignedAmount(amount, type)}
        </p>
        <p className="text-[11px] text-muted-foreground">{formatTransactionTime(createdAt)}</p>
      </div>
    </div>
  );
}
