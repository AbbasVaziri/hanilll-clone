"use client";

import ApiClient from "@/service/ApiService";
import { Course, CourseList } from "@/types/course";
import { Category } from "@/types/Categories";
import { useEffect, useState } from "react";
import CourseCarouselSingle from "./CourseCarouselSingle";
import CourseAccordion from "./CourseAccordion";
import HanilStorySection from "./HanilStorySection";

interface CoursesProps {
  initialFreeCourses: unknown[];
  initialAllCourses: unknown[];
  initialFreeCoursesCategories: unknown[];
  initialAllCoursesCategories: unknown[];
}

export default function Courses({
  initialFreeCourses,
  initialAllCourses,
  initialFreeCoursesCategories,
  initialAllCoursesCategories,
}: CoursesProps) {
  const apiClient = new ApiClient();
  const [freeCoursesCategories, setFreeCoursesCategories] = useState<
    Category[] | undefined
  >((initialFreeCoursesCategories as Category[]) ?? []);
  const [allCoursesCategories, setAllCoursesCategories] = useState<
    Category[] | undefined
  >((initialAllCoursesCategories as Category[]) ?? []);
  const [freeCourses, setFreeCourses] = useState<Course[] | undefined>(
    (initialFreeCourses as Course[]) ?? [],
  );
  const [allCourses, setAllCourses] = useState<Course[] | undefined>(
    (initialAllCourses as Course[]) ?? [],
  );
  const [selectedCategoryForFreeCourses, setSelectedCategoryForFreeCourses] =
    useState<Category | "all">("all");
  const [selectedCategoryForAllCourses, setSelectedCategoryForAllCourses] =
    useState<Category | "all">("all");
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const fetchFreeCourses = async () => {
      const url =
        selectedCategoryForFreeCourses === "all"
          ? `/courses?isFree=true&open[instructorID]&open[categoryID]&status=approve`
          : `/courses?isFree=true&open[instructorID]&categoryID=${selectedCategoryForFreeCourses._id}&open[categoryID]&status=approve`;

      const freeCoursesRes = await apiClient.get<CourseList>(url);
      setFreeCourses(freeCoursesRes?.data?.data?.courses);
    };

    fetchFreeCourses().catch((error) => {
      console.error(error);
      setFreeCourses((initialFreeCourses as Course[]) ?? []);
    });
  }, [selectedCategoryForFreeCourses]);

  useEffect(() => {
    const fetchAllCourses = async () => {
      const url =
        selectedCategoryForAllCourses === "all"
          ? `/courses?open[instructorID]&open[categoryID]&status=approve`
          : `/courses?open[instructorID]&categoryID=${selectedCategoryForAllCourses._id}&open[categoryID]&status=approve`;

      const allCoursesRes = await apiClient.get<CourseList>(url);
      setAllCourses(allCoursesRes?.data?.data?.courses);
    };

    fetchAllCourses().catch((error) => {
      console.error(error);
      setAllCourses((initialAllCourses as Course[]) ?? []);
    });
  }, [selectedCategoryForAllCourses]);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const checkMobile = () => {
        setIsMobile(window.innerWidth < 1024);
      };
      checkMobile();
      window.addEventListener("resize", checkMobile);
      return () => window.removeEventListener("resize", checkMobile);
    }
  }, []);

  return (
    <div className="lg:rounded-t-4xl bg-white">
      <div className="lg:max-w-[1440px] lg:mx-auto lg:px-18">
        <CourseCarouselSingle
          className="px-4 lg:px-0 pb-8 lg:pb-0"
          title="دوره‌های رایگان"
          courses={freeCourses}
          categories={freeCoursesCategories}
          selectedCategory={selectedCategoryForFreeCourses}
          setSelectedCategory={setSelectedCategoryForFreeCourses}
          isFreeCoursesSection={true}
        />

        <HanilStorySection />

        {!isMobile && (
          <CourseCarouselSingle
            className="hidden lg:block px-4 lg:px-0"
            title="دوره‌ها"
            courses={allCourses}
            categories={allCoursesCategories}
            selectedCategory={selectedCategoryForAllCourses}
            setSelectedCategory={setSelectedCategoryForAllCourses}
          />
        )}
        {isMobile && (
          <CourseAccordion
            className="px-4 pb-16 lg:px-0 bg-white"
            title="دوره‌ها"
            categories={allCoursesCategories}
          />
        )}
      </div>
    </div>
  );
}
