"use client";
import { Spinner } from "@/shared/components/ui/spinner";
import { useExploreItems } from "../../hooks/use-explore";
import { ExploreList } from "../organisms/explore-list";

export default function ExploreFeature() {
  const { data, isPending } = useExploreItems();

  if (isPending) {
    return (
      <div className="flex grow items-center justify-center bg-background">
        <Spinner className="size-8" />
      </div>
    );
  }

  return (
    <div className="flex-grow bg-background transition overflow-auto scrollable-div">
      <div className="lg:max-w-200 mx-auto p-4">
        <ExploreList items={data?.data ?? []} />
      </div>
    </div>
  );
}
