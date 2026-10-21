import { ApiResponse } from "@/shared/types/api-response";
import { hashtagResponse } from "@/shared/types/suggestions";
import { apiGet } from "../core/api-service";

export const getHashtagSuggestions = async (name: string):
  Promise<ApiResponse<hashtagResponse[]> | null> => {
  return apiGet<hashtagResponse[]>(`/hashtag/suggestions?name=${name}`)
}
