import { apiGet, apiPost } from "@/services/core/api-service";
import type { ApiResponse } from "@/shared/types/api-response";

export interface ExploreItemResponse {
  id: string;
  name: string;
}

export const getExploreItems = async (): Promise<ApiResponse<ExploreItemResponse[]> | null> =>
  apiGet<ExploreItemResponse[]>("/explore");

export const createExploreItem = async (
  data: Partial<ExploreItemResponse>,
): Promise<ApiResponse<ExploreItemResponse> | null> => apiPost<ExploreItemResponse>("/explore", data);
