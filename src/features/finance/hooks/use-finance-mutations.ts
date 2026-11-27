"use client";
import {
  createFinCategory,
  createFinProduct,
  createFinTransaction,
} from "@/services/finance/finance-api";
import { financeKeys } from "@/services/finance/finance.key";
import type { ApiResponse } from "@/shared/types/api-response";
import {
  type QueryKey,
  type QueryClient,
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";
import type { FinCategory, FinProduct } from "../types/finance";

/** Chèn bản ghi mới lên đầu cache để select hiển thị ngay, rồi đồng bộ lại với server. */
function prependToList<T>(queryClient: QueryClient, queryKey: QueryKey, created: T) {
  queryClient.setQueryData<ApiResponse<T[]> | null>(queryKey, (old) =>
    old?.data ? { ...old, data: [created, ...old.data] } : old,
  );
  queryClient.invalidateQueries({ queryKey });
}

export function useCreateFinTransaction() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createFinTransaction,
    onSuccess: (resp) => {
      if (resp?.data) queryClient.invalidateQueries({ queryKey: financeKeys.transactions() });
    },
  });
}

export function useCreateFinProduct() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createFinProduct,
    onSuccess: (resp) => {
      if (resp?.data) prependToList<FinProduct>(queryClient, financeKeys.products(), resp.data);
    },
  });
}

export function useCreateFinCategory() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createFinCategory,
    onSuccess: (resp) => {
      if (resp?.data) prependToList<FinCategory>(queryClient, financeKeys.categories(), resp.data);
    },
  });
}
