import { useState, useEffect, useMemo, useRef } from "react";

interface Category {
  _id: string;
  title: string;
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

const unslugify = (slug: string) => {
  return slug.split("-").join(" ");
};

const findCategoryBySlug = (categories: Category[], slug: string) => {
  if (!slug || !categories.length) return null;

  const decodedSlug = decodeURIComponent(slug);

  let category = categories.find((c) => slugify(c.title) === decodedSlug);
  if (category) return category;

  const unslugifiedTitle = unslugify(decodedSlug);
  category = categories.find((c) => c.title === unslugifiedTitle);
  if (category) return category;

  const spacedVersion = decodedSlug.replace(/-/g, " ");
  category = categories.find((c) => c.title === spacedVersion);
  if (category) return category;

  const lowerSlug = decodedSlug.toLowerCase();
  category = categories.find((c) => {
    return (
      slugify(c.title).toLowerCase() === lowerSlug ||
      c.title.toLowerCase() === spacedVersion.toLowerCase()
    );
  });

  return category;
};

interface UseCategoryRouteProps {
  categories: Category[];
  setSelectedCategories: (value: string[]) => void;
  clearAllFilters: () => void;
}

export const useCategoryRoute = ({
  categories,
  setSelectedCategories,
  clearAllFilters,
}: UseCategoryRouteProps) => {
  const [mounted, setMounted] = useState(false);
  const [isRouteReady, setIsRouteReady] = useState(false);
  const [currentCategorySlug, setCurrentCategorySlug] = useState<string | null>(
    null,
  );
  const [currentCategoryId, setCurrentCategoryId] = useState<string | null>(
    null,
  );
  const [isCategoryRoute, setIsCategoryRoute] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const didInit = useRef(false);

  // Set mounted to true on client side
  useEffect(() => {
    setMounted(true);
  }, []);

  // Initialize from window.location on client side to handle refresh
  useEffect(() => {
    if (!didInit.current && mounted) {
      const urlPath = window.location.pathname;
      const categoryMatch = urlPath.match(/\/course\/categories\/([^/]+)/);

      if (categoryMatch) {
        setIsCategoryRoute(true);
        const encodedSlug = categoryMatch[1];
        const decodedSlug = decodeURIComponent(encodedSlug);
        setCurrentCategorySlug(decodedSlug);
      } else {
        setIsCategoryRoute(false);
        setCurrentCategorySlug(null);
        setCurrentCategoryId(null);
        // Reset all filters when not in category route
        clearAllFilters();
      }

      setIsRouteReady(true);
      didInit.current = true;
    }
  }, [mounted, clearAllFilters]);

  // Find category by slug when categories are loaded
  useEffect(() => {
    if (currentCategorySlug && categories.length > 0) {
      const category = findCategoryBySlug(categories, currentCategorySlug);

      if (category) {
        setCurrentCategoryId(category._id);
        setError(null);
        // Only set the category if we're in category route
        if (isCategoryRoute) {
          setSelectedCategories([category._id]);
        }
      } else {
        setError("دسته‌بندی مورد نظر یافت نشد");
        setCurrentCategoryId(null);
      }
    }
  }, [currentCategorySlug, categories, isCategoryRoute, setSelectedCategories]);

  const getCurrentCategoryTitle = useMemo(() => {
    if (currentCategoryId && categories.length > 0) {
      const category = categories.find((c) => c._id === currentCategoryId);
      return (
        category?.title ||
        (currentCategorySlug ? unslugify(currentCategorySlug) : "")
      );
    }
    if (currentCategorySlug) {
      return unslugify(currentCategorySlug);
    }
    return null;
  }, [currentCategoryId, categories, currentCategorySlug]);

  const breadcrumbRoutes = useMemo(() => {
    const routes = [
      {
        title: "خانه",
        link: "/",
      },
      {
        title: "دوره‌های آموزشی",
        link: "/course",
      },
    ];

    if (isCategoryRoute && getCurrentCategoryTitle) {
      routes.push({ title: getCurrentCategoryTitle, link: "#" });
    }

    return routes;
  }, [isCategoryRoute, getCurrentCategoryTitle]);

  return {
    mounted,
    isRouteReady,
    isCategoryRoute,
    currentCategorySlug,
    currentCategoryId,
    error,
    getCurrentCategoryTitle,
    breadcrumbRoutes,
  };
};
