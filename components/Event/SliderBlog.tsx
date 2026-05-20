import { BlogType } from "@/types/Blog";
import React, { useEffect, useRef, useState } from "react";
import CardBlog from "./CardBlog";

interface Props {
  title: string;
  titleIcon?: React.ReactNode;
  rightArrowSvg?: React.ReactNode;
  leftArrowSvg?: React.ReactNode;
  items: BlogType[];
}

const SliderBlog = ({
  title,
  items,
  leftArrowSvg,
  rightArrowSvg,
  titleIcon,
}: Props) => {
  const carouselRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const checkForScrollPosition = () => {
    if (!carouselRef.current) return;
    const { scrollLeft, scrollWidth, clientWidth } = carouselRef.current;
    const maxScroll = scrollWidth - clientWidth;
    setCanScrollLeft(Math.abs(scrollLeft) < maxScroll - 10);
    setCanScrollRight(Math.abs(scrollLeft) > 10);
  };

  useEffect(() => {
    checkForScrollPosition();
    window.addEventListener("resize", checkForScrollPosition);
    const t = setTimeout(checkForScrollPosition, 100);
    return () => {
      window.removeEventListener("resize", checkForScrollPosition);
      clearTimeout(t);
    };
  }, []);

  const scrollToLeft = () => {
    if (!carouselRef.current) return;
    const cardWidth = window.innerWidth >= 768 ? 300 : 327;
    const gap = 8;
    const scrollAmount = cardWidth + gap;
    carouselRef.current.scrollBy({ left: -scrollAmount, behavior: "smooth" });
  };

  const scrollToRight = () => {
    if (!carouselRef.current) return;
    const cardWidth = window.innerWidth >= 768 ? 300 : 327;
    const gap = 8;
    const scrollAmount = cardWidth + gap;
    carouselRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
  };
  const defaultLeftArrow = (
    <svg
      width="40"
      height="40"
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        className="arrow-bg"
        d="M14 40H26C36 40 40 36 40 26V14C40 4 36 0 26 0L14 0C4 0 0 4 0 14L0 26C0 36 4 40 14 40Z"
        fill="var(--color-surface-Accent)"
      />
      <path
        d="M22.52 27.0599L15.48 19.9999L22.52 12.9399"
        stroke="white"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );

  const defaultRightArrow = (
    <svg
      width="40"
      height="40"
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        className="arrow-bg"
        d="M26 2.59078e-06L14 1.5417e-06C4 6.67477e-07 -6.67478e-07 4 -1.54171e-06 14L-2.59078e-06 26C-3.46501e-06 36 4 40 14 40L26 40C36 40 40 36 40 26L40 14C40 4 36 3.46501e-06 26 2.59078e-06Z"
        fill="var(--color-surface-Accent)"
      />
      <path
        d="M17.48 12.9401L24.52 20.0001L17.48 27.0601"
        stroke="white"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
  return (
    <div className="w-full py-4 px-4 lg:px-0 lg:py-8 text-right flex justify-center">
      <div className="w-full max-w-[1296px] mx-auto">
        {title && (
          <div className="flex items-center gap-2 mb-4 ">
            {titleIcon && <span className="flex-shrink-0">{titleIcon}</span>}
            <h2 className="text-base lg:text-lg font-medium">{title}</h2>
          </div>
        )}

        <div className="relative">
          {items.length >= 5 && (
            <button
              onClick={scrollToLeft}
              className={`absolute -left-6 lg:-left-9 top-1/2 transform -translate-y-1/2 z-10 hidden lg:block cursor-pointer ${
                items.length < 5 ? "opacity-50 cursor-not-allowed" : ""
              }`}
              aria-label="Scroll left"
              disabled={items.length < 5}
            >
              {leftArrowSvg || defaultLeftArrow}
            </button>
          )}

          {items.length >= 5 && (
            <button
              onClick={scrollToRight}
              className={`absolute -right-6 lg:-right-8 top-1/2 transform -translate-y-1/2 z-10 hidden lg:block cursor-pointer ${
                items.length < 5 ? "opacity-50 cursor-not-allowed" : ""
              }`}
              aria-label="Scroll right"
              disabled={items.length < 5}
            >
              {rightArrowSvg || defaultRightArrow}
            </button>
          )}

          <div
            ref={carouselRef}
            className="flex overflow-x-auto gap-2 lg:gap-4 pb-4 snap-x scrollbar-hide"
            onScroll={checkForScrollPosition}
          >
            <div className="flex gap-2 lg:gap-4 min-w-full">
              {items.length > 0 ? (
                items.map((item, index) => (
                  <div
                    key={index}
                    className="flex-shrink-0 w-[327px] lg:w-[300px]  snap-start"
                  >
                    <CardBlog blog={item} />
                  </div>
                ))
              ) : (
                <div className="flex items-center justify-center w-full py-8 text-gray-500">
                  هیچ رویدادی یافت نشد
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SliderBlog;
