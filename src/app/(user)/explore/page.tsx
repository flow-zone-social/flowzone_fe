"use client";
import dynamic from "next/dynamic";

const ExploreFeature = dynamic(() => import("@/features/explore/components/pages/explore-feature"), {
  ssr: false,
});

export default function ExplorePage() {
  return <ExploreFeature />;
}
