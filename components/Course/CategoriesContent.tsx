"use client";

import { useState, useEffect, useMemo, useCallback } from "react";
import { useSelector, useDispatch } from "react-redux";
import { RootState, AppDispatch } from "@/store/store";
import { fetchCategories } from "@/store/categorySlice";
import BreadcrumbCustom from "../reusableComponents/BreadcrumbCustom";
import SeeMore from "@/components/reusableComponents/SeeMore";
import { useCourseFilters } from "../hooks/useCourseFilters";
import { useCategoryCourseData } from "../hooks/useCategoryCourseData";
import { useCategoryURLSync } from "../hooks/useCategoryURLSync";
import { useCategoryRoute } from "../hooks/useCategoryRoute";
import { useInstructors } from "../hooks/useInstructors";
import MobileView from "./MobileView";
import DesktopView from "./DesktopView";

// Constants
const SORT_OPTIONS = [
  { id: "popular", label: "محبوب‌ترین" },
  { id: "newest", label: "جدیدترین" },
  { id: "price-asc", label: "ارزان‌ترین" },
  { id: "price-desc", label: "گران‌ترین" },
  { id: "participants", label: "تعداد فراگیر" },
];

interface CourseCategoryPageContentProps {
  searchParams: { [key: string]: string | string[] | undefined };
}

