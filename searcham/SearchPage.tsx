"use client";

import { useState, useEffect, useCallback, useRef, useMemo } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import CourseCard from "@/components/ListCourse/CardListCourse";
import CoachCard from "@/components/AllInstructor/Instructor";
import CourseGrid from "@/components/Course/CourseGrid";
import Pagination from "@/components/reusableComponents/Pagination";
import CourseFilters from "@/components/reusableComponents/Filters/CourseFilters";
import SortComponent from "@/components/reusableComponents/Sort/Sort";
import Sort from "@/components/icons/Sort";
import FiltersFill from "@/components/icons/FiltersFill";
import Filters from "@/components/icons/Filters";
import { useSelector, useDispatch } from "react-redux";
import { RootState, AppDispatch } from "@/store/store";
import { fetchCategories } from "@/store/categorySlice";
import { useSlugMapping, slugify } from "./hooks/useSlugMapping";
import { useSearchFilters } from "./hooks/useSearchFilters";
import { useSearchData } from "./hooks/useSearchData";
import { useAvailableInstructors } from "./hooks/useAvailableInstructors";
import { useFilterSections } from "./hooks/useFilterSections";
import { useProvinces } from "./hooks/useProvinces";
import EventDesktopFilter from "@/components/Event/FiltersEvent/Desktop/component/EventDesktopFilter";
import EventMobileFilter from "@/components/Event/FiltersEvent/Mobile/EventMobileFilter";
import {
  COURSE_SORT_OPTIONS,
  INSTRUCTOR_SORT_OPTIONS,
  EVENT_SORT_OPTIONS,
  ITEMS_PER_PAGE,
} from "./constants/sortOptions";
import LoadingSpinner from "./components/LoadingSpinner";
import EmptyState from "./components/EmptyState";
import MobileFilterControls from "./components/MobileFilterControls";

interface SearchPageProps {
  showHeader?: boolean;
  showTabs?: boolean;
  headerTitle?: string;
  filterSections?: any[];
}

