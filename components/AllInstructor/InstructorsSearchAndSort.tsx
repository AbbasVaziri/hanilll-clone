import React, { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import InstructorSort from "@/components/AllInstructor/InstructorSort";
import Search from "@/components/AllInstructor/Search";
import ApiClient from "@/service/ApiService";
import { InstructorClass } from "@/types/Instructor";

const apiClient = new ApiClient();

interface Props {
  onSortChange: (sortId: string) => void;
  onSearchResults: (results: InstructorClass[] | null) => void;
  onClearCategories: () => void;
  onPageReset: () => void;
}

export default function InstructorsSearchAndSort({
  onSortChange,
  onSearchResults,
  onClearCategories,
  onPageReset,
}: Props) {
  const searchParams = useSearchParams();
  const searchQuery = searchParams.get("search");
  const [isSearchLoading, setIsSearchLoading] = useState(false);

  // Handle search from URL params
  useEffect(() => {
    if (searchQuery && searchQuery.trim().length > 1) {
      const fetchSearchResults = async () => {
        setIsSearchLoading(true);
        try {
          const res = await apiClient.get<any>(
            `instructors?q.displayName=${searchQuery.replace(/-/g, " ")}`,
          );
          const instructors = res?.data?.data?.instructors || [];

          const normalized: InstructorClass[] = instructors.map(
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
              totalLearners: coach.totalLearners ?? 0,
            }),
          );
          onSearchResults(normalized);
          onClearCategories();
          onPageReset();
        } catch (err) {
          console.error("Failed to fetch search results:", err);
          onSearchResults([]);
        } finally {
          setIsSearchLoading(false);
        }
      };

      fetchSearchResults();
    } else {
      onSearchResults(null);
    }
  }, [searchQuery]);

  const handleSearchResults = (results: InstructorClass[]) => {
    onSearchResults(results);
    onClearCategories();
    onPageReset();
  };

  return (
    <div className="flex md:flex-col-reverse xl:flex-row gap-4 items-center justify-between">
      <InstructorSort onChange={onSortChange} />
      <Search onResults={handleSearchResults} />
    </div>
  );
}
