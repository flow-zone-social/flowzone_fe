"use client";
import { useQuery } from "@tanstack/react-query";
import { getExploreItems } from "@/services/explore/explore-api";
import { exploreKeys } from "@/services/explore/explore.key";

export function useExploreItems() {
  return useQuery({
    queryKey: exploreKeys.all,
    queryFn: () => getExploreItems(),
  });
}
