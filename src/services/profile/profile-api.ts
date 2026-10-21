import { apiDelete, apiGet } from "@/services/core/api-service";
import type { ApiResponse, InfinityResponse } from "@/shared/types/api-response";
import { PostResponse } from "@/shared/types/post";
import type { AccountResponse } from "@/shared/types/profile";

export async function getOwnerProfile(): Promise<ApiResponse<AccountResponse> | null> {
  return apiGet<AccountResponse>("/profile");
}

export async function getProfile(follower_id: string): Promise<ApiResponse<AccountResponse> | null> {
  return apiGet(`/profile/${follower_id}`);
}

export async function requestFollow(userId: string): Promise<ApiResponse<AccountResponse> | null> {
  return apiGet(`/profile/follow/${userId}`);
}

export async function unfollow(userId: string): Promise<ApiResponse<AccountResponse> | null> {
  return apiDelete(`/profile/follow/${userId}`);
}

export async function getFollowers(): Promise<ApiResponse<AccountResponse> | null> {
  return apiGet("/profile/follow/followers");
}

export async function getFollowing(): Promise<ApiResponse<AccountResponse> | null> {
  return apiGet("/profile/follow/following");
}

export async function getProfilePost({
  userId,
  lastItemId,
  createdAt,
}: {
  userId: string;
  lastItemId: string;
  createdAt: string;
}): Promise<ApiResponse<InfinityResponse<PostResponse[]>> | null> {
  return apiGet<InfinityResponse<PostResponse[]>>("/profile/post", {
    params: {
      user_id: userId,
      last_item: lastItemId,
      created_at: createdAt,
    },
  });
}