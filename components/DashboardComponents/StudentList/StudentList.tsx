import { NextPage } from "next";
import { useEffect, useState, useCallback, useMemo } from "react";
import { useMediaQuery } from "react-responsive";
import { useRouter, useSearchParams } from "next/navigation";
import ApiClient from "@/service/ApiService";
import { Course, CourseList } from "@/types/course";
import SelectForm from "@/components/reusableComponents/Select";
import Sort from "@/components/icons/Sort";
import Filters from "@/components/icons/Filters";
import CourseFilters from "@/components/reusableComponents/Filters/CourseFilters";
import Close from "@/components/icons/Close";
import StudentCard from "@/components/pages/StudentList/StudentCard";
import Pagination from "@/components/reusableComponents/Pagination";
import ArrowRight from "../../icons/ArrowRight";
import { MARITAL_STATUS, Props, SORT_OPTIONS } from "@/types/StudentList";
import useStudentFilters from "./useStudentFilters";
import useStudentData from "./useStudentData";
import SkeletonRow from "./SkeletonRow";
import SortPanel from "./SortPanel";
import EmptyState from "./EmptyState";
import SkeletonTable from "./SkeletonTable";
import StudentTable from "./StudentTable";
import { useSelector } from "react-redux";
import { RootState } from "@/store/store";
import { useToast } from "@/components/hooks/useToast";
import { City } from "@/types/User";

export const STUDENTS_PER_PAGE = 10;

const apiClient = new ApiClient();

