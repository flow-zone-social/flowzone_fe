"use client";
import { Button } from "@/shared/components/ui/button";
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/shared/components/ui/empty";
import { Spinner } from "@/shared/components/ui/spinner";
import { PlusIcon, WalletIcon } from "lucide-react";
import { useEffect, useState } from "react";
import { Virtuoso } from "react-virtuoso";
import type { FinTransaction } from "../../types/finance";
import { TransactionItem } from "../molecules/transaction-item";
import { TransactionItemSkeleton } from "../molecules/transaction-item-skeleton";

const MAIN_SCROLL_ID = "main-scroll";

interface TransactionListProps {
  transactions: FinTransaction[];
  isPending: boolean;
  isError: boolean;
  isFetchingMore: boolean;
  onEndReached: () => void;
  onCreate: () => void;
}

export function TransactionList({
  transactions,
  isPending,
  isError,
  isFetchingMore,
  onEndReached,
  onCreate,
}: TransactionListProps) {
  const [scrollParent, setScrollParent] = useState<HTMLElement | null>(null);

  useEffect(() => {
    const el = document.getElementById(MAIN_SCROLL_ID);
    if (el) queueMicrotask(() => setScrollParent(el));
  }, []);

  if (isPending || !scrollParent) {
    return (
      <div className="flex flex-col gap-2">
        {Array.from({ length: 5 }).map((_, index) => (
          <TransactionItemSkeleton key={index} />
        ))}
      </div>
    );
  }

  if (isError) {
    return (
      <p className="py-10 text-center text-sm text-muted-foreground">
        Không tải được danh sách giao dịch. Vui lòng thử lại sau.
      </p>
    );
  }

  if (transactions.length === 0) {
    return (
      <Empty className="border bg-background">
        <EmptyHeader>
          <EmptyMedia variant="icon">
            <WalletIcon />
          </EmptyMedia>
          <EmptyTitle>Chưa có giao dịch nào</EmptyTitle>
          <EmptyDescription>Ghi lại khoản thu chi đầu tiên để bắt đầu theo dõi.</EmptyDescription>
        </EmptyHeader>
        <Button onClick={onCreate}>
          <PlusIcon />
          Thêm giao dịch
        </Button>
      </Empty>
    );
  }

  return (
    <Virtuoso
      customScrollParent={scrollParent}
      data={transactions}
      computeItemKey={(_, transaction) => transaction.id}
      increaseViewportBy={{ top: 400, bottom: 400 }}
      itemContent={(_, transaction) => (
        <div className="pb-2">
          <TransactionItem transaction={transaction} />
        </div>
      )}
      endReached={onEndReached}
      components={{
        Footer: () =>
          isFetchingMore ? (
            <div className="flex justify-center py-3">
              <Spinner className="size-5" />
            </div>
          ) : null,
      }}
    />
  );
}
