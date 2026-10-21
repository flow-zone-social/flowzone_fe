"use client";
import { ExploreBadge } from "../atoms/explore-badge";
import type { ExploreItem } from "../../types/explore";

interface ExploreListItemProps {
  item: ExploreItem;
}

export function ExploreListItem({ item }: ExploreListItemProps) {
  return (
    <div className="flex items-center justify-between rounded-lg border p-3">
      <span className="text-sm font-medium">{item.name}</span>
      <ExploreBadge label={item.id} />
    </div>
  );
}
