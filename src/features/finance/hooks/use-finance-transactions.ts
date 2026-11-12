"use client";
import { getFinTransactions } from "@/services/finance/finance-api";
import { financeKeys } from "@/services/finance/finance.key";
import { useInfiniteQuery } from "@tanstack/react-query";
import { useMemo } from "react";
import { FIN_PAGE_SIZE } from "../config/finance-options";

export function useFinanceTransactions() {
  const query = useInfiniteQuery({
    queryKey: financeKeys.transactions(),
    queryFn: ({ pageParam }) => getFinTransactions({ page: pageParam, size: FIN_PAGE_SIZE }),
    initialPageParam: 0,
    getNextPageParam: (lastPage, _allPages, lastPageParam) =>
      lastPage?.data?.hasMore ? lastPageParam + 1 : undefined,
  });

  const { data, hasNextPage, isFetchingNextPage, fetchNextPage } = query;

  const transactions = useMemo(
    () => data?.pages.flatMap((page) => page?.data?.items ?? []) ?? [],
    [data],
  );

  const firstPage = data?.pages[0];

  return {
    transactions,
    isPending: query.isPending,
    isError: Boolean(firstPage === null || (firstPage && firstPage.statusCode !== 200)),
    isFetchingMore: isFetchingNextPage,
    fetchMore: () => {
      if (hasNextPage && !isFetchingNextPage) fetchNextPage();
    },
  };
}
