"use client";

import ApiClient from "@/service/ApiService";
import { Event, EventsResponse } from "@/types/event";
import { Category } from "@/types/Categories";
import { useEffect, useMemo, useState } from "react";
import CourseCarouselSingle from "../Courses/CourseCarouselSingle";
import dynamic from "next/dynamic";

const CourseAccordion = dynamic(() => import("../Courses/CourseAccordion"), {
  ssr: false,
});

interface EventsSectionProps {
  initialEvents: unknown[];
  initialEventsCategories: unknown[];
}

export default function EventsSection({
  initialEvents,
  initialEventsCategories,
}: EventsSectionProps) {
  const apiClient = useMemo(() => new ApiClient(), []);
  const [allEvents, setAllEvents] = useState<Event[] | undefined>(
    (initialEvents as Event[]) ?? [],
  );
  const [allEventsCategories] = useState<Category[] | undefined>(
    (initialEventsCategories as Category[]) ?? [],
  );
  const [selectedCategoryForAllEvents, setSelectedCategoryForAllEvents] =
    useState<Category | "all">("all");
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const fetchEvents = async () => {
      const url =
        selectedCategoryForAllEvents === "all"
          ? `/events?open[instructorID]&open[categoryID]`
          : `/events?open[instructorID]&categoryID=${selectedCategoryForAllEvents._id}&open[categoryID]`;

      const allEventsRes = await apiClient.get<EventsResponse>(url);
      setAllEvents(allEventsRes?.data?.data?.events);
    };

    fetchEvents().catch(() => {
      setAllEvents((initialEvents as Event[]) ?? []);
    });
  }, [apiClient, initialEvents, selectedCategoryForAllEvents]);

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
    <div className="bg-white">
      <div className="rounded-t-4xl bg-white">
        <div className="lg:max-w-[1440px] lg:mx-auto lg:px-18">
          {!isMobile && (
            <CourseCarouselSingle
              className="hidden lg:block px-4 lg:px-0"
              title="رویدادها"
              events={allEvents}
              categories={allEventsCategories}
              selectedCategory={selectedCategoryForAllEvents}
              setSelectedCategory={setSelectedCategoryForAllEvents}
              isEventsSection={true}
            />
          )}
          {isMobile && (
            <CourseAccordion
              className="px-4 pb-16 lg:px-0"
              title="رویدادها"
              categories={allEventsCategories}
              isEventsSection={true}
            />
          )}
        </div>
      </div>
    </div>
  );
}
