"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import Image from "next/image";
import { images } from "./image-data";
import Link from "next/link";
import { Banner } from "@/types/Banners";
import bannerPlaceHolder from "@/public/images/HeroSlider/hanil-banner-default.png";

// Import Swiper styles
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

interface HeroSliderProps {
  className?: string;
  bannerArray: Banner[];
}

export function HeroSlider({ className, bannerArray }: HeroSliderProps) {
  return (
    <div className={className}>
      {bannerArray[0] ? (
        <Swiper
          modules={[Autoplay, Navigation, Pagination]}
          spaceBetween={0}
          slidesPerView={1}
          pagination={
            bannerArray.length > 1 && {
              clickable: true,
              bulletClass:
                "swiper-pagination-bullet !w-1.5 !h-1.5 !opacity-70 !rounded-full !transition-all !duration-300 !bg-Neutral-5 hover:!bg-white/75",
              bulletActiveClass:
                "swiper-pagination-bullet-active !bg-Primary-6 !w-4",
            }
          }
          autoplay={{
            delay: 5000,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
          }}
          loop={true}
          className="w-full h-full lg:rounded-2xl relative "
        >
          {bannerArray?.map((banner, index) => {
            return (
              <SwiperSlide key={index}>
                <Link href={banner?.destinationUrl ?? "#"}>
                  <Image
                    src={banner.imageUrl || bannerPlaceHolder}
                    alt={"hanil banner"}
                    fill
                    className="object-cover lg:rounded-2xl"
                  />
                </Link>
              </SwiperSlide>
            );
          })}
        </Swiper>
      ) : (
        <Image
          src={bannerPlaceHolder}
          alt={"hanil banner"}
          fill
          className="object-cover lg:rounded-2xl !static"
        />
      )}
    </div>
  );
}
