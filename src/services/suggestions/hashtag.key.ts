export const hashtagKeys = {
  all: ["hashtags"] as const,
  list: (keyword: string) => ["hashtags", "list", keyword] as const,
  detail: (hashtagId: string) => ["hashtags", "detail", hashtagId] as const,
} as const;