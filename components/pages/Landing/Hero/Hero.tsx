"use client";

import Link from "next/link";
import { HeroSlider } from "./HeroSlider";
import Image from "next/image";
import { Suspense, useEffect, useState, useMemo } from "react";
import { Banner } from "@/types/Banners";
import { HeroImagesState } from "@/types/Banners";
import bannerPlaceHolder from "@/public/images/HeroSlider/hanil-banner-default.png";
import LoadingComponents from "@/components/Utils/Loading";

function splitBannersByLayout(bannersArray: Banner[]): HeroImagesState {
  if (!bannersArray?.length) {
    return { firstBanner: null, secondBanner: null, sliderBanners: [] };
  }
  const firstBanner = bannersArray.find((b) => b.priority === 1) ?? null;
  const secondBanner = bannersArray.find((b) => b.priority === 2) ?? null;
  const sliderBanners = bannersArray.filter((b) => b.priority > 2);
  return { firstBanner, secondBanner, sliderBanners };
}

function Hero({ banners }: { banners: Banner[] }) {
  const defaultHeroImages = useMemo(
    () => splitBannersByLayout(banners || []),
    [banners],
  );
  const [heroImages, setHeroImages] =
    useState<HeroImagesState>(defaultHeroImages);

  useEffect(() => {
    if (typeof window === "undefined" || !banners?.length) return;
    const checkLayout = () => {
      if (window.innerWidth < 1024) {
        setHeroImages((prev) => ({
          ...prev,
          sliderBanners: banners,
        }));
      } else {
        setHeroImages(splitBannersByLayout(banners));
      }
    };
    checkLayout();
    window.addEventListener("resize", checkLayout);
    return () => window.removeEventListener("resize", checkLayout);
  }, [banners]);

  const isLoading = !banners?.length;

  return (
    <section className="bg-white lg:bg-transparent grid grid-cols-1 lg:grid-cols-3 gap-[22px] max-w-[1440px] mx-auto lg:py-6 lg:px-18">
      <div className="lg:col-span-2">
        {isLoading ? (
          <div className="w-full aspect-[16/9] lg:h-full lg:aspect-auto rounded-2xl bg-gray-200 dark:bg-gray-700 animate-pulse" />
        ) : (
          <HeroSlider
            className="w-full aspect-[16/9] lg:h-full lg:aspect-auto cursor-pointer"
            bannerArray={heroImages.sliderBanners}
          />
        )}
      </div>

      <div className="grid-rows-2 gap-[22px] hidden lg:grid">
        {isLoading ? (
          <>
            <div className="relative aspect-[16/9] rounded-2xl bg-gray-200 dark:bg-gray-700 animate-pulse" />
            <div className="relative aspect-[16/9] rounded-2xl bg-gray-200 dark:bg-gray-700 animate-pulse" />
          </>
        ) : (
          <>
            <Link
              href={heroImages.firstBanner?.destinationUrl || "#"}
              className="relative aspect-[16/9] cursor-pointer"
            >
              <Suspense fallback={<LoadingComponents />}>
                <Image
                  src={heroImages.firstBanner?.imageUrl || bannerPlaceHolder}
                  alt="hero-1"
                  fill
                  className="object-cover rounded-2xl"
                />
              </Suspense>
            </Link>
            <Link
              href={heroImages.secondBanner?.destinationUrl || "#"}
              className="relative aspect-[16/9] cursor-pointer"
            >
              <Suspense fallback={<LoadingComponents />}>
                <Image
                  src={heroImages.secondBanner?.imageUrl || bannerPlaceHolder}
                  alt="hero-2"
                  fill
                  className="object-cover rounded-2xl"
                />
              </Suspense>
            </Link>
          </>
        )}
      </div>
    </section>
  );
}

export default Hero;
