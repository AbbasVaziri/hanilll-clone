import React, { useEffect, useState } from "react";
import InstructorsList from "@/components/AllInstructor/InstructorList";
import LoadingComponents from "@/components/Utils/Loading";
import ApiClient from "@/service/ApiService";
import { InstructorClass } from "@/types/Instructor";

const apiClient = new ApiClient();

interface Props {
  searchResults: InstructorClass[] | null;
  selectedCategories: string[];
  sort: string;
  currentPage: number;
  onPageChange: (page: number) => void;
}

export default function InstructorsContent({
  searchResults,
  selectedCategories,
  sort,
  currentPage,
  onPageChange,
}: Props) {
  const [instructors, setInstructors] = useState<InstructorClass[]>([]);
  const [filteredInstructors, setFilteredInstructors] = useState<
    InstructorClass[] | null
  >(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isFilterLoading, setIsFilterLoading] = useState(false);
  const [totalPages, setTotalPages] = useState(1);
  const [totalItems, setTotalItems] = useState(0);

  // Fetch all instructors
  useEffect(() => {
    if (selectedCategories.length > 0) return;

    async function fetchInstructors() {
      setIsLoading(true);
      try {
        const res = await apiClient.get<any>(
          `instructors?page=${currentPage}&limit=9`,
        );
        const instructorsArr = Array.isArray(res?.data?.data?.instructors)
          ? res.data.data.instructors
          : [];

        const simplified: InstructorClass[] = instructorsArr.map(
          (coach: any) => ({
            _id: coach._id,
            displayName: coach.displayName,
            username: coach.username,
            imageUrl: coach.imageUrl,
            expertise: coach.expertise,
            numberOfCourses: coach.numberOfCourses ?? 0,
            avgRate: coach.avgRate ?? 0,
            rateCount: coach.rateCount ?? 0,
            eventsCount: coach.eventsCount ?? 0,
            numberOfEvents: coach.eventsCount ?? coach.numberOfEvents ?? 0,
            totalLearners: coach.totalLearners ?? 0,
          }),
        );

        setInstructors(simplified);

        const total = res?.data?.total || 0;
        setTotalItems(total);
        setTotalPages(Math.ceil(total / 9));
      } catch (e) {
        console.error("Failed to fetch instructors:", e);
        setInstructors([]);
        setTotalItems(0);
        setTotalPages(1);
      } finally {
        setIsLoading(false);
      }
    }

    fetchInstructors();
  }, [currentPage, selectedCategories]);

  const fetchFilteredInstructors = React.useCallback(
    async (categoryIDs: string[], sortType: string, pageNumber: number) => {
      setFilteredInstructors(null);
      setIsFilterLoading(true);

      if (categoryIDs.length === 0) {
        setFilteredInstructors([]);
        setIsFilterLoading(false);
        return;
      }

      const ids = categoryIDs.join(",");
      let sortParam = "-avgRate";
      if (sortType === "newest") sortParam = "-createdAt";
      if (sortType === "oldest") sortParam = "createdAt";

      const url = `instructors/filter-by-category?categoryIDs=${ids}&sort=${sortParam}&limit=9&page=${pageNumber}&fields=username,expertise,avgRate,numberOfCourses,totalLearners,eventsCount,imageUrl`;

      try {
        const res = await apiClient.get<any>(url);
        const normalized = (res?.data?.data?.instructors || []).map(
          (coach: any) => ({
            _id: coach._id,
            displayName: coach.displayName,
            username: coach.username,
            imageUrl: coach.imageUrl,
            expertise: coach.expertise,
            numberOfCourses: coach.numberOfCourses ?? 0,
            avgRate: coach.avgRate ?? 0,
            rateCount: coach.rateCount ?? 0,
            eventsCount: coach.eventsCount ?? 0,
            numberOfEvents: coach.eventsCount ?? coach.numberOfEvents ?? 0,
            totalLearners: coach.totalLearners ?? 0,
          }),
        );

        setFilteredInstructors(normalized);

        const total = res?.data?.total || 0;
        setTotalItems(total);
        setTotalPages(Math.ceil(total / 9));
      } catch {
        setFilteredInstructors([]);
        setTotalItems(0);
        setTotalPages(1);
      } finally {
        setIsFilterLoading(false);
      }
    },
    [],
  );

  const prevCategoriesRef = React.useRef<string[]>([]);
  const prevSortRef = React.useRef<string>("");

  useEffect(() => {
    const categoriesChanged =
      JSON.stringify(prevCategoriesRef.current) !==
      JSON.stringify(selectedCategories);
    const sortChanged =
      prevSortRef.current !== sort && prevSortRef.current !== "";

    if (selectedCategories.length > 0) {
      if (categoriesChanged || sortChanged) {
        onPageChange(1);
        fetchFilteredInstructors(selectedCategories, sort, 1);
      }
    } else {
      setFilteredInstructors([]);
      if (categoriesChanged) {
        onPageChange(1);
      }
    }

    prevCategoriesRef.current = selectedCategories;
    prevSortRef.current = sort;
  }, [selectedCategories, sort]);

  useEffect(() => {
    if (selectedCategories.length > 0 && currentPage > 1) {
      fetchFilteredInstructors(selectedCategories, sort, currentPage);
    }
  }, [currentPage]);

  const filterSearchResultsByCategory = (
    results: InstructorClass[],
    selectedCats: string[],
  ) => {
    if (selectedCats.length === 0) return results;
    return results.filter((inst) => selectedCats.includes(inst.category || ""));
  };

  const sortInstructors = (list: InstructorClass[]) => {
    let sorted = [...list];
    if (sort === "popular") {
      sorted.sort((a, b) => (b.avgRate || 0) - (a.avgRate || 0));
    } else if (sort === "newest") {
      sorted.sort((a, b) => b._id.localeCompare(a._id));
    } else if (sort === "oldest") {
      sorted.sort((a, b) => a._id.localeCompare(b._id));
    }
    return sorted;
  };
  const renderNoResultsMessage = () => (
    <div className="text-center py-6 text-gray-600">مربی یافت نشد</div>
  );

  if (searchResults !== null) {
    const filtered = filterSearchResultsByCategory(
      searchResults,
      selectedCategories,
    );
    return filtered.length > 0 ? (
      <InstructorsList
        instructors={sortInstructors(filtered)}
        totalItems={filtered.length}
        currentPage={currentPage}
        onPageChange={onPageChange}
      />
    ) : (
      renderNoResultsMessage()
    );
  }

  if (isLoading || isFilterLoading) {
    return <LoadingComponents />;
  }

  if (selectedCategories.length > 0) {
    if (filteredInstructors && filteredInstructors.length > 0) {
      return (
        <InstructorsList
          instructors={sortInstructors(filteredInstructors)}
          totalItems={totalItems}
          currentPage={currentPage}
          onPageChange={onPageChange}
        />
      );
    }

    if (filteredInstructors !== null && filteredInstructors.length === 0) {
      return renderNoResultsMessage();
    }

    return null;
  }

  if (instructors.length > 0) {
    return (
      <InstructorsList
        instructors={sortInstructors(instructors)}
        totalItems={totalItems}
        currentPage={currentPage}
        onPageChange={onPageChange}
      />
    );
  }

  return null;
}
