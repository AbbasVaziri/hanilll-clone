import { useState, useCallback, useMemo } from "react";

export interface FilterState {
  selectedCategories: string[];
  selectedInstructors: string[];
  selectedPrice: string | null;
  selectedPrerequisite: string | null;
  selectedSort: string;
}

export const useCourseFilters = () => {
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedInstructors, setSelectedInstructors] = useState<string[]>([]);
  const [selectedPrice, setSelectedPrice] = useState<string | null>(null);
  const [selectedPrerequisite, setSelectedPrerequisite] = useState<
    string | null
  >(null);
  const [selectedSort, setSelectedSort] = useState("newest");

  const handleCategorySelect = useCallback((categoryId: string) => {
    setSelectedCategories((prev) => {
      const newArr = prev.includes(categoryId)
        ? prev.filter((id) => id !== categoryId)
        : [...prev, categoryId];
      return prev.join(",") !== newArr.join(",") ? newArr : prev;
    });
  }, []);

  const handleInstructorSelect = useCallback((instructorId: string) => {
    setSelectedInstructors((prev) => {
      const newArr = prev.includes(instructorId)
        ? prev.filter((id) => id !== instructorId)
        : [...prev, instructorId];
      return prev.join(",") !== newArr.join(",") ? newArr : prev;
    });
  }, []);

  const handlePriceSelect = useCallback((priceId: string) => {
    setSelectedPrice((prev) => (prev === priceId ? null : priceId));
  }, []);

  const handlePrerequisiteSelect = useCallback((prerequisiteId: string) => {
    setSelectedPrerequisite((prev) =>
      prev === prerequisiteId ? null : prerequisiteId,
    );
  }, []);

  const handleSortSelect = useCallback((sortId: string) => {
    setSelectedSort((prev) => (prev === sortId ? prev : sortId));
  }, []);

  const clearAllFilters = useCallback(() => {
    setSelectedCategories([]);
    setSelectedInstructors([]);
    setSelectedPrice(null);
    setSelectedPrerequisite(null);
    setSelectedSort("newest");
  }, []);

  const activeFiltersCount = useMemo(() => {
    return (
      selectedCategories.length +
      selectedInstructors.length +
      (selectedPrice ? 1 : 0) +
      (selectedPrerequisite ? 1 : 0)
    );
  }, [
    selectedCategories,
    selectedInstructors,
    selectedPrice,
    selectedPrerequisite,
  ]);

  return {
    selectedCategories,
    selectedInstructors,
    selectedPrice,
    selectedPrerequisite,
    selectedSort,
    setSelectedCategories,
    setSelectedInstructors,
    setSelectedPrice,
    setSelectedPrerequisite,
    setSelectedSort,
    handleCategorySelect,
    handleInstructorSelect,
    handlePriceSelect,
    handlePrerequisiteSelect,
    handleSortSelect,
    clearAllFilters,
    activeFiltersCount,
  };
};