const CourseCategoryPageContent: React.FC<CourseCategoryPageContentProps> = ({
  searchParams: searchParamsObj,
}) => {
  const dispatch = useDispatch<AppDispatch>();
  const { categories, loading: categoriesLoading } = useSelector(
    (state: RootState) => state.category,
  );

  const [currentPage, setCurrentPage] = useState(1);
  const [showSortPanel, setShowSortPanel] = useState(false);
  const [showFilters, setShowFilters] = useState(false);

  // Fetch categories
  useEffect(() => {
    if (categories.length === 0) {
      dispatch(fetchCategories());
    }
  }, [dispatch, categories.length]);

  // Use custom hooks
  const { instructors, instructorsLoading, hasInstructorData } =
    useInstructors();

  const {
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
    handleSortSelect: handleSortSelectFilter,
    clearAllFilters,
    activeFiltersCount,
  } = useCourseFilters();

  const {
    mounted,
    isRouteReady,
    isCategoryRoute,
    currentCategoryId,
    error,
    getCurrentCategoryTitle,
    breadcrumbRoutes,
  } = useCategoryRoute({
    categories,
    setSelectedCategories,
    clearAllFilters,
  });

  const fallbackCategoryDescription = useMemo(() => {
    if (!currentCategoryId) return "";
    const cat = categories.find((c) => c._id === currentCategoryId);
    return cat?.description ?? "";
  }, [currentCategoryId, categories]);

  const { instructorNameMap } = useCategoryURLSync({
    searchParamsObj,
    categories,
    instructors,
    hasInstructorData,
    selectedCategories,
    selectedInstructors,
    selectedPrice,
    selectedPrerequisite,
    selectedSort,
    currentPage,
    isCategoryRoute,
    setSelectedCategories,
    setSelectedInstructors,
    setSelectedPrice,
    setSelectedPrerequisite,
    setSelectedSort,
    setCurrentPage,
  });

  const {
    courses,
    loading,
    error: courseError,
    totalItems,
    totalPages,
    seeMoreContent,
  } = useCategoryCourseData({
    currentPage,
    selectedCategories,
    selectedInstructors,
    selectedPrice,
    selectedSort,
    selectedPrerequisite,
    hasInstructorData,
    instructorNameMap,
    urlParamsProcessed: true, // We'll handle this differently
    isRouteReady,
    isCategoryRoute,
    currentCategoryId,
    fallbackCategoryDescription,
  });

  // Handlers
  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const toggleSortPanel = () => {
    setShowSortPanel(!showSortPanel);
    if (showFilters) setShowFilters(false);
  };

  const toggleFilters = () => {
    setShowFilters(!showFilters);
    if (showSortPanel) setShowSortPanel(false);
  };

  const handleSortSelect = (sortId: string) => {
    handleSortSelectFilter(sortId);
    setShowSortPanel(false);
    setCurrentPage(1);
  };

  const handleCategorySelectWrapper = useCallback(
    (categoryId: string) => {
      handleCategorySelect(categoryId);
      setCurrentPage(1);
    },
    [handleCategorySelect],
  );

  const handleInstructorSelectWrapper = useCallback(
    (instructorId: string) => {
      handleInstructorSelect(instructorId);
      setCurrentPage(1);
    },
    [handleInstructorSelect],
  );

  const handlePriceSelectWrapper = useCallback(
    (priceId: string) => {
      handlePriceSelect(priceId);
      setCurrentPage(1);
    },
    [handlePriceSelect],
  );

  const handlePrerequisiteSelectWrapper = useCallback(
    (prerequisiteId: string) => {
      handlePrerequisiteSelect(prerequisiteId);
      setCurrentPage(1);
    },
    [handlePrerequisiteSelect],
  );

  const clearAllFiltersWrapper = () => {
    clearAllFilters();
    setCurrentPage(1);
  };

  type FilterKey = "category" | "price" | "prerequisite" | "instructor";

  const filterSections = useMemo(() => {
    const sections = [
      ...(isCategoryRoute
        ? [] // Don't show category filter in category route
        : [
            {
              key: "category" as FilterKey,
              title: "دسته‌بندی‌ها",
              options: categories.map((category) => ({
                id: category._id,
                label: category.title,
              })),
              selectedOptions: selectedCategories,
              onOptionSelect: handleCategorySelectWrapper,
              isLoading: categoriesLoading,
              singleSelect: false,
              hasSearch: false,
            },
          ]),
      {
        key: "price" as FilterKey,
        title: "قیمت",
        options: [
          { id: "free", label: "رایگان" },
          { id: "paid", label: "غیر رایگان" },
        ],
        selectedOptions: selectedPrice ? [selectedPrice] : [],
        onOptionSelect: handlePriceSelectWrapper,
        singleSelect: true,
        hasSearch: false,
      },
      {
        key: "instructor" as FilterKey,
        title: "مربیان",
        options: instructors.map((instructor) => ({
          id: instructor._id,
          label: instructor.displayName || instructor.expertise || "استاد",
        })),
        selectedOptions: selectedInstructors,
        onOptionSelect: handleInstructorSelectWrapper,
        isLoading: instructorsLoading,
        singleSelect: false,
        hasSearch: true,
      },
      {
        key: "prerequisite" as FilterKey,
        title: "پیش‌نیاز",
        options: [
          { id: "has", label: "دارد", displayLabel: "پیش نیاز دارد" },
          { id: "none", label: "ندارد", displayLabel: "پیش نیاز ندارد" },
        ],
        selectedOptions: selectedPrerequisite ? [selectedPrerequisite] : [],
        onOptionSelect: handlePrerequisiteSelectWrapper,
        singleSelect: true,
        hasSearch: false,
      },
    ];

    return sections;
  }, [
    isCategoryRoute,
    categories,
    selectedCategories,
    selectedPrice,
    selectedPrerequisite,
    selectedInstructors,
    categoriesLoading,
    instructorsLoading,
    instructors,
    handleCategorySelectWrapper,
    handleInstructorSelectWrapper,
    handlePriceSelectWrapper,
    handlePrerequisiteSelectWrapper,
  ]);

  if (!mounted) {
    return (
      <div className="bg-bg-background">
        <div className="fixed inset-0 flex items-center justify-center bg-white bg-opacity-80 z-50">
          <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-Primary-6"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-bg-background">
      <div className="bg-gray-100 pb-3 w-full">
        <div className="max-w-[1440px] mx-auto px-4 lg:px-20 pt-3">
          <BreadcrumbCustom routes={breadcrumbRoutes} />
        </div>
      </div>

      <div className="max-w-[1440px] mx-auto lg:px-0 xl:px-0">
        <div className="fixed inset-0 -z-10 bg-white hidden xl:block"></div>

        <div className="bg-white rounded-t-lg lg:rounded-b-xl">
          <h1 className="mx-auto px-4 lg:px-19 pt-6 pb-2 text-[22px]">
            {isCategoryRoute
              ? `همه دوره های ${getCurrentCategoryTitle}`
              : "همه دوره‌ها"}
          </h1>

          <MobileView
            showSortPanel={showSortPanel}
            showFilters={showFilters}
            activeFiltersCount={activeFiltersCount}
            selectedCategories={selectedCategories}
            selectedInstructors={selectedInstructors}
            selectedPrice={selectedPrice}
            selectedPrerequisite={selectedPrerequisite}
            selectedSort={selectedSort}
            categories={categories}
            instructors={instructors}
            hasInstructorData={hasInstructorData}
            courses={courses}
            loading={loading}
            error={courseError || error}
            totalItems={totalItems}
            totalPages={totalPages}
            currentPage={currentPage}
            urlParamsProcessed={true}
            toggleSortPanel={toggleSortPanel}
            toggleFilters={toggleFilters}
            setShowSortPanel={setShowSortPanel}
            setShowFilters={setShowFilters}
            handleCategorySelect={handleCategorySelectWrapper}
            handleInstructorSelect={handleInstructorSelectWrapper}
            setSelectedPrice={setSelectedPrice}
            setSelectedPrerequisite={setSelectedPrerequisite}
            handleSortSelect={handleSortSelect}
            clearAllFilters={clearAllFiltersWrapper}
            handlePageChange={handlePageChange}
            filterSections={filterSections}
            sortOptions={SORT_OPTIONS}
          />

          <DesktopView
            courses={courses}
            loading={loading}
            error={courseError || error}
            totalItems={totalItems}
            totalPages={totalPages}
            currentPage={currentPage}
            urlParamsProcessed={true}
            selectedSort={selectedSort}
            handlePageChange={handlePageChange}
            handleSortSelect={handleSortSelect}
            clearAllFilters={clearAllFiltersWrapper}
            filterSections={filterSections}
            sortOptions={SORT_OPTIONS}
          />

          <div className="max-w-[1440px] lg:px-[70px] xl:px-[70px] px-[18px] pt-4">
            <div className="w-full pb-4 border-t-[3px] border-Color-Border-Secondary">
              <SeeMore
                text={seeMoreContent}
                maxHeight={150}
                heightThreshold={{ mobile: 150, desktop: 200 }}
                isHtml={true}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseCategoryPageContent;
