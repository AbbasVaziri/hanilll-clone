import React from "react";
import Filters from "@/components/icons/Filters";
import Sort from "@/components/icons/Sort";
import FiltersFill from "@/components/icons/FiltersFill";
import ClosePrimary from "@/components/icons/ClosePrimary";
import CourseFilters from "@/components/reusableComponents/Filters/CourseFilters";
import SortComponent from "@/components/reusableComponents/Sort/Sort";
import Pagination from "@/components/reusableComponents/Pagination";
import CourseGrid from "./CourseGrid";
import { Course } from "@/types/course";

interface Category {
  _id: string;
  title: string;
}

interface Instructor {
  displayName: string;
  _id: string;
  userID: string;
  imageUrl: string;
  username: string;
  expertise: string;
  tagsID: string[];
  bio: string;
  video: string;
}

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

interface MobileViewProps {
  // Filter states
  showSortPanel: boolean;
  showFilters: boolean;
  activeFiltersCount: number;
  selectedCategories: string[];
  selectedInstructors: string[];
  selectedPrice: string | null;
  selectedPrerequisite: string | null;
  selectedSort: string;

  // Data
  categories: Category[];
  instructors: Instructor[];
  hasInstructorData: boolean;
  courses: Course[];
  loading: boolean;
  error: string | null;
  totalItems: number;
  totalPages: number;
  currentPage: number;
  urlParamsProcessed: boolean;

  // Handlers
  toggleSortPanel: () => void;
  toggleFilters: () => void;
  setShowSortPanel: (value: boolean) => void;
  setShowFilters: (value: boolean) => void;
  handleCategorySelect: (id: string) => void;
  handleInstructorSelect: (id: string) => void;
  setSelectedPrice: (value: string | null) => void;
  setSelectedPrerequisite: (value: string | null) => void;
  handleSortSelect: (id: string) => void;
  clearAllFilters: () => void;
  handlePageChange: (page: number) => void;

  // Filter sections
  filterSections: FilterSection[];
  sortOptions: { id: string; label: string }[];
}

