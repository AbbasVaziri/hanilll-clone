"use client";

import { useState, useEffect, useMemo, useRef, useCallback } from "react";
import ApiClient from "@/service/ApiService";
import BreadcrumbCustom from "../reusableComponents/BreadcrumbCustom";
import SeeMore from "@/components/reusableComponents/SeeMore";
import { useSelector, useDispatch } from "react-redux";
import { RootState, AppDispatch } from "@/store/store";
import { fetchCategories } from "@/store/categorySlice";
import { useCourseFilters } from "../hooks/useCourseFilters";
import { useCourseData } from "../hooks/useCourseData";
import { useURLSync } from "../hooks/useURLSync";
import MobileView from "./MobileView";
import DesktopView from "./DesktopView";
import { useIsDesktop } from "../hooks/useIsDesktop";
import { useMetadata } from "@/providers/MetadataProvider";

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

// Constants
const SORT_OPTIONS = [
  { id: "popular", label: "محبوب‌ترین" },
  { id: "newest", label: "جدیدترین" },
  { id: "price-asc", label: "ارزان‌ترین" },
  { id: "price-desc", label: "گران‌ترین" },
  { id: "participants", label: "تعداد فراگیر" },
];

const BREADCRUMB_ROUTES = [
  {
    title: "خانه",
    link: "/",
  },
  {
    title: "دوره‌ها",
    link: "#",
  },
];

interface CoursePageContentProps {
  searchParams: { [key: string]: string | string[] | undefined };
}

const CoursePageContent: React.FC<CoursePageContentProps> = ({
  searchParams: searchParamsObj,
}) => {
  const { setMetadata, resetMetadata } = useMetadata();
  const apiClient = useMemo(() => new ApiClient(), []);
  const dispatch = useDispatch<AppDispatch>();
  const { categories, loading: categoriesLoading } = useSelector(
    (state: RootState) => state.category,
  );

  useEffect(() => {
    setMetadata("همه دوره‌ها | هانیل", " ");
    return () => {
      resetMetadata();
    };
  }, [setMetadata, resetMetadata]);

  const [currentPage, setCurrentPage] = useState(1);
  const [showSortPanel, setShowSortPanel] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const [instructors, setInstructors] = useState<Instructor[]>([]);
  const [instructorsLoading, setInstructorsLoading] = useState(false);
  const [hasInstructorData, setHasInstructorData] = useState(true);
  const [initialDataLoaded, setInitialDataLoaded] = useState(false);
  const dataFetchedRef = useRef(false);

  // Use custom hooks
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

  const { mounted, urlParamsProcessed, instructorNameMap } = useURLSync({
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
    setSelectedCategories,
    setSelectedInstructors,
    setSelectedPrice,
    setSelectedPrerequisite,
    setSelectedSort,
    setCurrentPage,
  });

  const { courses, loading, error, totalItems, totalPages, seeMoreContent } =
    useCourseData({
      currentPage,
      selectedCategories,
      selectedInstructors,
      selectedPrice,
      selectedSort,
      selectedPrerequisite,
      hasInstructorData,
      instructorNameMap,
      urlParamsProcessed,
      initialDataLoaded,
    });

  const isDesktop = useIsDesktop();

  // Fetch instructors and categories
  useEffect(() => {
    if (dataFetchedRef.current) return;

    const fetchAllData = async () => {
      dataFetchedRef.current = true;
      setInstructorsLoading(true);

      try {
        if (categories.length === 0) {
          dispatch(fetchCategories());
        }

        const instructorsPromise = apiClient
          .get<{
            status: string;
            results: number;
            total: number;
            totalPages: number;
            data: {
              instructors: Instructor[];
            };
          }>("instructors")
          .catch((_err) => {
            setHasInstructorData(false);
            return { data: { data: { instructors: [] } } };
          });

        const instructorsResponse = await instructorsPromise;

        if (instructorsResponse?.data?.data?.instructors) {
          const instructorsData = instructorsResponse.data.data.instructors;
          setInstructors(instructorsData);
          setHasInstructorData(instructorsData.length > 0);
        } else {
          setInstructors([]);
          setHasInstructorData(false);
        }

        setInitialDataLoaded(true);
      } catch {
        setInstructors([]);
        setHasInstructorData(false);
        setInitialDataLoaded(true);
      } finally {
        setInstructorsLoading(false);
      }
    };

    fetchAllData();
  }, [dispatch, categories.length, apiClient]);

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

    if (hasInstructorData) {
      sections.splice(2, 0, {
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
      });
    }

    return sections;
  }, [
    categories,
    selectedCategories,
    selectedPrice,
    selectedPrerequisite,
    selectedInstructors,
    hasInstructorData,
    instructors,
    categoriesLoading,
    instructorsLoading,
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
      <div className="bg-gray-100 pb-3 w-full ">
        <div className="max-w-[1440px] mx-auto px-4  lg:px-20 pt-3">
          <BreadcrumbCustom routes={BREADCRUMB_ROUTES} />
        </div>
      </div>

      <div className="max-w-[1440px] mx-auto lg:px-0 xl:px-0 ">
        <div className="fixed inset-0 -z-10 bg-white hidden xl:block"></div>

        <div className="bg-white rounded-t-lg lg:rounded-b-xl">
          {isDesktop ? (
            <DesktopView
              courses={courses}
              loading={loading}
              error={error}
              totalItems={totalItems}
              totalPages={totalPages}
              currentPage={currentPage}
              urlParamsProcessed={urlParamsProcessed}
              selectedSort={selectedSort}
              handlePageChange={handlePageChange}
              handleSortSelect={handleSortSelect}
              clearAllFilters={clearAllFiltersWrapper}
              filterSections={filterSections}
              sortOptions={SORT_OPTIONS}
            />
          ) : (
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
              error={error}
              totalItems={totalItems}
              totalPages={totalPages}
              currentPage={currentPage}
              urlParamsProcessed={urlParamsProcessed}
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
          )}

          <div className="max-w-[1440px] lg:px-[70px] xl:px-[70px] px-[18px] pt-4">
            <div className="w-full pb-4 border-t-[3px] border-Color-Border-Secondary">
              <SeeMore text={seeMoreContent} maxHeight={150} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CoursePageContent;
