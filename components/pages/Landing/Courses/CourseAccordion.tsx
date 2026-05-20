"use client";

import LandingChevronLeftIcon from "@/components/icons/LandingChevronLeftIcon";
import CourseCarousel from "@/components/reusableComponents/ReusableSlider";
import { Category } from "@/types/Categories";
import { Course, CourseList } from "@/types/course";
import { Event, EventsResponse } from "@/types/event";
import Link from "next/link";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { useEffect, useState } from "react";
import ApiClient from "@/service/ApiService";
// temporary solution for static category icons
import AiIcon from "@/components/icons/CategoryIcons/AiIcon";
import Artistic from "@/components/icons/CategoryIcons/Artistic";
import Business from "@/components/icons/CategoryIcons/Business";
import ContentCreatorIcon from "@/components/icons/CategoryIcons/ContentCreatorIcon";
import LifeStyleIcon from "@/components/icons/CategoryIcons/LifeStyleIcon";
import MediaIcon from "@/components/icons/CategoryIcons/MediaIcon";
import PersonalImprovment from "@/components/icons/CategoryIcons/PersonalImprovment";
import SpecialTeenagesIcon from "@/components/icons/CategoryIcons/SpecialTeenagesIcon";
import MorePlusIcon from "@/components/icons/MorePlusIcon";
import LessMinusIcon from "@/components/icons/LessMinusIcon";

export const CATEGORY_ICONS = {
  "6739f354b09accd61a05f4fa": AiIcon, // تکنولوژی و AI
  "673dc3c3b09accd61a0713a2": Artistic, // هنری
  "67471a4eb09accd61a097f2a": Business, // کسب و کار
  "673d94acb09accd61a06f5d9": ContentCreatorIcon, // طراحی و تولید محتوا
  "6739f582b09accd61a05f6b4": LifeStyleIcon, // سبک زندگی و خانواده
  "673b0df9b09accd61a064754": MediaIcon, // رسانه
  "6739f8dfb09accd61a05f904": PersonalImprovment, // رشد فردی
  "6758487eb09accd61a0e55fa": SpecialTeenagesIcon, // ویژه نوجوانان
} as const;

export default function CourseAccordion({
  categories,
  title,
  className,
  isFreeCoursesSection = false,
  isEventsSection = false,
}: {
  categories: Category[] | undefined;
  title: string;
  className?: string;
  isFreeCoursesSection?: boolean;
  isEventsSection?: boolean;
}) {
  const apiClient = new ApiClient();
  const [coursesByCategory, setCoursesByCategory] = useState<
    Record<string, Course[]>
  >({});
  const [eventsByCategory, setEventsByCategory] = useState<
    Record<string, Event[]>
  >({});
  const [openCategoryId, setOpenCategoryId] = useState("");

  useEffect(() => {
    if (categories && categories.length > 0) {
      setOpenCategoryId(categories[0]._id);
    }
  }, [categories]);

  useEffect(() => {
    if (!categories) return;

    if (isEventsSection) {
      (async () => {
        const eventsData: Record<string, Event[]> = {};
        for (const category of categories) {
          try {
            const res = await apiClient.get<EventsResponse>(
              `/events?open[instructorID]&open[categoryID]&categoryID=${category._id}`,
            );
            eventsData[category._id] = res?.data?.data?.events || [];
          } catch (error) {
            console.error(
              `Error fetching events for category ${category.title}:`,
              error,
            );
            eventsData[category._id] = [];
          }
        }
        setEventsByCategory(eventsData);
      })();
      return;
    }

    (async () => {
      const coursesData: Record<string, Course[]> = {};
      for (const category of categories) {
        try {
          const res = await apiClient.get<CourseList>(
            `/courses?${isFreeCoursesSection ? "isFree=true&" : ""}open[instructorID]&open[categoryID]&categoryID=${category._id}&status=approve`,
          );
          coursesData[category._id] = res?.data?.data?.courses || [];
        } catch (error) {
          console.error(
            `Error fetching courses for category ${category.title}:`,
            error,
          );
          coursesData[category._id] = [];
        }
      }
      setCoursesByCategory(coursesData);
    })();
  }, [categories, isFreeCoursesSection, isEventsSection]);

  return (
    <div className={`xl:pt-10 pt-6 rounded-t-4xl ${className}`}>
      <div className="flex items-center justify-between">
        <h2 className="xl:text-2xl xl:font-bold text-lg font-medium mb-2">
          {title}
        </h2>
      </div>
      {openCategoryId !== "" && (
        <Accordion
          type="single"
          collapsible
          className="w-full"
          defaultValue="0"
        >
          {categories?.map((category, index) => (
            <AccordionItem
              key={category._id}
              value={index.toString()}
              className="border-none"
            >
              <CustomAccordionTrigger
                cateId={category._id}
                openCategoryId={openCategoryId}
                setOpenCategoryId={setOpenCategoryId}
              >
                <div className="flex items-center my-3 gap-2 w-full">
                  {/* this part is for rendering the indivisual icon for each category  */}
                  {(() => {
                    const Icon =
                      CATEGORY_ICONS[
                        category._id as keyof typeof CATEGORY_ICONS
                      ];
                    const isOpen = openCategoryId === category._id;
                    return Icon ? (
                      <div
                        className={
                          isOpen
                            ? "rounded-lg border border-Primary-6  shrink-0"
                            : "shrink-0"
                        }
                      >
                        <Icon
                          width={34}
                          height={34}
                          color={isOpen ? "var(--color-Primary-6)" : "#bfbfbf"}
                        />
                      </div>
                    ) : null;
                  })()}
                  <div className="flex items-center justify-between w-full">
                    <span className="text-lg font-medium">
                      {category.title}
                    </span>
                    <Link
                      href={
                        isEventsSection
                          ? `/events?category=${category.title.toLowerCase().replace(/\s+/g, "-")}`
                          : `/course?category=${category.title.toLowerCase().replace(/\s+/g, "-")}`
                      }
                      className="items-center gap-2 flex"
                    >
                      <span className="text-surface-Accent text-xs">
                        مشاهده همه
                      </span>
                      <LandingChevronLeftIcon />
                    </Link>
                  </div>
                </div>
              </CustomAccordionTrigger>
              <AccordionContent>
                {isEventsSection
                  ? eventsByCategory[category._id]?.length > 0 && (
                      <div className="">
                        <CourseCarousel
                          events={eventsByCategory[category._id]}
                        />
                      </div>
                    )
                  : coursesByCategory[category._id]?.length > 0 && (
                      <div className="">
                        <CourseCarousel
                          courses={coursesByCategory[category._id]}
                        />
                      </div>
                    )}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      )}
    </div>
  );
}

function CustomAccordionTrigger({
  children,
  cateId,
  openCategoryId,
  setOpenCategoryId,
}: {
  children: React.ReactNode;
  cateId: string;
  openCategoryId: string;
  setOpenCategoryId: React.Dispatch<React.SetStateAction<string>>;
}) {
  return (
    <AccordionTrigger
      onClick={() => setOpenCategoryId(cateId)}
      className="flex items-center justify-between w-full [&>svg]:hidden p-0"
    >
      {children}
      <div>
        {openCategoryId === cateId ? <LessMinusIcon /> : <MorePlusIcon />}
      </div>
    </AccordionTrigger>
  );
}
