export const financeKeys = {
  all: ["finance"] as const,
  transactions: () => ["finance", "transactions"] as const,
  categories: () => ["finance", "categories"] as const,
  products: () => ["finance", "products"] as const,
} as const;
