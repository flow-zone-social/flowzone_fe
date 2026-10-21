import { getHashtagSuggestions } from "@/services/suggestions/hashtag";
import { hashtagKeys } from "@/services/suggestions/hashtag.key";
import { useQuery } from "@tanstack/react-query";

export function useHashtagSuggestions(suggestionName: string) {
  return useQuery({
    queryKey: hashtagKeys.list(suggestionName),
    queryFn: () => getHashtagSuggestions(suggestionName),
    enabled: !!suggestionName,
  })
}