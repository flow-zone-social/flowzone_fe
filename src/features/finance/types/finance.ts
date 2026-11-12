export type {
  FinCategoryResponse as FinCategory,
  FinProductResponse as FinProduct,
  FinTransactionResponse as FinTransaction,
  FinTransactionType,
} from "@/services/finance/finance-api";

export interface CatalogOption {
  id: string;
  name: string;
  avatarUrl?: string | null;
  subtitle?: string | null;
}

export interface AvatarUploadResult {
  ok: boolean;
  url?: string;
}
