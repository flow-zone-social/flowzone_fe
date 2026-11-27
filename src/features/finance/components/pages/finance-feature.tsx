"use client";
import { Button } from "@/shared/components/ui/button";
import { PlusIcon } from "lucide-react";
import { useFinanceTransactions } from "../../hooks/use-finance-transactions";
import { useFinanceStore } from "../../stores/finance-store";
import { FormDialog } from "../molecules/form-dialog";
import { TransactionForm } from "../organisms/transaction-form";
import { TransactionList } from "../organisms/transaction-list";

export default function FinanceFeature() {
  const { transactions, isPending, isError, isFetchingMore, fetchMore } = useFinanceTransactions();
  const isCreateOpen = useFinanceStore((state) => state.isCreateTransactionOpen);
  const setCreateOpen = useFinanceStore((state) => state.setCreateTransactionOpen);

  const openCreate = () => setCreateOpen(true);

  return (
    <div className="mx-auto w-full max-w-160 px-3 pt-16 pb-20 sm:px-4 sm:pt-6 sm:pb-6">
      <div className="mb-4 flex items-center justify-between gap-3">
        <div className="min-w-0">
          <h1 className="text-xl font-semibold">Tài chính</h1>
          <p className="text-sm text-muted-foreground">Theo dõi các khoản thu chi của bạn</p>
        </div>
        <Button onClick={openCreate} className="shrink-0">
          <PlusIcon />
          <span className="hidden sm:inline">Thêm giao dịch</span>
          <span className="sm:hidden">Thêm</span>
        </Button>
      </div>

      <TransactionList
        transactions={transactions}
        isPending={isPending}
        isError={isError}
        isFetchingMore={isFetchingMore}
        onEndReached={fetchMore}
        onCreate={openCreate}
      />

      <FormDialog
        open={isCreateOpen}
        onOpenChange={setCreateOpen}
        title="Thêm giao dịch"
        description="Ghi lại một khoản thu hoặc chi của bạn."
      >
        <TransactionForm onCreated={() => setCreateOpen(false)} />
      </FormDialog>
    </div>
  );
}
