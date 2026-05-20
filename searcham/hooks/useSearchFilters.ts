import { useMemo } from "react";
import { ReadonlyURLSearchParams } from "next/navigation";

export const useSearchFilters = (
  searchParams: ReadonlyURLSearchParams,
  categoryIdMap: Record<string, string>,
  instructorIdMap: Record<string, string>,
  tab: string,
) => {
  const priceParam = searchParams.get("price");
  const prerequisiteParam = searchParams.get("prerequisite");
  const sortParam = searchParams.get("sort");

  const eventTypeParam = searchParams.get("eventType");
  const timeRangeParam = searchParams.get("timeRange");
  const giftParam = searchParams.get("gift");

  const selectedPrice = priceParam || null;
  const selectedPrerequisite = prerequisiteParam || null;
  const selectedSort =
    sortParam ||
    (tab === "instructor"
      ? "popular"
      : tab === "event"
        ? "upcoming"
        : "newest");

  const selectedEventType = eventTypeParam || null;
  const selectedTimeRange = timeRangeParam || null;
  const selectedGift = giftParam || null;

  const selectedCategories = useMemo(() => {
    const categorySlugParam = searchParams.get("category");
    if (!categorySlugParam || Object.keys(categoryIdMap).length === 0)
      return [];

    const categorySlugs = categorySlugParam.split(",");
    return categorySlugs.map((slug) => categoryIdMap[slug]).filter((id) => id);
  }, [searchParams, categoryIdMap]);

  const selectedInstructors = useMemo(() => {
    const instructorSlugParam = searchParams.get("instructor");
    if (!instructorSlugParam || Object.keys(instructorIdMap).length === 0)
      return [];

    const instructorSlugs = instructorSlugParam.split(",");
    return instructorSlugs
      .map((slug) => instructorIdMap[slug])
      .filter((id) => id);
  }, [searchParams, instructorIdMap]);

  const selectedLocations = useMemo(() => {
    const locationSlugParam = searchParams.get("location");
    if (!locationSlugParam) return [];

    return locationSlugParam.split(",").filter((location) => location.trim());
  }, [searchParams]);

  const activeFiltersCount = useMemo(() => {
    if (tab === "course") {
      return (
        selectedCategories.length +
        selectedInstructors.length +
        (selectedPrice ? 1 : 0) +
        (selectedPrerequisite ? 1 : 0)
      );
    } else if (tab === "event") {
      return (
        selectedCategories.length +
        selectedLocations.length +
        (selectedEventType ? 1 : 0) +
        (selectedTimeRange ? 1 : 0) +
        (selectedGift ? 1 : 0)
      );
    }
    return 0;
  }, [
    tab,
    selectedCategories,
    selectedInstructors,
    selectedPrice,
    selectedPrerequisite,
    selectedEventType,
    selectedTimeRange,
    selectedGift,
    selectedLocations,
  ]);

  return {
    selectedPrice,
    selectedPrerequisite,
    selectedSort,
    selectedCategories,
    selectedInstructors,
    selectedEventType,
    selectedTimeRange,
    selectedGift,
    selectedLocations,
    activeFiltersCount,
  };
};
