import { useEffect, useState, useMemo, useRef } from "react";

interface Category {
  _id: string;
  title: string;
}

interface Instructor {
  _id: string;
  username: string;
  displayName: string;
  expertise: string;
}

const slugify = (text: string) => {
  return text
    .toString()
    .toLowerCase()
    .replace(/\s+/g, "-")
    .replace(/[^\u0100-\uFFFF\w\-]/g, "-")
    .replace(/\-\-+/g, "-")
    .replace(/^-+/, "")
    .replace(/-+$/, "");
};

interface UseCategoryURLSyncProps {
  searchParamsObj: { [key: string]: string | string[] | undefined };
  categories: Category[];
  instructors: Instructor[];
  hasInstructorData: boolean;
  selectedCategories: string[];
  selectedInstructors: string[];
  selectedPrice: string | null;
  selectedPrerequisite: string | null;
  selectedSort: string;
  currentPage: number;
  isCategoryRoute: boolean;
  setSelectedCategories: (value: string[]) => void;
  setSelectedInstructors: (value: string[]) => void;
  setSelectedPrice: (value: string | null) => void;
  setSelectedPrerequisite: (value: string | null) => void;
  setSelectedSort: (value: string) => void;
  setCurrentPage: (value: number) => void;
}

export const useCategoryURLSync = ({
  searchParamsObj,
  categories,
  instructors,
  hasInstructorData,
  selectedCategories,
  selectedInstructors,
  selectedPrice,
  selectedPrerequisite,
  selectedSort,
  currentPage,
  isCategoryRoute,
  setSelectedCategories,
  setSelectedInstructors,
  setSelectedPrice,
  setSelectedPrerequisite,
  setSelectedSort,
  setCurrentPage,
}: UseCategoryURLSyncProps) => {
  const [mounted, setMounted] = useState(false);
  const [urlParamsProcessed, setUrlParamsProcessed] = useState(false);
  const didInit = useRef(false);

  const searchParams = useMemo(
    () => ({
      get: (key: string) => {
        if (!searchParamsObj) return null;
        const value = searchParamsObj[key];
        if (typeof value === "string") return value;
        if (Array.isArray(value)) return value[0];
        return null;
      },
      toString: () => {
        if (!searchParamsObj) return "";
        const params = new URLSearchParams();
        Object.entries(searchParamsObj).forEach(([key, value]) => {
          if (typeof value === "string") {
            params.set(key, value);
          } else if (Array.isArray(value)) {
            params.set(key, value[0]);
          }
        });
        return params.toString();
      },
    }),
    [searchParamsObj],
  );

  const categoryNameMap = useMemo(() => {
    const map: Record<string, string> = {};
    categories.forEach((category) => {
      map[category._id] = category.title;
    });
    return map;
  }, [categories]);

  const categoryIdMap = useMemo(() => {
    const map: Record<string, string> = {};
    categories.forEach((category) => {
      map[slugify(category.title)] = category._id;
    });
    return map;
  }, [categories]);

  const instructorNameMap = useMemo(() => {
    const map: Record<string, string> = {};
    if (hasInstructorData) {
      instructors.forEach((instructor) => {
        const name = instructor.username || instructor.expertise || "استاد";
        map[instructor._id] = name;
      });
    }
    return map;
  }, [instructors, hasInstructorData]);

  const instructorIdMap = useMemo(() => {
    const map: Record<string, string> = {};
    if (hasInstructorData) {
      instructors.forEach((instructor) => {
        const name = instructor.username || instructor.expertise || "استاد";
        map[slugify(name)] = instructor._id;
      });
    }
    return map;
  }, [instructors, hasInstructorData]);

  // Set mounted to true on client side
  useEffect(() => {
    setMounted(true);
  }, []);

  // Initialize from window.location on client side to handle refresh
  useEffect(() => {
    if (!didInit.current && mounted) {
      const urlParams = new URLSearchParams(window.location.search);
      const pageParam = urlParams.get("page");
      const priceParam = urlParams.get("price");
      const prereqParam = urlParams.get("prereq");
      const sortParam = urlParams.get("sort");

      // Only set values if they exist in URL
      if (priceParam) {
        setSelectedPrice(priceParam);
      }
      if (prereqParam) {
        setSelectedPrerequisite(prereqParam);
      }
      if (sortParam) {
        setSelectedSort(sortParam);
      }
      if (pageParam) {
        const newPage = parseInt(pageParam, 10);
        if (!isNaN(newPage) && newPage >= 1) {
          setCurrentPage(newPage);
        }
      }

      didInit.current = true;
    }
  }, [
    mounted,
    setSelectedPrice,
    setSelectedPrerequisite,
    setSelectedSort,
    setCurrentPage,
  ]);

  // Process URL params for categories and instructors
  useEffect(() => {
    const categoriesReady = categories.length > 0;
    const instructorsReady = !hasInstructorData || instructors.length > 0;
    const mapsReady =
      Object.keys(categoryIdMap).length > 0 &&
      (!hasInstructorData || Object.keys(instructorIdMap).length > 0);

    if (
      categoriesReady &&
      instructorsReady &&
      mapsReady &&
      !urlParamsProcessed &&
      didInit.current
    ) {
      const categoryParam = searchParams.get("category");
      const instructorParam = searchParams.get("instructor");

      if (categoryParam && !isCategoryRoute) {
        const categoryNames = categoryParam.split(",");
        const categoryIds = categoryNames
          .map((name) => categoryIdMap[name])
          .filter((id) => id);

        if (categoryIds.length > 0) {
          setSelectedCategories(categoryIds);
        }
      }

      if (instructorParam && hasInstructorData) {
        const instructorNames = instructorParam.split(",");
        const instructorIds = instructorNames
          .map((name) => instructorIdMap[name])
          .filter((id) => id);

        if (instructorIds.length > 0) {
          setSelectedInstructors(instructorIds);
        }
      }

      setUrlParamsProcessed(true);
    }
  }, [
    categories,
    instructors,
    categoryIdMap,
    instructorIdMap,
    searchParams,
    hasInstructorData,
    urlParamsProcessed,
    setSelectedCategories,
    setSelectedInstructors,
    isCategoryRoute,
  ]);

  // Handle searchParams changes after initial processing
  useEffect(() => {
    if (didInit.current && searchParams.toString()) {
      const categoryParam = searchParams.get("category");
      const instructorParam = searchParams.get("instructor");
      const priceParam = searchParams.get("price");
      const prereqParam = searchParams.get("prereq");
      const sortParam = searchParams.get("sort");
      const pageParam = searchParams.get("page");

      if (
        Object.keys(categoryIdMap).length > 0 &&
        categoryParam &&
        !isCategoryRoute
      ) {
        const categoryNames = categoryParam.split(",");
        const categoryIds = categoryNames.map(
          (name) => categoryIdMap[name] || name,
        );
        setSelectedCategories(categoryIds.filter((id) => id));
      }

      if (Object.keys(instructorIdMap).length > 0 && instructorParam) {
        const instructorNames = instructorParam.split(",");
        const instructorIds = instructorNames.map(
          (name) => instructorIdMap[name] || name,
        );
        setSelectedInstructors(instructorIds.filter((id) => id));
      }

      if (priceParam) {
        setSelectedPrice(priceParam);
      }

      if (prereqParam) {
        setSelectedPrerequisite(prereqParam);
      }

      if (sortParam) {
        setSelectedSort(sortParam);
      }

      if (pageParam) {
        const newPage = parseInt(pageParam, 10);
        if (!isNaN(newPage) && newPage >= 1) {
          setCurrentPage(newPage);
        }
      }
    }
  }, [searchParams, categoryIdMap, instructorIdMap, isCategoryRoute]);

  // Update URL when filters change
  useEffect(() => {
    if (!urlParamsProcessed || !didInit.current) return;

    const params = new URLSearchParams();

    if (isCategoryRoute) {
      // For category routes, we don't need to add category to URL params
      // as it's already in the path
    } else if (selectedCategories.length > 0) {
      const categorySlugs = selectedCategories.map((id) => {
        const category = categories.find((cat) => cat._id === id);
        return category ? slugify(category.title) : id;
      });
      params.set("category", categorySlugs.join(","));
    }

    if (selectedInstructors.length > 0) {
      const instructorSlugs = selectedInstructors.map((id) => {
        const instructor = instructors.find((inst) => inst._id === id);
        const name = instructor?.username || instructor?.expertise || "استاد";
        return slugify(name);
      });
      params.set("instructor", instructorSlugs.join(","));
    }

    if (selectedPrice) {
      params.set("price", selectedPrice);
    }

    if (selectedPrerequisite) {
      params.set("prereq", selectedPrerequisite);
    }

    if (selectedSort !== "newest") {
      params.set("sort", selectedSort);
    }

    // Always include page parameter
    params.set("page", currentPage.toString());

    const newUrl = `${window.location.pathname}${params.toString() ? `?${params.toString()}` : ""}`;

    // Only update URL if it's different from current URL
    const currentUrl = `${window.location.pathname}${window.location.search}`;
    if (newUrl !== currentUrl) {
      window.history.pushState({}, "", newUrl);
    }
  }, [
    selectedCategories,
    selectedInstructors,
    selectedPrice,
    selectedPrerequisite,
    selectedSort,
    currentPage,
    categories,
    instructors,
    urlParamsProcessed,
    isCategoryRoute,
  ]);

  return {
    mounted,
    urlParamsProcessed,
    categoryNameMap,
    categoryIdMap,
    instructorNameMap,
    instructorIdMap,
  };
};
