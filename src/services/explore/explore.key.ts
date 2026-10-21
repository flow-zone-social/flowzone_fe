export const exploreKeys = {
  all: ["explore"] as const,
  detail: (id: string) => ["explore", "detail", id] as const,
} as const;