const StudentList: NextPage<Props> = ({ courseId }) => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const isDesktop = useMediaQuery({ minWidth: 1024 });
  const [courses, setCourses] = useState<Course[]>([]);
  const [cities, setCities] = useState<City[]>([]);
  const [citySearchQuery, setCitySearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [showFiltersPanel, setShowFiltersPanel] = useState(false);
  const [showSortPanel, setShowSortPanel] = useState(false);
  const [isLoadingCities, setIsLoadingCities] = useState(false);

  const user = useSelector((state: RootState) => state.auth?.user);
  const { error: errorToast } = useToast();

  const courseIdFromQuery = searchParams?.get("courseId") || undefined;
  const initialCourseId = courseIdFromQuery ?? courseId;

  const {
    filters,
    selectedCourse,
    sortOption,
    setSelectedCourse,
    setSortOption,
    updateFilter,
    resetFilters,
  } = useStudentFilters(initialCourseId);

  const {
    students,
    totalStudents,
    isLoading: isLoadingStudents,
  } = useStudentData(user, selectedCourse, filters, sortOption, currentPage);

  useEffect(() => {
    if (!courseIdFromQuery) return;
    setCurrentPage(1);
    setSelectedCourse((prev) =>
      prev === courseIdFromQuery ? prev : courseIdFromQuery,
    );
  }, [courseIdFromQuery, setSelectedCourse]);

  useEffect(() => {
    const currentInUrl = searchParams?.get("courseId") || "";
    const nextInUrl = selectedCourse || "";

    if (currentInUrl === nextInUrl) return;

    setCurrentPage(1);
    const nextUrl = nextInUrl
      ? `/dashboard/instructor?tab=studentlist&courseId=${encodeURIComponent(
          nextInUrl,
        )}`
      : "/dashboard/instructor?tab=studentlist";

    router.replace(nextUrl);
  }, [router, searchParams, selectedCourse]);

  // Fetch cities
  useEffect(() => {
    const fetchCities = async () => {
      try {
        setIsLoadingCities(true);
        const query = citySearchQuery ? `?q.nameFa=${citySearchQuery}` : "";
        const result = await apiClient.get<any>(`cities${query}`);
        setCities(result?.data?.data?.cities || []);
      } catch (error) {
        console.error("Error fetching cities:", error);
      } finally {
        setIsLoadingCities(false);
      }
    };
    fetchCities();
  }, [citySearchQuery]);

  // Fetch courses
  useEffect(() => {
    if (!user) return;

    const fetchCourses = async () => {
      try {
        const result = await apiClient.get<CourseList>("courses");
        const instructorCourses = result?.data?.data?.courses?.filter(
          (course) =>
            (course?.instructorID as unknown as string) ===
            user.instructorID._id,
        );
        setCourses(instructorCourses || []);
      } catch (error) {
        errorToast(error instanceof Error ? error.message : String(error));
      }
    };
    fetchCourses();
  }, [user]);

  // Handlers
  const toggleFilters = () => {
    setShowFiltersPanel((prev) => !prev);
  };

  const handleCitySelect = useCallback(
    (cityId: string) => {
      updateFilter(
        "cities",
        filters.cities.includes(cityId)
          ? filters.cities.filter((id) => id !== cityId)
          : [...filters.cities, cityId],
      );
    },
    [filters.cities, updateFilter],
  );

  const handleMaritalStatusSelect = useCallback(
    (status: string) => {
      updateFilter(
        "maritalStatus",
        filters.maritalStatus === status ? null : status,
      );
    },
    [filters.maritalStatus, updateFilter],
  );

  // Filter sections configuration
  const filterSections = useMemo(
    () => [
      {
        key: "city" as const,
        title: "محل سکونت",
        options: cities.map((city) => ({
          id: city._id,
          label: city.nameFa,
        })),
        selectedOptions: filters.cities,
        onOptionSelect: handleCitySelect,
        isLoading: isLoadingCities,
        singleSelect: false,
        hasSearch: true,
        onSearchInputChange: setCitySearchQuery,
      },
      {
        key: "maritalStatus" as const,
        title: "وضعیت تأهل",
        options: [
          { id: MARITAL_STATUS.SINGLE, label: "مجرد" },
          { id: MARITAL_STATUS.MARRIED, label: "متاهل" },
        ],
        selectedOptions: filters.maritalStatus ? [filters.maritalStatus] : [],
        onOptionSelect: handleMaritalStatusSelect,
        singleSelect: true,
        hasSearch: false,
      },
      {
        key: "discountCode" as const,
        title: "فیلتر براساس کد تخفیف",
        options: [{ id: "discount", label: "کد تخفیف" }],
        selectedOptions: filters.discountCode ? [filters.discountCode] : [],
        onTextChange: (value: string) => updateFilter("discountCode", value),
        inputType: "text" as const,
      },
    ],
    [
      cities,
      filters,
      handleCitySelect,
      handleMaritalStatusSelect,
      isLoadingCities,
      updateFilter,
    ],
  );

  const courseOptions = useMemo(
    () => [
      { label: "همه", value: "" },
      ...(courses?.map((c) => ({ label: c.title, value: c._id })) || []),
    ],
    [courses],
  );

  const totalPages = Math.ceil(totalStudents / STUDENTS_PER_PAGE);

  // Mobile View
  if (!isDesktop) {
    return (
      <div className="w-full">
        <div className="flex justify-start items-center gap-2 p-4">
          <button
            onClick={() => router.push("/dashboard/instructor")}
            className="cursor-pointer"
          >
            <ArrowRight />
          </button>
          <p className="text-sm font-medium">لیست فراگیران</p>
        </div>

        <div className="p-4 bg-white flex flex-col gap-y-4 rounded-t-4xl min-h-[calc(100vh-180px)]">
          <div className="flex justify-between items-center pt-2 bg-white rounded-t-lg">
            <button
              onClick={() => setShowSortPanel(true)}
              className="flex items-center gap-2 px-[10px] py-2 border border-black rounded-full hover:bg-gray-50 text-sm font-medium cursor-pointer"
            >
              <Sort />
              <span>مرتب‌سازی</span>
            </button>
            <button
              onClick={() => setShowFiltersPanel(true)}
              className="flex items-center gap-2 px-[10px] py-2 border border-black rounded-full hover:bg-gray-50 text-sm font-medium cursor-pointer"
            >
              <Filters />
              <span>فیلترها</span>
            </button>
          </div>

          <SelectForm
            title="انتخاب دوره"
            setValue={setSelectedCourse}
            value={selectedCourse}
            items={courseOptions}
            placeholder="همه"
            isIcon={true}
          />

          {showFiltersPanel && (
            <CourseFilters
              title="فیلترها"
              sections={filterSections}
              onClose={() => setShowFiltersPanel(false)}
              onResetAll={resetFilters}
            />
          )}

          {showSortPanel && (
            <SortPanel
              selectedOption={sortOption}
              onSelect={setSortOption}
              onClose={() => setShowSortPanel(false)}
            />
          )}

          {isLoadingStudents ? (
            <div className="bg-white border border-border-Primary rounded-lg">
              {[...Array(STUDENTS_PER_PAGE)].map((_, index) => (
                <SkeletonRow key={index} />
              ))}
            </div>
          ) : students.length > 0 ? (
            <div>
              <h1 className="text-sm font-medium text-right mb-2">
                لیست فراگیران (
                <span className="text-content-Primary">{students.length}</span>)
              </h1>
              <div className="bg-white border border-border-Primary rounded-lg">
                {students.map((student) => (
                  <StudentCard key={student._id} student={student} />
                ))}
              </div>
            </div>
          ) : (
            <EmptyState hasSelectedCourse={!!selectedCourse} />
          )}
        </div>
      </div>
    );
  }

  // Desktop View
  return (
    <div className="w-full">
      <div className="p-8 bg-white rounded-2xl border border-gray-100 flex flex-col">
        <div className="mb-6 w-1/2 ml-auto">
          <SelectForm
            title="انتخاب دوره"
            setValue={setSelectedCourse}
            value={selectedCourse}
            items={courseOptions}
            placeholder="طراحی تجربه کاربری"
            isIcon={true}
          />
        </div>

        <div className="flex flex-col items-center relative">
          <div className="flex w-full justify-between items-center text-xs font-medium bg-surface-Background rounded-t-lg p-4 gap-3">
            <div className="text-right font-medium">
              <h1 className="mb-1">لیست فراگیران</h1>
            </div>
            <div className="flex items-center divide-x">
              <div className="flex items-center gap-2 cursor-pointer pl-8">
                <Sort />
                <span>مرتب سازی بر اساس:</span>
                <div className="flex gap-4">
                  <p
                    className={`cursor-pointer ${sortOption === SORT_OPTIONS.PROGRESS ? "text-Primary-8" : ""}`}
                    onClick={() => setSortOption(SORT_OPTIONS.PROGRESS)}
                  >
                    درصد پیشرفت
                  </p>
                  <p
                    className={`cursor-pointer ${sortOption === SORT_OPTIONS.ENROLLMENT_DATE ? "text-Primary-8" : ""}`}
                    onClick={() => setSortOption(SORT_OPTIONS.ENROLLMENT_DATE)}
                  >
                    تاریخ ثبت‌نام
                  </p>
                </div>
              </div>
              <div
                className="flex items-center gap-2 cursor-pointer pr-8"
                onClick={toggleFilters}
              >
                <Filters />
                <span>فیلترها</span>
              </div>
            </div>

            {showFiltersPanel && (
              <div className="fixed inset-0 z-50 bg-backdrop flex flex-col justify-center">
                <div className="w-[375px] h-auto max-h-[788px] mx-auto relative">
                  <CourseFilters
                    title="فیلترها"
                    sections={filterSections}
                    onClose={() => setShowFiltersPanel(false)}
                    onResetAll={resetFilters}
                  />
                </div>
              </div>
            )}
          </div>

          {isLoadingStudents ? (
            <SkeletonTable />
          ) : students.length > 0 ? (
            <StudentTable students={students} />
          ) : (
            <EmptyState hasSelectedCourse={!!selectedCourse} />
          )}
        </div>

        {students.length > 0 && (
          <div className="flex justify-center mt-14">
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={setCurrentPage}
              totalItems={totalStudents}
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default StudentList;
