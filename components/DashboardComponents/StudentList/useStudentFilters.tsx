"use client";
import { FilterState, SORT_OPTIONS, SortOption } from "@/types/StudentList";
import { useCallback, useState } from "react";

const useStudentFilters = (courseId?: string) => {
  const [filters, setFilters] = useState<FilterState>({
    cities: [],
    maritalStatus: null,
    discountCode: "",
  });
  const [selectedCourse, setSelectedCourse] = useState<string>(courseId || "");
  const [sortOption, setSortOption] = useState<SortOption>(SORT_OPTIONS.NEWEST);

  const updateFilter = useCallback((key: keyof FilterState, value: any) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  }, []);

  const resetFilters = useCallback(() => {
    setFilters({
      cities: [],
      maritalStatus: null,
      discountCode: "",
    });
    setSelectedCourse(courseId || "");
  }, [courseId]);

  return {
    filters,
    selectedCourse,
    sortOption,
    setSelectedCourse,
    setSortOption,
    updateFilter,
    resetFilters,
  };
};

export default useStudentFilters;
