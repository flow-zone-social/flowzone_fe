import { getHashtagSuggestions } from '@/services/suggestions/hashtag';
import { hashtagKeys } from '@/services/suggestions/hashtag.key';
import { createSuggestionRender } from '@/shared/components/organisms/suggestion-render';
import { getQueryClient } from '@/shared/lib/query-client';
import { hashtagResponse } from '@/shared/types/suggestions';
import Mention from '@tiptap/extension-mention';
import HashtagList from '../components/organisms/hashtag-list';

export const HashtagMention = Mention.extend({
  name: "hashtag",
  addAttributes() {
    return {
      id: {
        default: null,
        parseHTML: (element) => element.getAttribute("data-id"),
        renderHTML: (attributes) => {
          console.log("renderHTML attributes", attributes)
          return (attributes.id ? { "data-id": attributes.id } : {})
        },
      },
      label: {
        default: null,
        // Không còn thuộc tính HTML riêng — dựng lại từ nội dung text khi parse ngược
        parseHTML: (element) => element.textContent?.replace(/^#/, "") || null,
        renderHTML: () => { },
      },
    };
  },
  parseHTML() {
    return [{ tag: "strong[data-id]" }];
  },
}).configure({
  renderHTML: ({ node }) => [
    "strong",
    { class: "mention-hashtag font-bold", ...(node.attrs.id ? { "data-id": node.attrs.id } : {}) },
    `#${node.attrs.label}`,
  ],
  renderText: ({ node }) => `#${node.attrs.label}`,
  suggestion: {
    char: "#",
    items: async ({ query }): Promise<hashtagResponse[]> => {
      if (!query) return [];
      const data = await getQueryClient().fetchQuery({
        queryKey: hashtagKeys.list(query),
        queryFn: () => getHashtagSuggestions(query),
      })
      return data?.data ?? [];
    },
    render: createSuggestionRender(HashtagList)
  },
})