const SearchPage: React.FC<SearchPageProps> = ({
  showHeader: _showHeader = true,
  showTabs = true,
  headerTitle: _headerTitle,
  filterSections = [],
}) => {
  const searchParams = useSearchParams();
  const router = useRouter();
  const dispatch = useDispatch<AppDispatch>();

  const { categories, loading: categoriesLoading } = useSelector(
    (state: RootState) => state.category,
  );

  const tab = searchParams.get("tab") || "course";
  const searchTerm = searchParams.get("searchparams") || "";
  const currentPage = parseInt(searchParams.get("page") || "1", 10);

  const [showFilters, setShowFilters] = useState(false);
  const [showSortPanel, setShowSortPanel] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [isEventMobileFilterOpen, setIsEventMobileFilterOpen] = useState(false);

  const prevTabRef = useRef(tab);
  const prevSearchTermRef = useRef(searchTerm);

  const { availableInstructors, instructorsLoading } =
    useAvailableInstructors();

  const { provinces, loading: provincesLoading } = useProvinces();

  const { categoryIdMap, instructorIdMap } = useSlugMapping(
    categories,
    availableInstructors,
  );

  const {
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
  } = useSearchFilters(searchParams, categoryIdMap, instructorIdMap, tab);

  const filters = useMemo(
    () => ({
      selectedCategories,
      selectedInstructors,
      selectedPrice,
      selectedPrerequisite,
      selectedEventType,
      selectedTimeRange,
      selectedGift,
      selectedLocations,
      selectedSort,
    }),
    [
      selectedCategories,
      selectedInstructors,
      selectedPrice,
      selectedPrerequisite,
      selectedEventType,
      selectedTimeRange,
      selectedGift,
      selectedLocations,
      selectedSort,
    ],
  );

  const {
    courses,
    instructors,
    events,
    loading,
    error,
    totalItems,
    totalPages,
  } = useSearchData(tab, searchTerm, currentPage, ITEMS_PER_PAGE, filters);

  const { courseFilterSections, eventFilterSections } = useFilterSections(
    categories,
    categoriesLoading,
    selectedCategories,
    availableInstructors,
    instructorsLoading,
    selectedInstructors,
    selectedPrice,
    selectedPrerequisite,
    searchParams,
    router,
    selectedEventType,
    selectedTimeRange,
    selectedGift,
    selectedLocations,
    provinces,
    provincesLoading,
  );

  const SORT_OPTIONS = useMemo(() => {
    if (tab === "instructor") return INSTRUCTOR_SORT_OPTIONS;
    if (tab === "event") return EVENT_SORT_OPTIONS;
    return COURSE_SORT_OPTIONS;
  }, [tab]);

  useEffect(() => {
    setMounted(true);
    dispatch(fetchCategories());
  }, [dispatch]);

  useEffect(() => {
    if (
      mounted &&
      (prevTabRef.current !== tab || prevSearchTermRef.current !== searchTerm)
    ) {
      const params = new URLSearchParams(searchParams.toString());
      params.delete("category");
      params.delete("instructor");
      params.delete("price");
      params.delete("prerequisite");
      params.delete("eventType");
      params.delete("timeRange");
      params.delete("gift");
      params.delete("location");
      params.delete("sort");
      params.set("page", "1");
      router.push(`/search?${params.toString()}`);
    }

    prevTabRef.current = tab;
    prevSearchTermRef.current = searchTerm;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tab, searchTerm]);

  const handleTabChange = (newTab: string) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("tab", newTab);
    router.push(`/search?${params.toString()}`);
  };

  const handlePageChange = (page: number) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("page", page.toString());
    router.push(`/search?${params.toString()}`);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSortSelect = (sortId: string) => {
    setShowSortPanel(false);
    const params = new URLSearchParams(searchParams.toString());
    params.set("sort", sortId);
    params.set("page", "1");
    router.push(`/search?${params.toString()}`);
  };

  const clearAllFilters = () => {
    const params = new URLSearchParams(searchParams.toString());
    params.delete("category");
    params.delete("instructor");
    params.delete("price");
    params.delete("prerequisite");
    params.delete("eventType");
    params.delete("timeRange");
    params.delete("gift");
    params.delete("location");
    params.set("page", "1");
    router.push(`/search?${params.toString()}`);
  };

  const toggleSortPanel = () => {
    setShowSortPanel(!showSortPanel);
  };

  const handleRemoveCategory = (catId: string) => {
    const params = new URLSearchParams(searchParams.toString());
    const newCategories = selectedCategories.filter((id) => id !== catId);

    if (newCategories.length > 0) {
      const categorySlugs = newCategories.map((id) => {
        const cat = categories.find((c) => c._id === id);
        return cat ? slugify(cat.title) : id;
      });
      params.set("category", categorySlugs.join(","));
    } else {
      params.delete("category");
    }
    params.set("page", "1");
    router.push(`/search?${params.toString()}`);
  };

  const handleRemoveInstructor = (instId: string) => {
    const params = new URLSearchParams(searchParams.toString());
    const newInstructors = selectedInstructors.filter((id) => id !== instId);

    if (newInstructors.length > 0) {
      const instructorSlugs = newInstructors.map((id) => {
        const inst = availableInstructors.find((i) => i._id === id);
        const name = inst?.displayName || inst?.expertise || "استاد";
        return slugify(name);
      });
      params.set("instructor", instructorSlugs.join(","));
    } else {
      params.delete("instructor");
    }
    params.set("page", "1");
    router.push(`/search?${params.toString()}`);
  };

  const handleRemovePrice = () => {
    const params = new URLSearchParams(searchParams.toString());
    params.delete("price");
    params.set("page", "1");
    router.push(`/search?${params.toString()}`);
  };

  const handleRemovePrerequisite = () => {
    const params = new URLSearchParams(searchParams.toString());
    params.delete("prerequisite");
    params.set("page", "1");
    router.push(`/search?${params.toString()}`);
  };

  const renderCourseResults = useCallback(() => {
    if (loading) return <LoadingSpinner />;
    if (error)
      return <div className="text-center text-red-500 my-12">{error}</div>;
    if (courses.length === 0)
      return (
        <EmptyState message={`هیچ دوره‌ای برای "${searchTerm}" یافت نشد`} />
      );

    return courses.map((course) => (
      <CourseCard key={course._id} course={course} />
    ));
  }, [loading, error, courses, searchTerm]);

  const renderInstructorResults = useCallback(() => {
    if (loading) return <LoadingSpinner />;
    if (error)
      return <div className="text-center text-red-500 my-12">{error}</div>;
    if (instructors.length === 0)
      return (
        <EmptyState message={`هیچ مربی‌ای برای "${searchTerm}" یافت نشد`} />
      );

    return instructors.map((instructor) => (
      <CoachCard
        key={instructor._id}
        _id={instructor._id}
        imageUrl={instructor.imageUrl}
        displayName={instructor.displayName}
        username={instructor.username}
        expertise={instructor.expertise}
        numberOfCourses={instructor.numberOfCourses}
        totalLearners={instructor.totalLearners}
        numberOfEvents={instructor.numberOfEvents}
      />
    ));
  }, [loading, error, instructors, searchTerm]);

  const renderEventResults = useCallback(() => {
    if (loading) return <LoadingSpinner />;
    if (error)
      return <div className="text-center text-red-500 my-12">{error}</div>;
    if (events.length === 0)
      return (
        <EmptyState message={`هیچ رویدادی برای "${searchTerm}" یافت نشد`} />
      );

    return (
      <CourseGrid
        data={events}
        type="event"
        loading={false}
        error={null}
        urlParamsProcessed={true}
      />
    );
  }, [loading, error, events, searchTerm]);

  if (!mounted) {
    return (
      <div className="bg-bg-background">
        <LoadingSpinner />
      </div>
    );
  }

  return (
    <div className="bg-bg-background">
      <div className="bg-white pt-6 w-full lg:pt-11">
        <div className="max-w-[1440px] mx-auto px-4 lg:px-20 ">
          <h1 className="text-lg lg:text-[22px] font-medium text-gray-800 lg:pb-3">
            نتایج جستجو برای &quot;{searchTerm}&quot;
          </h1>
        </div>
      </div>
      {showTabs && (
        <div className="px-4 py-5 lg:hidden">
          <div className="flex rounded-lg overflow-hidden bg-background gap-1">
            <button
              onClick={() => handleTabChange("course")}
              className={`flex-1 text-sm font-medium transition-colors rounded-lg ${
                tab === "course"
                  ? "bg-white text-Primary-6 border-2 border-Primary-6 p-[5px]"
                  : "bg-background text-Color-Content-Disable border-2 border-transparent px-4 py-3"
              }`}
            >
              دوره
            </button>
            <button
              onClick={() => handleTabChange("event")}
              className={`flex-1 text-sm font-medium transition-colors rounded-lg ${
                tab === "event"
                  ? "bg-white text-Primary-6 border-2 border-Primary-6 p-[5px]"
                  : "bg-background text-Color-Content-Disable border-2 border-transparent px-4 py-3"
              }`}
            >
              رویداد
            </button>
            <button
              onClick={() => handleTabChange("instructor")}
              className={`flex-1 px-4 py-3 text-sm font-medium transition-colors ${
                tab === "instructor"
                  ? "bg-Primary-6 text-white rounded-lg"
                  : "bg-background text-Color-Content-Disable"
              }`}
            >
              مربی
            </button>
          </div>
        </div>
      )}

      <div className="max-w-[1440px] mx-auto lg:px-0 xl:px-0">
        <div className="fixed inset-0 -z-10 bg-white hidden xl:block"></div>

        <div className="bg-white rounded-t-lg lg:rounded-b-xl">
          <div className="lg:hidden">
            {tab === "event" ? (
              <div className="flex justify-between items-center bg-white rounded-t-lg px-4 pt-4">
                <button
                  onClick={() => setShowSortPanel(true)}
                  className="flex items-center gap-2 px-[10px] py-[7px] border border-black rounded-full hover:bg-gray-50 text-base cursor-pointer"
                >
                  <Sort />
                  <span>مرتب سازی</span>
                </button>

                <button
                  onClick={() => setIsEventMobileFilterOpen(true)}
                  className="flex items-center gap-2 px-[10px] py-[7px] border border-black rounded-full hover:bg-gray-50 text-base cursor-pointer"
                >
                  {searchParams.get("categoryID") ||
                  searchParams.get("minimumPrice") ||
                  searchParams.get("holdingType") ||
                  searchParams.get("startTime") ||
                  searchParams.get("hasGift") ||
                  searchParams.get("placeOfHold") ? (
                    <FiltersFill />
                  ) : (
                    <Filters />
                  )}
                  <span>فیلترها</span>
                </button>
              </div>
            ) : (
              <MobileFilterControls
                activeFiltersCount={
                  filterSections.length > 0 ? 0 : activeFiltersCount
                }
                toggleSortPanel={toggleSortPanel}
                setShowFilters={setShowFilters}
                selectedCategories={selectedCategories}
                selectedInstructors={selectedInstructors}
                selectedPrice={selectedPrice}
                selectedPrerequisite={selectedPrerequisite}
                categories={categories}
                availableInstructors={availableInstructors}
                onRemoveCategory={handleRemoveCategory}
                onRemoveInstructor={handleRemoveInstructor}
                onRemovePrice={handleRemovePrice}
                onRemovePrerequisite={handleRemovePrerequisite}
                tab={tab}
              />
            )}

            {showFilters && (
              <div className="fixed inset-0 z-50 bg-white overflow-y-auto">
                <CourseFilters
                  title="فیلترها"
                  sections={
                    filterSections.length > 0
                      ? filterSections
                      : tab === "course"
                        ? courseFilterSections
                        : tab === "event"
                          ? eventFilterSections
                          : []
                  }
                  onClose={() => setShowFilters(false)}
                  onResetAll={clearAllFilters}
                  showTabs={false}
                  tabs={[]}
                  activeTab={tab}
                  onTabChange={handleTabChange}
                />
              </div>
            )}

            {showSortPanel && (
              <SortComponent
                options={SORT_OPTIONS}
                selectedOption={selectedSort}
                onOptionSelect={handleSortSelect}
                onClose={() => setShowSortPanel(false)}
              />
            )}

            {tab === "event" && (
              <EventMobileFilter
                isOpen={isEventMobileFilterOpen}
                onClose={() => setIsEventMobileFilterOpen(false)}
              />
            )}

            <div className="p-4">
              {tab === "course" ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {renderCourseResults()}
                </div>
              ) : tab === "event" ? (
                <div className="grid gap-6 grid-cols-[repeat(auto-fill,minmax(300px,1fr))]">
                  {renderEventResults()}
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {renderInstructorResults()}
                </div>
              )}
            </div>

            {totalItems > ITEMS_PER_PAGE && (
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

          <div className="hidden lg:flex relative pl-6 pb-6">
            <div className="w-[324px] mr-[72px] top-6 self-start overflow-y-auto hide-scrollbar pt-6">
              {tab === "event" ? (
                <EventDesktopFilter
                  showTabs={showTabs}
                  tabs={
                    showTabs
                      ? [
                          { id: "course", label: "دوره‌" },
                          { id: "event", label: "رویداد" },
                          { id: "instructor", label: "مربی" },
                        ]
                      : []
                  }
                  activeTab={tab}
                  onTabChange={handleTabChange}
                />
              ) : (
                <CourseFilters
                  title="فیلترها"
                  sections={
                    filterSections.length > 0
                      ? filterSections
                      : tab === "course"
                        ? courseFilterSections
                        : []
                  }
                  onClose={() => {}}
                  onResetAll={clearAllFilters}
                  isDesktop={true}
                  showTabs={showTabs}
                  tabs={
                    showTabs
                      ? [
                          { id: "course", label: "دوره‌" },
                          { id: "event", label: "رویداد" },
                          { id: "instructor", label: "مربی" },
                        ]
                      : []
                  }
                  activeTab={tab}
                  onTabChange={handleTabChange}
                />
              )}
            </div>

            <div className="flex-1 lg:pl-6">
              <div className="hidden lg:block p-6 pb-0 md:pt-6">
                <div className="inline-flex items-center gap-2 border p-4 rounded-xl">
                  <Sort />
                  <span className="font-medium text-sm">
                    مرتب‌سازی بر اساس:
                  </span>
                  <div className="flex gap-2">
                    {SORT_OPTIONS.map((option) => (
                      <button
                        key={option.id}
                        className={`px-3 py-1 text-sm rounded-full cursor-pointer ${
                          selectedSort === option.id
                            ? "text-Primary-6"
                            : "text-gray-700 hover:text-Primary-6"
                        }`}
                        onClick={() => handleSortSelect(option.id)}
                      >
                        {option.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="p-4 lg:p-6">
                {tab === "course" ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                    {renderCourseResults()}
                  </div>
                ) : tab === "event" ? (
                  <div className="grid gap-6 grid-cols-[repeat(auto-fill,minmax(300px,1fr))]">
                    {renderEventResults()}
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                    {renderInstructorResults()}
                  </div>
                )}
              </div>

              {totalItems > ITEMS_PER_PAGE && (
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
        </div>
      </div>
    </div>
  );
};

export default SearchPage;
