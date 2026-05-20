import { useState, useEffect, useCallback, useMemo, useRef } from "react";
import ApiClient from "@/service/ApiService";
import { Course } from "@/types/course";

interface Instructor {
  displayName: string;
  _id: string;
  userID: string;
  imageUrl: string;
  username: string;
  expertise: string;
  tagsID: string[];
  bio: string;
  video: string;
}

interface UseCategoryCourseDataProps {
  currentPage: number;
  selectedCategories: string[];
  selectedInstructors: string[];
  selectedPrice: string | null;
  selectedSort: string;
  selectedPrerequisite: string | null;
  hasInstructorData: boolean;
  instructorNameMap: Record<string, string>;
  urlParamsProcessed: boolean;
  isRouteReady: boolean;
  isCategoryRoute: boolean;
  currentCategoryId: string | null;
  /** When the API returns no courses, show category SEO/body text from the list endpoint. */
  fallbackCategoryDescription?: string;
}

const ITEMS_PER_PAGE = 9;

export const useCategoryCourseData = ({
  currentPage,
  selectedCategories,
  selectedInstructors,
  selectedPrice,
  selectedSort,
  selectedPrerequisite,
  hasInstructorData,
  instructorNameMap,
  urlParamsProcessed,
  isRouteReady,
  isCategoryRoute,
  currentCategoryId,
  fallbackCategoryDescription = "",
}: UseCategoryCourseDataProps) => {
  const apiClient = useMemo(() => new ApiClient(), []);
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [totalItems, setTotalItems] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const lastRequestRef = useRef<string>("");

  const seeMoreContent = useMemo(() => {
    if (
      courses.length > 0 &&
      courses[0].categoryID &&
      (courses[0].categoryID as { description?: string }).description
    ) {
      return (courses[0].categoryID as { description?: string })
        .description as string;
    }
    if (isCategoryRoute && fallbackCategoryDescription) {
      return fallbackCategoryDescription;
    }
    return "";
  }, [courses, isCategoryRoute, fallbackCategoryDescription]);

  const fetchCourses = useCallback(async () => {
    if (!isRouteReady) return;

    try {
      let url = `courses?page=${currentPage}&limit=${ITEMS_PER_PAGE}&open[categoryID]&open[instructorID]&status=approve`;

      // Handle category route vs regular course page
      if (isCategoryRoute && currentCategoryId) {
        url += `&categoryID=${currentCategoryId}`;
      } else {
        if (selectedCategories.length > 0) {
          selectedCategories.forEach((categoryId) => {
            url += `&categoryID=${categoryId}`;
          });
        }
      }

      if (selectedInstructors.length > 0) {
        url += `&instructorID=${selectedInstructors.join(",")}`;
      }

      if (selectedPrice === "free") {
        url += "&isFree=true";
      } else if (selectedPrice === "paid") {
        url += "&isFree=false";
      }

      switch (selectedSort) {
        case "price-asc":
          url += "&sort=discountedPrice";
          break;
        case "price-desc":
          url += "&sort=-discountedPrice";
          break;
        case "participants":
          url += "&sort=-numberOfParticipants";
          break;
        case "newest":
          url += "&sort=-createdDate";
          break;
        case "popular":
          url += "&sort=-avgRate";
          break;
        default:
          url += "&sort=-createdDate";
          break;
      }

      if (selectedPrerequisite === "has") {
        url += "&hasPrerequisite=true";
      } else if (selectedPrerequisite === "none") {
        url += "&hasPrerequisite=false";
      }

      // Prevent duplicate requests
      if (lastRequestRef.current === url) {
        return;
      }

      lastRequestRef.current = url;
      setLoading(true);

      const response = await apiClient.get<{
        status: string;
        results: number;
        total: number;
        totalPages: number;
        data: {
          courses: Course[];
          total: number;
          totalPages: number;
        };
        content: any;
      }>(url, {}, {}, false);

      if (response?.data) {
        const courses = response.data.data?.courses || [];
        const total =
          response.data.total || response.data.data?.total || courses.length;
        const pages =
          response.data.totalPages ||
          response.data.data?.totalPages ||
          Math.ceil(total / ITEMS_PER_PAGE);

        setCourses(courses);
        setTotalItems(total);
        setTotalPages(pages);
      } else {
        setError("ساختار داده‌های دوره‌ها غیر منتظره بود");
      }
      setLoading(false);
    } catch (err) {
      setError("خطا در بارگذاری دوره‌ها");
      setLoading(false);
    }
  }, [
    currentPage,
    selectedCategories,
    selectedInstructors,
    selectedPrice,
    selectedSort,
    selectedPrerequisite,
    hasInstructorData,
    instructorNameMap,
    apiClient,
    isRouteReady,
    isCategoryRoute,
    currentCategoryId,
  ]);

  useEffect(() => {
    if (urlParamsProcessed) {
      if (isCategoryRoute && !currentCategoryId) return;
      fetchCourses();
    }
  }, [
    urlParamsProcessed,
    currentPage,
    isCategoryRoute,
    currentCategoryId,
    selectedCategories,
    selectedInstructors,
    selectedPrice,
    selectedSort,
    selectedPrerequisite,
    fetchCourses,
  ]);

  return {
    courses,
    loading,
    error,
    totalItems,
    totalPages,
    seeMoreContent,
  };
};
