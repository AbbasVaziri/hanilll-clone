"use client";
import React, { useMemo } from "react";
import CourseFilters from "@/components/reusableComponents/Filters/CourseFilters";
import { useEventFilters } from "../useEventFilters";
import { createFilterSections } from "../filterConfig";
import { FilterSection } from "@/types/event";

type TabConfig = { id: string; label: string };

interface EventDesktopFilterProps {
  showTabs?: boolean;
  tabs?: TabConfig[];
  activeTab?: string;
  onTabChange?: (tabId: string) => void;
  hideCategoryFilter?: boolean;
}

const EventDesktopFilter: React.FC<EventDesktopFilterProps> = ({
  showTabs = false,
  tabs = [],
  activeTab,
  onTabChange,
  hideCategoryFilter = false,
}) => {
  const {
    selectedFilters,
    categories,
    cities,
    loadingCategories,
    error,
    handleSelect,
    loadingCities,
    handleResetAll,
  } = useEventFilters();

  const filterSections: FilterSection[] = useMemo(() => {
    return createFilterSections({
      selectedFilters,
      categories,
      cities,
      handleSelect,
      loadingCategories,
      loadingCities,
    });
  }, [
    selectedFilters,
    categories,
    cities,
    handleSelect,
    loadingCategories,
    loadingCities,
  ]);

  const visibleSections: FilterSection[] = useMemo(
    () =>
      hideCategoryFilter
        ? filterSections.filter((section) => section.key !== "categoryID")
        : filterSections,
    [hideCategoryFilter, filterSections],
  );

  if (error) {
    return <div className="text-red-500">خطا: {error}</div>;
  }

  return (
    <CourseFilters
      title="فیلترها"
      sections={visibleSections}
      onClose={() => {}}
      onResetAll={handleResetAll}
      isDesktop={true}
      showTabs={showTabs}
      tabs={tabs}
      activeTab={activeTab}
      onTabChange={onTabChange}
    />
  );
};

export default EventDesktopFilter;