const MobileView: React.FC<MobileViewProps> = ({
  showSortPanel,
  showFilters,
  activeFiltersCount,
  selectedCategories,
  selectedInstructors,
  selectedPrice,
  selectedPrerequisite,
  selectedSort,
  categories,
  instructors,
  hasInstructorData,
  courses,
  loading,
  error,
  totalItems,
  totalPages,
  currentPage,
  urlParamsProcessed,
  toggleSortPanel,
  toggleFilters,
  setShowSortPanel,
  setShowFilters,
  handleCategorySelect,
  handleInstructorSelect,
  setSelectedPrice,
  setSelectedPrerequisite,
  handleSortSelect,
  clearAllFilters,
  handlePageChange,
  filterSections,
  sortOptions,
}) => {
  const ITEMS_PER_PAGE = 9;

  return (
    <div className="lg:hidden">
      {activeFiltersCount === 0 ? (
        <div className="flex justify-between items-center px-4 py-4 bg-white rounded-t-lg">
          <button
            onClick={toggleSortPanel}
            className="flex items-center gap-1 px-3 py-2 text-sm border border-black rounded-full hover:bg-gray-50 text-base cursor-pointer"
          >
            <Sort />
            <span>مرتب‌سازی</span>
          </button>

          <button
            onClick={toggleFilters}
            className="flex items-center gap-1 px-3 py-2 text-sm border border-black rounded-full hover:bg-gray-50 text-base cursor-pointer"
          >
            {activeFiltersCount > 0 ? <FiltersFill /> : <Filters />}
            <span>فیلترها</span>
          </button>
        </div>
      ) : (
        <div className="overflow-x-auto hide-scrollbar px-4 py-4 bg-white rounded-t-lg">
          <div className="flex items-center gap-2 whitespace-nowrap">
            <button
              onClick={toggleSortPanel}
              className="flex-shrink-0 flex items-center gap-2 px-3 py-2 border border-black rounded-full hover:bg-gray-50 text-xs cursor-pointer"
            >
              <Sort />
              <span className="text-sm font-medium">مرتب سازی</span>
            </button>

            <button
              onClick={toggleFilters}
              className="flex-shrink-0 flex items-center px-3 py-2 border border-Primary-6 bg-teal-50 text-teal-700 rounded-full hover:bg-teal-100 text-xs cursor-pointer"
            >
              {activeFiltersCount > 0 ? <FiltersFill /> : <Filters />}
              <span className="text-sm font-medium">فیلترها</span>
              <span className="text-Primary-6 mr-1">
                {`(${activeFiltersCount})`}
              </span>
            </button>

            {selectedCategories.map((catId) => {
              const category = categories.find((cat) => cat._id === catId);
              if (!category) return null;
              return (
                <button
                  key={`cat-${catId}`}
                  className="flex-shrink-0 flex items-center gap-1 px-3 py-2 bg-white text-Primary-6 border border-Primary-6 rounded-full text-xs cursor-pointer"
                  onClick={() => handleCategorySelect(catId)}
                >
                  <span>{category.title}</span>
                  <ClosePrimary />
                </button>
              );
            })}

            {hasInstructorData &&
              selectedInstructors.map((instId) => {
                const instructor = instructors.find(
                  (inst) => inst._id === instId,
                );
                if (!instructor) return null;
                const label =
                  instructor.username || instructor.expertise || "استاد";
                return (
                  <button
                    key={`inst-${instId}`}
                    className="flex-shrink-0 flex items-center gap-1 px-3 py-2 bg-white text-Primary-6 border border-Primary-6 rounded-full text-sm cursor-pointer
                    "
                    onClick={() => handleInstructorSelect(instId)}
                  >
                    <span>{label}</span>
                    <ClosePrimary />
                  </button>
                );
              })}

            {selectedPrice && (
              <button
                className="flex-shrink-0 flex items-center gap-1 px-3 py-2 bg-white text-Primary-6 border border-Primary-6 rounded-full text-sm cursor-pointer"
                onClick={() => setSelectedPrice(null)}
              >
                <span>
                  {selectedPrice === "free" ? "رایگان" : "غیر رایگان"}
                </span>
                <ClosePrimary />
              </button>
            )}

            {selectedPrerequisite && (
              <button
                className="flex-shrink-0 flex items-center gap-1 px-3 py-2 bg-white text-Primary-6 border border-Primary-6 rounded-full text-sm cursor-pointer"
                onClick={() => setSelectedPrerequisite(null)}
              >
                <span>
                  پیش نیاز: {selectedPrerequisite === "has" ? "دارد" : "ندارد"}
                </span>
                <ClosePrimary />
              </button>
            )}
          </div>
        </div>
      )}

      {showFilters && (
        <div className="fixed inset-0 z-50 bg-white overflow-y-auto">
          <CourseFilters
            title="فیلترها"
            sections={filterSections}
            onClose={() => setShowFilters(false)}
            onResetAll={clearAllFilters}
          />
        </div>
      )}

      {showSortPanel && (
        <SortComponent
          options={sortOptions}
          selectedOption={selectedSort}
          onOptionSelect={handleSortSelect}
          onClose={() => setShowSortPanel(false)}
        />
      )}

      {/* Mobile Course Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4">
        <CourseGrid
          data={courses}
          type="course"
          loading={loading}
          error={error}
          urlParamsProcessed={urlParamsProcessed}
        />
      </div>

      {courses.length > 0 && totalItems > ITEMS_PER_PAGE && (
        <div className="py-8 px-4">
          <Pagination
            totalItems={totalItems}
            totalPages={totalPages}
            currentPage={currentPage}
            onPageChange={handlePageChange}
          />
        </div>
      )}
    </div>
  );
};

export default MobileView;
