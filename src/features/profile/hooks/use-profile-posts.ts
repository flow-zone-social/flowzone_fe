"use client";

import { getProfilePost } from "@/services/profile/profile-api";
import { profileKeys } from "@/services/profile/profile.key";
import { useInfiniteQuery } from "@tanstack/react-query";

interface PostsCursor {
  lastItemId: string;
  createdAt: string;
}

const INITIAL_CURSOR: PostsCursor = { lastItemId: "", createdAt: "" };

export const POSTS_TAB_INDEX = 0;

export function useProfilePosts(userId: string | null | undefined, currentTab: number | null) {
  const query = useInfiniteQuery({
    queryKey: profileKeys.profilePosts(userId ?? ""),
    queryFn: ({ pageParam }) => getProfilePost({ userId: userId as string, ...pageParam }),
    initialPageParam: INITIAL_CURSOR,
    getNextPageParam: (lastPage): PostsCursor | undefined => {
      const items = lastPage?.data?.items ?? [];
      const last = items[items.length - 1];
      console.log("lastPage", lastPage);
      if (!lastPage?.data?.hasMore || !last) return undefined;
      return { lastItemId: last.id, createdAt: last.createDatetime };
    },
    enabled: !!userId && currentTab === POSTS_TAB_INDEX,
  });

  const postsUser = query.data ? query.data.pages.flatMap((page) => page?.data?.items ?? []) : null;

  return {
    postsUser,
    fetchPostsUser: () => query.fetchNextPage(),
    hasMorePosts: query.hasNextPage,
  };
}
