"use client";

import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import ContentsCart from "./ContentsCart";
import "swiper/css";
import useRelatedContents from "@/components/hooks/useRelatedContents";

interface SliderContentsProps {
  eventId?: string;
}

const SliderContents = ({ eventId }: SliderContentsProps) => {
  const { relatedContents, loading } = useRelatedContents(eventId);
  const hasContents = relatedContents.length > 0;

  if (!eventId) return null;

  if (loading && !hasContents) {
    return (
      <Swiper className="mySwiper" slidesPerView={"auto"} spaceBetween={16}>
        {Array.from({ length: 3 }).map((_, index) => (
          <SwiperSlide key={`placeholder-${index}`} className="!w-[90%]">
            <ContentsCart title="در حال بارگذاری..." />
          </SwiperSlide>
        ))}
      </Swiper>
    );
  }

  if (!hasContents) {
    return (
      <p className="text-sm text-content-Secondary">
        هنوز محتوای مرتبطی برای این رویداد ثبت نشده است.
      </p>
    );
  }

  const slides = relatedContents.slice(0, 9);

  return (
    <Swiper className="mySwiper" slidesPerView={"auto"} spaceBetween={16}>
      {slides.map((item) => (
        <SwiperSlide key={item._id ?? item.title} className="!w-[90%]">
          <ContentsCart
            title={item.title ?? ""}
            imageUrl={item.imageUrl ?? item.coverImage}
            link={item.link ?? item.url}
          />
        </SwiperSlide>
      ))}
    </Swiper>
  );
};

export default SliderContents;
