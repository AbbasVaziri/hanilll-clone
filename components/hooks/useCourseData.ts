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

interface UseCourseDataProps {
  currentPage: number;
  selectedCategories: string[];
  selectedInstructors: string[];
  selectedPrice: string | null;
  selectedSort: string;
  selectedPrerequisite: string | null;
  hasInstructorData: boolean;
  instructorNameMap: Record<string, string>;
  urlParamsProcessed: boolean;
  initialDataLoaded: boolean;
}

const ITEMS_PER_PAGE = 9;

export const useCourseData = ({
  currentPage,
  selectedCategories,
  selectedInstructors,
  selectedPrice,
  selectedSort,
  selectedPrerequisite,
  hasInstructorData,
  instructorNameMap,
  urlParamsProcessed,
  initialDataLoaded,
}: UseCourseDataProps) => {
  const apiClient = useMemo(() => new ApiClient(), []);
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [totalItems, setTotalItems] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [seeMoreContent, setSeeMoreContent] = useState<string>("");
  const lastRequestRef = useRef<string>("");

  const fetchCourses = useCallback(async () => {
    try {
      let url = `courses?page=${currentPage}&limit=${ITEMS_PER_PAGE}&open[tagsID]&open[categoryID]&open[instructorID]&status=approve`;

      if (selectedCategories.length > 0) {
        url += `&categoryID=${selectedCategories.join(",")}`;
      }

      if (selectedInstructors.length > 0 && hasInstructorData) {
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
        setLoading(false);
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
        content: string;
      }>(url);

      if (response && response.data) {
        const courses = response.data.data?.courses || [];
        const total =
          response.data.data?.total || response.data.total || courses.length;
        const pages =
          response.data.data?.totalPages ||
          response.data.totalPages ||
          Math.ceil(total / ITEMS_PER_PAGE);

        const processedCourses = courses.map((course) => {
          if (
            course.instructorID &&
            (!hasInstructorData ||
              !instructorNameMap[String(course.instructorID)])
          ) {
            return {
              ...course,
              instructorName: "استاد نامشخص",
            };
          }
          return course;
        });

        setCourses(processedCourses);
        setTotalItems(total);
        setTotalPages(pages);

        if (response.data.content) {
          setSeeMoreContent(response.data.content);
        }
      }
      setLoading(false);
    } catch (err) {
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
  ]);

  useEffect(() => {
    if (urlParamsProcessed && initialDataLoaded) {
      fetchCourses();
    }
  }, [
    urlParamsProcessed,
    initialDataLoaded,
    currentPage,
    selectedCategories,
    selectedInstructors,
    selectedPrice,
    selectedSort,
    selectedPrerequisite,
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
