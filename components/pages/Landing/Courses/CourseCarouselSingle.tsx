"use client";

import LandingChevronLeftIcon from "@/components/icons/LandingChevronLeftIcon";
import CourseCarousel from "@/components/reusableComponents/ReusableSlider";
import { Category } from "@/types/Categories";
import { Course } from "@/types/course";
import { Event } from "@/types/event";
import Link from "next/link";
import DesktopCourseCategories from "./DesktopCourseCategories";

export default function CourseCarouselSingle({
  courses,
  events,
  categories,
  selectedCategory,
  setSelectedCategory,
  title,
  className,
  isFreeCoursesSection = false,
  isEventsSection = false,
}: {
  courses?: Course[] | undefined;
  events?: Event[] | undefined;
  categories: Category[] | undefined;
  selectedCategory: Category | "all";
  setSelectedCategory: (category: Category | "all") => void;
  title: string;
  className?: string;
  isFreeCoursesSection?: boolean;
  isEventsSection?: boolean;
}) {
  return (
    <div className={`xl:pt-10 pt-6 ${className}`}>
      <div className="flex items-center justify-between">
        <h2 className="xl:text-2xl xl:font-bold text-lg font-medium">
          {title}
        </h2>
        <Link
          href={
            isEventsSection
              ? typeof selectedCategory === "object" && selectedCategory
                ? "/events?category=" +
                  selectedCategory.title.replace(/\s+/g, "-").toLowerCase()
                : "/events"
              : isFreeCoursesSection
                ? typeof selectedCategory === "object" && selectedCategory
                  ? "/course?price=free&category=" +
                    selectedCategory.title.replace(/\s+/g, "-").toLowerCase()
                  : "/course?price=free"
                : typeof selectedCategory === "object" && selectedCategory
                  ? "/course?category=" +
                    selectedCategory.title.replace(/\s+/g, "-").toLowerCase()
                  : "/course"
          }
          className="items-center gap-2 flex xl:hidden"
        >
          <span className="text-surface-Accent text-xs">مشاهده همه</span>
          <LandingChevronLeftIcon />
        </Link>
      </div>

      <div className="flex items-center justify-between xl:mt-8 mt-6">
        <DesktopCourseCategories
          categories={categories}
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
          isFreeCoursesSection={isFreeCoursesSection}
        />
        <Link
          href={
            isEventsSection
              ? typeof selectedCategory === "object" && selectedCategory
                ? "/events?category=" +
                  selectedCategory.title.replace(/\s+/g, "-")
                : "/events"
              : isFreeCoursesSection
                ? typeof selectedCategory === "object" && selectedCategory
                  ? "/course?price=free&category=" +
                    selectedCategory.title.replace(/\s+/g, "-").toLowerCase()
                  : "/course?price=free"
                : typeof selectedCategory === "object" && selectedCategory
                  ? "/course?category=" +
                    selectedCategory.title.replace(/\s+/g, "-").toLowerCase()
                  : "/course"
          }
          className="items-center gap-2 hidden xl:flex"
        >
          <span className="text-surface-Accent">مشاهده همه</span>
          <LandingChevronLeftIcon />
        </Link>
      </div>
      {(courses && courses.length > 0) || (events && events.length > 0) ? (
        <div className="xl:mt-0 mt-2">
          <CourseCarousel courses={courses} events={events} />
        </div>
      ) : null}
    </div>
  );
}
