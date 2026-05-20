"use client";

import React, { useMemo } from "react";
import CourseFilters from "@/components/reusableComponents/Filters/CourseFilters";
import { FilterSection } from "@/types/event";
import { createFilterSections } from "../Desktop/filterConfig";
import { useEventFilters } from "../Desktop/useEventFilters";

interface EventMobileFilterProps {
  isOpen: boolean;
  onClose: () => void;
  hideCategoryFilter?: boolean;
}

const EventMobileFilter: React.FC<EventMobileFilterProps> = ({
  isOpen,
  onClose,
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
  if (!isOpen) return null;
  if (error) {
    return <div className="text-red-500">خطا: {error}</div>;
  }

  return (
    <CourseFilters
      title="فیلترها"
      sections={visibleSections}
      onClose={onClose}
      onResetAll={handleResetAll}
      isDesktop={false}
    />
  );
};

export default EventMobileFilter;
