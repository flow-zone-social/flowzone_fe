"use client";
import { Spinner } from "@/shared/components/ui/spinner";
import { ownerAccountStore } from "@/shared/stores/owner-account-store";
import { useSearchParams } from "next/navigation";
import { useEffect } from "react";
import { PICTURES_TAB_INDEX, useProfileImage, VIDEOS_TAB_INDEX } from "../../hooks/use-attachments";
import { useCarouselTabs } from "../../hooks/use-carousel-tabs";
import { useProfile } from "../../hooks/use-profile";
import { useProfileImageSelect } from "../../hooks/use-profile-image-select";
import { useRequestFollow, useUnfollow } from "../../hooks/use-profile-mutations";
import { useProfilePosts } from "../../hooks/use-profile-posts";
import { ProfileCover } from "../organisms/profile-cover";
import { ProfileHeader } from "../organisms/profile-header";
import { ProfileTabs } from "../organisms/profile-tabs";

export default function Profile() {
  const { user } = ownerAccountStore();
  const searchParams = useSearchParams();
  const userId = searchParams.get("id");

  const isOwner = !userId || userId === user?.id;
  const profileId = isOwner ? user?.id : userId;
  console.log("profileId", user?.id);

  const { handleSelectBackground, handleSelectAvatar } = useProfileImageSelect();

  const { currentTab, setCurrentTab, setCarouselApi, changeTab: clickChangeTab } = useCarouselTabs();

  const { postsUser, fetchPostsUser, hasMorePosts } = useProfilePosts(profileId, currentTab);

  const { pictures, fetchPictures, hasMorePictures } = useProfileImage(
    "image",
    currentTab,
    PICTURES_TAB_INDEX,
  );
  const { pictures: videos, fetchPictures: fetchVideos, hasMorePictures: hasMoreVideos } = useProfileImage(
    "video",
    currentTab,
    VIDEOS_TAB_INDEX,
  );
  const { data: profileData, isPending: isOtherProfilePending } = useProfile(isOwner ? null : userId);
  const profileInfo = isOwner ? user : profileData?.data;
  const isProfilePending = isOwner ? !user?.id : isOtherProfilePending;
  const { mutate: mutateRequestFollow } = useRequestFollow();
  const { mutate: mutateUnfollow } = useUnfollow();

  // ─── handlers ─────────────────────────────────────────────────────────────

  const handleRequestFollow = () => {
    if (!profileId) return;
    mutateRequestFollow(profileId);
  };

  const handleUnfollow = () => {
    if (!profileId) return;
    mutateUnfollow(profileId);
  };

  // ─── initial data load ─────────────────────────────────────────────────────

  useEffect(() => {
    if (!profileId) return;
    queueMicrotask(() => setCurrentTab(0));
  }, [profileId, setCurrentTab]);

  if (isProfilePending) {
    return (
      <div className="flex grow items-center justify-center bg-background">
        <Spinner className="size-8" />
      </div>
    );
  }

  return (
    <div className="flex-grow bg-background transition overflow-auto scrollable-div">
      <div className="lg:max-w-200 mx-auto">
        <ProfileCover
          background={profileInfo?.background}
          isOwner={isOwner}
          onSelectBackground={handleSelectBackground}
        />

        <div className="sm:-mt-6 -mt-4 mx-auto lg:max-w-200">
          <ProfileHeader
            userId={profileId}
            avatar={profileInfo?.avatar}
            displayName={profileInfo?.displayName}
            followers={profileInfo?.follower}
            isOwner={isOwner}
            isFollowing={profileInfo?.follower?.find((item) => user.id === item) ? true : false}
            onSelectAvatar={handleSelectAvatar}
            onViewFollowers={() => clickChangeTab(3)}
            onRequestFollow={handleRequestFollow}
            onUnfollow={handleUnfollow}
          />

          {/* bio */}
          <div className="mt-4 text-center">{profileInfo?.bio ?? ""}</div>

          <ProfileTabs
            isOwner={isOwner}
            currentTab={currentTab}
            onTabClick={clickChangeTab}
            setCarouselApi={setCarouselApi}
            postsUser={postsUser}
            fetchPostsUser={fetchPostsUser}
            hasMorePosts={hasMorePosts}
            pictures={pictures}
            fetchPictures={fetchPictures}
            hasMorePictures={hasMorePictures}
            videos={videos}
            fetchVideos={fetchVideos}
            hasMoreVideos={hasMoreVideos}
          // followers={followers}
          />
        </div>
      </div>
    </div>
  );
}
