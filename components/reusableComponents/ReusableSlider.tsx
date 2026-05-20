// components/reusableComponents/ReusableSlider.tsx
import React, { useState, useRef, useEffect } from "react";
import { Course } from "@/types/course";
import CourseCard from "@/components/ListCourse/CardListCourse";
import EventCard from "@/components/Event/EventCard";
import EventCard2 from "@/components/Event/EventCard2";
import { Event } from "@/types/event";
import { EntityID } from "@/types/CarouselApiResponse";

const isValidCourse = (course: any): course is Course =>
  course &&
  typeof course === "object" &&
  typeof course._id === "string" &&
  course._id.trim() !== "";

const isValidEvent = (event: any): event is Event =>
  event &&
  typeof event === "object" &&
  typeof event._id === "string" &&
  event._id.trim() !== "";

const isValidEventEntityID = (entityID: any): entityID is EntityID =>
  entityID &&
  typeof entityID === "object" &&
  entityID.entityType === "event" &&
  entityID.details &&
  typeof entityID.details._id === "string" &&
  entityID.details._id.trim() !== "";

interface CarouselProps {
  courses?: Course[] | null;
  events?: Event[] | null;
  eventEntityIDs?: EntityID[] | null;
  title?: string;
  titleIcon?: React.ReactNode;
  leftArrowSvg?: React.ReactNode;
  rightArrowSvg?: React.ReactNode;
}

const CourseCarousel: React.FC<CarouselProps> = ({
  courses,
  events,
  eventEntityIDs,
  title,
  titleIcon,
  leftArrowSvg,
  rightArrowSvg,
}) => {
  const carouselRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const validCourses = Array.isArray(courses)
    ? courses.filter(isValidCourse)
    : [];
  const validEvents = Array.isArray(events) ? events.filter(isValidEvent) : [];
  const validEventEntityIDs = Array.isArray(eventEntityIDs)
    ? eventEntityIDs.filter(isValidEventEntityID)
    : [];

  const useEventCard2 = validEventEntityIDs.length > 0;

  const mode: "courses" | "events" =
    validCourses.length > 0 ? "courses" : "events";

  const items =
    mode === "courses"
      ? validCourses
      : useEventCard2
        ? validEventEntityIDs
        : validEvents;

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
  }, [items.length]);

  const getScrollStep = () => {
    const el = carouselRef.current;
    if (!el) return 0;

    const firstCard = el.querySelector<HTMLElement>("[data-carousel-card]");
    if (!firstCard) return 0;

    const cardWidth = firstCard.getBoundingClientRect().width;
    const styles = window.getComputedStyle(el);
    const gap = Number.parseFloat(styles.columnGap || styles.gap || "0") || 0;
    return cardWidth + gap;
  };

  const scrollToLeft = () => {
    if (!carouselRef.current) return;
    const step = getScrollStep();
    if (!step) return;
    carouselRef.current.scrollBy({ left: -step, behavior: "smooth" });
  };

  const scrollToRight = () => {
    if (!carouselRef.current) return;
    const step = getScrollStep();
    if (!step) return;
    carouselRef.current.scrollBy({ left: step, behavior: "smooth" });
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
    <div className="w-full py-4 lg:py-8 text-right flex justify-center">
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
                !canScrollLeft ? "opacity-50 cursor-not-allowed" : ""
              }`}
              aria-label="Scroll left"
              disabled={!canScrollLeft}
            >
              {leftArrowSvg || defaultLeftArrow}
            </button>
          )}

          {items.length >= 5 && (
            <button
              onClick={scrollToRight}
              className={`absolute -right-6 lg:-right-8 top-1/2 transform -translate-y-1/2 z-10 hidden lg:block cursor-pointer ${
                !canScrollRight ? "opacity-50 cursor-not-allowed" : ""
              }`}
              aria-label="Scroll right"
              disabled={!canScrollRight}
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
                items.map((item: any) => (
                  <div
                    key={
                      mode === "events" && useEventCard2
                        ? item.entityID || item._id
                        : item._id
                    }
                    data-carousel-card
                    className="flex-shrink-0 w-[80vw] max-w-[327px] sm:w-[320px] sm:max-w-none md:w-[300px] h-[447px] lg:h-[433px] snap-start"
                  >
                    {mode === "events" ? (
                      useEventCard2 ? (
                        <EventCard2
                          entityID={item}
                          className="h-[447px] lg:h-[433px]"
                        />
                      ) : (
                        <EventCard
                          event={item}
                          className="h-[447px] lg:h-[433px]"
                        />
                      )
                    ) : (
                      <CourseCard course={item} />
                    )}
                  </div>
                ))
              ) : (
                <div className="flex items-center justify-center w-full py-8 text-gray-500">
                  {mode === "events"
                    ? "هیچ رویدادی یافت نشد"
                    : "هیچ دوره‌ای یافت نشد"}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseCarousel;
