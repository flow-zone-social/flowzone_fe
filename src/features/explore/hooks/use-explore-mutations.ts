"use client";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createExploreItem } from "@/services/explore/explore-api";
import { exploreKeys } from "@/services/explore/explore.key";

export function useCreateExploreItem() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createExploreItem,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: exploreKeys.all });
    },
  });
}
