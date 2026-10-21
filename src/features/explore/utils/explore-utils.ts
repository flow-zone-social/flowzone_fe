import type { ExploreItem } from "../types/explore";

export function sortExploreItemsByName(items: ExploreItem[]): ExploreItem[] {
  return [...items].sort((a, b) => a.name.localeCompare(b.name));
}
