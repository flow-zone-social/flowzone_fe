"use client";
import { Skeleton } from "@/shared/components/ui/skeleton";

export function TransactionItemSkeleton() {
  return (
    <div className="flex items-center gap-3 rounded-xl border bg-background p-3">
      <Skeleton className="size-11 rounded-full" />
      <div className="flex flex-1 flex-col gap-2">
        <Skeleton className="h-3.5 w-2/5" />
        <Skeleton className="h-3 w-1/4" />
      </div>
      <div className="flex flex-col items-end gap-2">
        <Skeleton className="h-3.5 w-20" />
        <Skeleton className="h-3 w-24" />
      </div>
    </div>
  );
}
