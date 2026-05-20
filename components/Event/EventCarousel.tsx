"use client";
// components/Event/EventCrousel.tsx
import { useRouter } from "next/navigation";
import React, { useState, useRef, useEffect, useMemo } from "react";
import EventCard from "@/components/Event/EventCard";
import { Event } from "@/types/event";
import ApiClient from "@/service/ApiService";
import { EventsResponse } from "@/types/event";

const isValidEvent = (event: any): event is Event =>
  event &&
  typeof event === "object" &&
  typeof event._id === "string" &&
  event._id.trim() !== "";

interface EventCarouselProps {
  instructorID: string;
  title?: string;
  /**
   * Custom classes for the title size/typography. Defaults to the carousel's standard size.
   */
  titleClassName?: string;
  titleIcon?: React.ReactNode;
  leftArrowSvg?: React.ReactNode;
  rightArrowSvg?: React.ReactNode;
  /**
   * Controls the divider line under the title. Defaults to true.
   */
  titleDivider?: boolean;
  /**
   * If provided, every card inside the carousel will go to `${link}/{event.slug}`
   * instead of its own detail link.
   */
  link?: string;
}

const EventCrousel: React.FC<EventCarouselProps> = ({
  instructorID,
  title,
  titleIcon,
  titleClassName = "text-lg lg:text-2xl font-medium",
  leftArrowSvg,
  rightArrowSvg,
  titleDivider = true,
  link,
}) => {
  const carouselRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);
  const apiClient = useMemo(() => new ApiClient(), []);
  const router = useRouter();

  const validEvents = events.filter(isValidEvent);
  const showTitleDivider = titleDivider ?? true;
  const hasCustomLink = link !== undefined;
  const normalizedLink = hasCustomLink ? (link?.replace(/\/$/, "") ?? "") : "";

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        setLoading(true);
        const response = await apiClient.get<EventsResponse>(
          `events?instructors.instructorID=${instructorID}`,
        );
        if (response?.data?.data?.events) {
          setEvents(response.data.data.events);
        }
      } catch {
        // setEvents([]);
      } finally {
        setLoading(false);
      }
    };

    if (instructorID) {
      fetchEvents();
    }
  }, [instructorID, apiClient]);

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
  }, [validEvents.length]);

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
        d="M14 40H26C36 40 40 36 40 26V14C40 4 36 0 26 0L14 0C4 0 0 4 0 14L0 26C0 36 4 40 14 40Z"
        fill="black"
        fillOpacity="0.64"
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
        d="M26 2.59078e-06L14 1.5417e-06C4 6.67477e-07 -6.67478e-07 4 -1.54171e-06 14L-2.59078e-06 26C-3.46501e-06 36 4 40 14 40L26 40C36 40 40 36 40 26L40 14C40 4 36 3.46501e-06 26 2.59078e-06Z"
        fill="black"
        fillOpacity="0.64"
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
    <div className="w-full py-4 lg:py-8 text-right mx-auto max-w-[1440px]">
      <div className="w-full px-4 lg:px-6 xl:px-18">
        {title && (
          <div
            className={`flex items-center gap-2 mb-4 pb-3 lg:pb-4 lg:mb-6 ${
              showTitleDivider ? "border-b border-Border-Primary" : ""
            }`}
          >
            {titleIcon && <span className="flex-shrink-0">{titleIcon}</span>}
            <h2 className={titleClassName}>{title}</h2>
          </div>
        )}

        <div className="relative">
          {validEvents.length >= 5 && (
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

          {validEvents.length >= 5 && (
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
            className="flex overflow-x-auto pb-4 snap-x hide-scrollbar"
            onScroll={checkForScrollPosition}
          >
            {loading ? (
              <div className="flex items-center justify-center w-full py-8 text-gray-500"></div>
            ) : validEvents.length > 0 ? (
              validEvents.map((event: Event) => (
                <div
                  key={event._id}
                  className="flex-shrink-0 w-[327px] lg:w-[300px] h-[447px] lg:h-[433px] snap-start mr-4 lg:mr-8 "
                >
                  <div className="relative w-full h-full">
                    <EventCard
                      event={event}
                      className={hasCustomLink ? "pointer-events-none" : ""}
                    />
                    {hasCustomLink && (
                      <button
                        type="button"
                        className="absolute inset-0 w-full h-full cursor-pointer"
                        onClick={() =>
                          router.push(
                            normalizedLink
                              ? `${normalizedLink}/${event.slug}`
                              : `/${event.slug}`,
                          )
                        }
                        aria-label="دیدن رویداد از طریق لینک سفارشی"
                      />
                    )}
                  </div>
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
  );
};

export default EventCrousel;
