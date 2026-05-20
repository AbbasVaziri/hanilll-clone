import React from "react";
import Sort from "@/components/icons/Sort";
import CourseFilters from "@/components/reusableComponents/Filters/CourseFilters";
import Pagination from "@/components/reusableComponents/Pagination";
import CourseGrid from "./CourseGrid";
import { Course } from "@/types/course";

interface FilterSection {
  key: "category" | "price" | "prerequisite" | "instructor";
  title: string;
  options: { id: string; label: string; displayLabel?: string }[];
  selectedOptions: string[];
  onOptionSelect: (id: string) => void;
  isLoading?: boolean;
  singleSelect: boolean;
  hasSearch: boolean;
}

interface DesktopViewProps {
  // Data
  courses: Course[];
  loading: boolean;
  error: string | null;
  totalItems: number;
  totalPages: number;
  currentPage: number;
  urlParamsProcessed: boolean;
  selectedSort: string;

  // Handlers
  handlePageChange: (page: number) => void;
  handleSortSelect: (id: string) => void;
  clearAllFilters: () => void;

  // Filter sections
  filterSections: FilterSection[];
  sortOptions: { id: string; label: string }[];
}

const DesktopView: React.FC<DesktopViewProps> = ({
  courses,
  loading,
  error,
  totalItems,
  totalPages,
  currentPage,
  urlParamsProcessed,
  selectedSort,
  handlePageChange,
  handleSortSelect,
  clearAllFilters,
  filterSections,
  sortOptions,
}) => {
  const ITEMS_PER_PAGE = 9;

  return (
    <div className="hidden lg:flex relative pl-6">
      <div className="w-[324px] mr-[72px] top-6 self-start overflow-y-auto hide-scrollbar pt-6">
        <CourseFilters
          title="فیلترها"
          sections={filterSections}
          onClose={() => {}}
          onResetAll={clearAllFilters}
          isDesktop={true}
        />
      </div>

      <div className="flex-1 lg:pl-6">
        <div className="hidden lg:block p-6 pb-0 md:pt-6">
          <div className="inline-flex items-center gap-2 border p-2 rounded-lg">
            <Sort />
            <span className="font-medium text-sm ">مرتب‌سازی بر اساس:</span>
            <div className="flex gap-2">
              {sortOptions.map((option) => (
                <button
                  key={option.id}
                  className={`px-3 py-1 text-sm rounded-full cursor-pointer ${
                    selectedSort === option.id
                      ? " text-Primary-6 "
                      : " text-gray-700 hover:text-Primary-6 "
                  }`}
                  onClick={() => handleSortSelect(option.id)}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6 p-4 lg:p-6">
          <CourseGrid
            data={courses}
            type="course"
            loading={loading}
            error={error}
            urlParamsProcessed={urlParamsProcessed}
          />
        </div>

        {courses.length > 0 && totalItems > ITEMS_PER_PAGE && (
          <div className="py-12 px-4">
            <Pagination
              totalItems={totalItems}
              totalPages={totalPages}
              currentPage={currentPage}
              onPageChange={handlePageChange}
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default DesktopView;
