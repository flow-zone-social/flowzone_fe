"use client";
import { getFinCategories, getFinProducts } from "@/services/finance/finance-api";
import { financeKeys } from "@/services/finance/finance.key";
import { useQuery } from "@tanstack/react-query";

export function useFinCategories() {
  return useQuery({
    queryKey: financeKeys.categories(),
    queryFn: () => getFinCategories(),
    select: (resp) => resp?.data ?? [],
  });
}

export function useFinProducts() {
  return useQuery({
    queryKey: financeKeys.products(),
    queryFn: () => getFinProducts(),
    select: (resp) => resp?.data ?? [],
  });
}
