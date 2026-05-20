"use client";

import { Course } from "@/types/course";
import { Event } from "@/types/event";
import Link from "next/link";
import LandingChevronLeftIcon from "@/components/icons/LandingChevronLeftIcon";
import CourseCarousel from "@/components/reusableComponents/ReusableSlider";
import { Carousel } from "@/types/CarouselApiResponse";

interface LandingCarouselProps {
  carousel: Carousel;
  initialCourses?: unknown[];
  initialEvents?: unknown[];
}

export default function LandingCarousel({
  carousel,
  initialCourses = [],
  initialEvents = [],
}: LandingCarouselProps) {
  const courses = (initialCourses ?? []) as Course[];
  const events = (initialEvents ?? []) as Event[];

  const isTypeCategory = carousel.type === "category";

  const isEventsMode = carousel.entityType === "event";

  const seeAllHref = (() => {
    const slugify = (text: string): string =>
      text
        .toString()
        .toLowerCase()
        .replace(/\s+/g, "-")
        .replace(/[^\u0100-\uFFFF\w\-]/g, "-")
        .replace(/\-\-+/g, "-")
        .replace(/^-+/, "")
        .replace(/-+$/, "");
    if (isTypeCategory && carousel.categoryID) {
      return carousel.entityType === "event"
        ? `/events?category=${slugify(carousel.categoryID.title)}`
        : `/course?category=${slugify(carousel.categoryID.title)}`;
    }
    return carousel.entityType === "event" ? "/events" : "/course";
  })();

  return (
    <div className="">
      <div className="rounded-t-4xl bg-white">
        <div className="lg:max-w-[1440px] lg:mx-auto lg:px-18 ">
          <div className="xl:pt-10 pt-6">
            <div className="flex items-center justify-between px-4 lg:px-0">
              {isTypeCategory ? (
                <h2 className=" xl:font-bold font-medium  xl:text-lg gap-1 flex items-center">
                  <p>
                    {carousel.entityType === "event" ? "رویدادها" : "دوره‌ها"}{" "}
                    /{" "}
                  </p>
                  <p className="xl:text-2xl text-lg pb-1 text-Primary-6">
                    {carousel.categoryID?.title}
                  </p>
                </h2>
              ) : (
                <h2 className="xl:text-2xl xl:font-bold text-lg font-medium">
                  {carousel.title}
                </h2>
              )}

              <Link href={seeAllHref} className="items-center gap-2 flex">
                <span className="text-Primary-6 text-xs xl:text-base">
                  مشاهده همه
                </span>
                <LandingChevronLeftIcon />
              </Link>
            </div>

            {(isEventsMode ? events : courses).length > 0 && (
              <div className="lg:mt-5 mt-2 pb-6">
                <CourseCarousel
                  events={isEventsMode ? events : []}
                  courses={!isEventsMode ? courses : []}
                  eventEntityIDs={[]}
                />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
