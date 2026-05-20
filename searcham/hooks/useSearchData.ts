import { useState, useEffect, useRef } from "react";
import ApiClient from "@/service/ApiService";
import { Course } from "@/types/course";
import { Event } from "@/types/event";
import {
  buildCourseSearchUrl,
  buildInstructorSearchUrl,
  buildEventSearchUrl,
} from "../utils/urlBuilder";

interface Instructor {
  _id: string;
  username: string;
  imageUrl: string;
  displayName: string;
  expertise: string;
  numberOfCourses: number;
  totalLearners: number;
  eventsCount: number;
  numberOfEvents: number;
}

export const useSearchData = (
  tab: string,
  searchTerm: string,
  currentPage: number,
  itemsPerPage: number,
  filters: {
    selectedCategories: string[];
    selectedInstructors: string[];
    selectedPrice: string | null;
    selectedPrerequisite: string | null;
    selectedEventType?: string | null;
    selectedTimeRange?: string | null;
    selectedGift?: string | null;
    selectedLocations?: string[];
    selectedSort: string;
  },
) => {
  const [courses, setCourses] = useState<Course[]>([]);
  const [instructors, setInstructors] = useState<Instructor[]>([]);
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [totalItems, setTotalItems] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const isFetchingRef = useRef(false);

  useEffect(() => {
    // For events, allow fetching even without search term to show all events
    if (!searchTerm.trim() && tab !== "event") return;

    // Prevent multiple simultaneous calls
    if (isFetchingRef.current) return;

    // Add debouncing to prevent multiple rapid calls
    const timeoutId = setTimeout(() => {
      const fetchData = async () => {
        if (isFetchingRef.current) return;
        isFetchingRef.current = true;
        try {
          setLoading(true);
          setError(null);

          const apiClientInstance = new ApiClient();

          if (tab === "course") {
            const url = buildCourseSearchUrl(
              searchTerm,
              currentPage,
              itemsPerPage,
              filters,
            );

            const response = await apiClientInstance.get<{
              status: string;
              results: number;
              total: number;
              totalPages: number;
              data: {
                courses: Course[];
                total: number;
                totalPages: number;
              };
            }>(url);

            if (response && response.data) {
              const courses = response.data.data?.courses || [];
              const total = response.data.total || 0;
              const totalPages =
                response.data.totalPages || Math.ceil(total / itemsPerPage);

              // Ensure totalPages is calculated correctly
              const calculatedTotalPages = Math.ceil(total / itemsPerPage);
              const finalTotalPages =
                totalPages > 0
                  ? Math.min(totalPages, calculatedTotalPages)
                  : calculatedTotalPages;

              setCourses(courses);
              setTotalItems(total);
              setTotalPages(finalTotalPages);
            }
          } else if (tab === "instructor") {
            const url = buildInstructorSearchUrl(
              searchTerm,
              currentPage,
              itemsPerPage,
              {
                selectedCategories: filters.selectedCategories,
                selectedSort: filters.selectedSort,
              },
            );

            const response = await apiClientInstance.get<{
              status: string;
              results: number;
              total: number;
              totalPages: number;
              data: {
                instructors: Instructor[];
                total: number;
                totalPages: number;
              };
            }>(url);

            if (response && response.data) {
              const instructors = response.data.data?.instructors || [];
              const total = response.data.total || 0;
              const totalPages =
                response.data.totalPages || Math.ceil(total / itemsPerPage);

              // Ensure totalPages is calculated correctly
              const calculatedTotalPages = Math.ceil(total / itemsPerPage);
              const finalTotalPages =
                totalPages > 0
                  ? Math.min(totalPages, calculatedTotalPages)
                  : calculatedTotalPages;

              const normalizedInstructors = instructors.map(
                (instructor: any) => ({
                  _id: instructor._id,
                  username: instructor.username,
                  imageUrl: instructor.imageUrl,
                  displayName: instructor.displayName,
                  expertise: instructor.expertise,
                  numberOfCourses: instructor.numberOfCourses ?? 0,
                  totalLearners: instructor.totalLearners ?? 0,
                  eventsCount: instructor.eventsCount ?? 0,
                  numberOfEvents:
                    instructor.numberOfEvents ?? instructor.eventsCount ?? 0,
                }),
              );

              setInstructors(normalizedInstructors);
              setTotalItems(total);
              setTotalPages(finalTotalPages);
            }
          } else if (tab === "event") {
            const url = buildEventSearchUrl(
              searchTerm,
              currentPage,
              itemsPerPage,
              {
                selectedCategories: filters.selectedCategories,
                selectedEventType: filters.selectedEventType || null,
                selectedTimeRange: filters.selectedTimeRange || null,
                selectedGift: filters.selectedGift || null,
                selectedLocations: filters.selectedLocations || [],
                selectedSort: filters.selectedSort,
              },
            );

            const response = await apiClientInstance.get<{
              status: string;
              results: number;
              total: number;
              totalPages: number;
              data: {
                events: Event[];
                total: number;
                totalPages: number;
              };
            }>(url);

            if (response && response.data) {
              const events = response.data.data?.events || [];
              const total =
                response.data.total || response.data.data?.total || 0;
              const totalPages =
                response.data.totalPages ||
                response.data.data?.totalPages ||
                Math.ceil(total / itemsPerPage);

              // Ensure totalPages is calculated correctly
              const calculatedTotalPages = Math.ceil(total / itemsPerPage);
              const finalTotalPages =
                totalPages > 0
                  ? Math.min(totalPages, calculatedTotalPages)
                  : calculatedTotalPages;

              setEvents(events);
              setTotalItems(total);
              setTotalPages(finalTotalPages);
            }
          }
        } catch (err) {
          console.error(`Failed to fetch ${tab}s:`, err);
          // setError(
          //   tab === "course"
          //     ? "خطا در بارگذاری دوره‌ها"
          //     : tab === "instructor"
          //       ? "خطا در بارگذاری مربی‌ها"
          //       : "خطا در بارگذاری رویدادها",
          // );
          // if (tab === "course") {
          //   setCourses([]);
          // } else if (tab === "instructor") {
          //   setInstructors([]);
          // } else {
          //   setEvents([]);
          // }
        } finally {
          setLoading(false);
          isFetchingRef.current = false;
        }
      };

      fetchData();
    }, 300); // 300ms debounce

    return () => clearTimeout(timeoutId);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    tab,
    searchTerm,
    currentPage,
    itemsPerPage,
    filters.selectedCategories,
    filters.selectedInstructors,
    filters.selectedPrice,
    filters.selectedPrerequisite,
    filters.selectedEventType,
    filters.selectedTimeRange,
    filters.selectedGift,
    filters.selectedLocations,
    filters.selectedSort,
  ]);

  return {
    courses,
    instructors,
    events,
    loading,
    error,
    totalItems,
    totalPages,
  };
};
