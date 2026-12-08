import { apiGet, apiPost } from "@/services/core/api-service";
import type { ApiResponse } from "@/shared/types/api-response";

export type FinTransactionType = "INCOME" | "EXPENSE" | "DEBT";

export interface FinCategoryResponse {
  id: string;
  name: string;
  descriptions?: string | null;
  avatarUrl?: string | null;
}

export interface FinProductResponse {
  id: string;
  name: string;
  descriptions?: string | null;
  avatarUrl?: string | null;
  finCategoryId: string;
  finCategoryName: string;
}

export interface FinTransactionResponse {
  id: string;
  name: string;
  descriptions?: string | null;
  avatarUrl?: string | null;
  amount: number;
  type: FinTransactionType;
  isBlocked: boolean;
  finProductId?: string | null;
  finProductName?: string | null;
  finCategoryId?: string | null;
  finCategoryName?: string | null;
  createdAt: string;
}

export interface FinPageResponse<T> {
  items: T[];
  page: number;
  size: number;
  hasMore: boolean;
}

export interface FinCategoryRequest {
  name: string;
  descriptions?: string;
  avatarUrl?: string;
}

export interface FinProductRequest extends FinCategoryRequest {
  finCategoryId: string;
}

export interface FinTransactionRequest extends FinCategoryRequest {
  amount: number;
  type: FinTransactionType;
  finProductId?: string;
}

export interface FinTransactionListParams {
  page: number;
  size: number;
  type?: FinTransactionType;
}

export const getFinCategories = async (): Promise<ApiResponse<FinCategoryResponse[]> | null> =>
  apiGet<FinCategoryResponse[]>("/fin/categories");

export const createFinCategory = async (
  data: FinCategoryRequest,
): Promise<ApiResponse<FinCategoryResponse> | null> =>
  apiPost<FinCategoryResponse>("/fin/categories", data);

export const getFinProducts = async (
  categoryId?: string,
): Promise<ApiResponse<FinProductResponse[]> | null> =>
  apiGet<FinProductResponse[]>("/fin/products", { params: { categoryId } });

export const createFinProduct = async (
  data: FinProductRequest,
): Promise<ApiResponse<FinProductResponse> | null> =>
  apiPost<FinProductResponse>("/fin/products", data);

export const getFinTransactions = async (
  params: FinTransactionListParams,
): Promise<ApiResponse<FinPageResponse<FinTransactionResponse>> | null> =>
  apiGet<FinPageResponse<FinTransactionResponse>>("/fin/transactions", { params });

export const createFinTransaction = async (
  data: FinTransactionRequest,
): Promise<ApiResponse<FinTransactionResponse> | null> =>
  apiPost<FinTransactionResponse>("/fin/transactions", data);
