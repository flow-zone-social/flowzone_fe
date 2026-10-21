"use client";
import { ExploreListItem } from "../molecules/explore-item";
import type { ExploreItem } from "../../types/explore";

interface ExploreListProps {
  items: ExploreItem[];
}

export function ExploreList({ items }: ExploreListProps) {
  if (items.length === 0) {
    return <p className="text-sm text-muted-foreground">Nothing to explore yet.</p>;
  }

  return (
    <div className="flex flex-col gap-2">
      {items.map((item) => (
        <ExploreListItem key={item.id} item={item} />
      ))}
    </div>
  );
}
