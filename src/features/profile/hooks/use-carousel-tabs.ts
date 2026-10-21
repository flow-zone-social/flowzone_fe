"use client";
import type { CarouselApi } from "@/shared/components/ui/carousel";
import { useCallback, useEffect, useState } from "react";

export function useCarouselTabs() {
  const [currentTab, setCurrentTab] = useState<number | null>(null);
  const [carouselApi, setCarouselApi] = useState<CarouselApi>();

  const changeTab = useCallback((index: number) => carouselApi?.scrollTo(index), [carouselApi]);

  useEffect(() => {
    if (!carouselApi) return;
    const onSelect = () => setCurrentTab(carouselApi.selectedScrollSnap());
    carouselApi.on("select", onSelect);
    return () => {
      carouselApi.off("select", onSelect);
    };
  }, [carouselApi]);

  return { currentTab, setCurrentTab, setCarouselApi, changeTab };
}
