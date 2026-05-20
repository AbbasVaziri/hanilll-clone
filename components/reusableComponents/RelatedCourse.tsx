"use client";

import React, { useState, useRef, useEffect } from "react";
import { Course } from "@/types/course";
import Image from "next/image";
import Link from "next/link";
import InstructorEpisode from "../icons/InstructorEpisode";
import CategoryGray from "../icons/CategoryGray";

interface RelatedCoursesProps {
  courses: Course[];
  title?: string;
  titleIcon?: React.ReactNode;
}

const RelatedCourses: React.FC<RelatedCoursesProps> = ({
  courses,
  title = "دوره‌های مرتبط",
  titleIcon,
}) => {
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
    setTimeout(checkForScrollPosition, 100);
    return () => window.removeEventListener("resize", checkForScrollPosition);
  }, [courses]);

  const scrollToLeft = () => {
    if (!carouselRef.current) return;
    const cardWidth = 327;
    const gap = 16;
    const scrollAmount = cardWidth + gap;
    carouselRef.current.scrollBy({ left: -scrollAmount, behavior: "smooth" });
  };

  const scrollToRight = () => {
    if (!carouselRef.current) return;
    const cardWidth = 327;
    const gap = 16;
    const scrollAmount = cardWidth + gap;
    carouselRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("fa-IR").format(price);
  };

  const formatDuration = (seconds?: number): string => {
    if (!seconds || isNaN(seconds)) return "";
    if (seconds < 60) {
      return `${Math.floor(seconds)} ثانیه`;
    } else if (seconds < 3600) {
      return `${Math.round(seconds / 60)} دقیقه`;
    } else {
      const hours = Math.floor(seconds / 3600);
      const remainingMinutes = Math.round((seconds % 3600) / 60);
      return remainingMinutes > 0
        ? `${hours} ساعت و ${remainingMinutes} دقیقه`
        : `${hours} ساعت`;
    }
  };

  if (!courses || courses.length === 0) return null;

  return (
    <div className="w-full">
      {/* Slider Container */}
      <div className="relative">
        <div
          ref={carouselRef}
          className="flex overflow-x-auto gap-4 pb-2 snap-x scrollbar-hide"
          onScroll={checkForScrollPosition}
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {courses.map((course) => (
            <Link
              href={`/course/${course.slug}`}
              key={course._id}
              className="flex-shrink-0 w-[327px] h-[114px] snap-start group"
            >
              <div className="bg-white flex rounded-lg border p-3 gap-2 border-border-Primary overflow-hidden transition-all duration-300 hover:-translate-y-1 h-full">
                {/* Course Image */}
                <div className="relative h-[90px] w-[99px] rounded-sm poverflow-hidden">
                  {course.imageUrl ? (
                    <Image
                      src={course.imageUrl}
                      alt={course.title}
                      fill
                      className="object-cover group-hover:scale-105 rounded-sm transition-transform duration-300"
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 flex items-center justify-center">
                      <div className="text-center">
                        <svg
                          className="w-12 h-12 text-gray-300 mx-auto mb-2"
                          fill="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zM9 17l-3-3 1.5-1.5L9 14l6.5-6.5L17 9l-8 8z" />
                        </svg>
                        <span className="text-gray-400 text-xs">
                          بدون تصویر
                        </span>
                      </div>
                    </div>
                  )}
                </div>

                {/* Course Content */}
                <div className=" flex flex-col gap-2">
                  {/* Course Title */}
                  <h3 className="text-sm mb-2 line-clamp-2 leading-6 h-11 duration-200">
                    {course.title}
                  </h3>

                  {/* Instructor */}
                  <div className="flex gap-1 items-center">
                    <InstructorEpisode />
                    <p className="text-xs items-center text-Neutral-8 ">
                      {course.instructorID?.displayName || "نامشخص"}
                    </p>
                  </div>
                  {/* Category */}
                  <div className="flex gap-1 items-center">
                    <CategoryGray />
                    <p className="text-xs items-center text-Neutral-8 ">
                      {course.categoryID?.title || "بدون دسته‌بندی"}
                    </p>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <style jsx>{`
          .scrollbar-hide::-webkit-scrollbar {
            display: none;
          }
          .line-clamp-2 {
            display: -webkit-box;
            -webkit-line-clamp: 2;
            -webkit-box-orient: vertical;
            overflow: hidden;
          }
          .group:hover .group-hover\\:scale-105 {
            transform: scale(1.05);
          }
          .group:hover .group-hover\\:text-blue-600 {
            color: #2563eb;
          }
        `}</style>
      </div>
    </div>
  );
};

export default RelatedCourses;
