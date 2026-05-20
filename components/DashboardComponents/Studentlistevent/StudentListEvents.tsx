import React, { useEffect, useMemo, useState } from "react";
import Filters from "@/components/icons/Filters";
import StudentTableEvent from "./StudentTableEvent";
import useStudentDataEvent from "./useStudentDataEvent";
import SkeletonTableEvent from "./SkeletonTableEvent";
import Pagination from "@/components/reusableComponents/Pagination";
import EmptyState from "../StudentList/EmptyState";
import { useSelector } from "react-redux";
import { RootState } from "@/store/store";
import { MARITAL_STATUS } from "@/types/StudentList";
import Close from "@/components/icons/Close";
import CourseFilters from "@/components/reusableComponents/Filters/CourseFilters";
import SelectForm from "@/components/reusableComponents/Select";
import ApiClient from "@/service/ApiService";
import { Event, EventsResponse } from "@/types/event";

export const STUDENTS_PER_PAGE = 10;

const apiClient = new ApiClient();

const StudentListEvents = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [showFiltersPanel, setShowFiltersPanel] = useState<boolean>(false);
  const [dateRange, setDateRange] = useState<[string, string] | null>(null);

  const user = useSelector((state: RootState) => state.auth?.user);
  const [eventItems, setEventItems] = useState<
    { label: string; value: string }[]
  >([{ label: "همه", value: "" }]);

  const [selectedEvent, setSelectedEvent] = useState<string>("");

  useEffect(() => {
    const fetchEvents = async () => {
      if (!user?.instructorID?._id) return;
      try {
        const res = await apiClient.get<EventsResponse>(
          `/events?instructorIDs=${user.instructorID._id}`,
        );
        if (res?.data?.data?.events) {
          const items = res.data.data.events.map((event: Event) => ({
            label: event.title,
            value: event._id,
          }));
          setEventItems([{ label: "همه", value: "" }, ...items]);
        }
      } catch (error) {
        console.error("Failed to fetch events", error);
      }
    };
    fetchEvents();
  }, [user?.instructorID?._id]);

  const {
    students,
    isLoading,
    totalPages,
    totalStudents,
    filters,
    updateFilter,
    resetFilters,
    sortOption,
    setSortOption,
    handleCitySelect,
    handleMaritalStatusSelect,
    handleDateRangeChange,
    citySearchQuery,
    setCitySearchQuery,
    cities,
    isLoadingCities,
  } = useStudentDataEvent(
    currentPage,
    STUDENTS_PER_PAGE,
    user?.instructorID._id,
    showFiltersPanel,
    selectedEvent || undefined,
  );

  const toggleFilters = () => {
    setShowFiltersPanel((prev) => !prev);
  };

  const filterSections = useMemo(
    () => [
      {
        key: "dateRange" as const,
        title: "بازه زمانی خرید",
        inputType: "dateRange" as const,
        onDateRangeChange: (dates: [string, string] | null) => {
          setDateRange(dates);
          handleDateRangeChange(dates);
        },
      },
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
      handleDateRangeChange,
    ],
  );

  if (isLoading) {
    return <SkeletonTableEvent rows={STUDENTS_PER_PAGE} />;
  }

  return (
    <div className="w-full">
      <div className="p-8 bg-white rounded-2xl border border-gray-100 flex flex-col">
        <div className="mb-6 w-1/2">
          <SelectForm
            items={eventItems}
            title="همه"
            placeholder={selectedEvent}
            isIcon={true}
            value={selectedEvent}
            setValue={setSelectedEvent}
          />
        </div>

        {/* header */}
        <div className="flex flex-col items-center relative">
          <div className="flex w-full justify-between items-center text-xs font-medium bg-surface-Background rounded-t-lg p-4 gap-3">
            <div className="text-right font-medium">
              <h1 className="mb-1">لیست فراگیران</h1>
            </div>
            <div className="flex items-center divide-x">
              {/* <div className="flex items-center gap-2 pl-8">
                <Sort />
                <span>مرتب سازی بر اساس:</span>
                <div className="flex gap-4">
                  <p
                    className={`cursor-pointer ${sortOption === SORT_OPTIONS_EVENT.ENROLLMENT_DATE ? "text-Primary-8" : ""}`}
                    onClick={() => setSortOption(SORT_OPTIONS_EVENT.ENROLLMENT_DATE)}
                  >
                    تاریخ ثبت‌نام
                  </p>
                  <p
                    className={`cursor-pointer ${sortOption === SORT_OPTIONS_EVENT.AGE ? "text-Primary-8" : ""}`}
                    onClick={() => setSortOption(SORT_OPTIONS_EVENT.AGE)}
                  >
                    سن
                  </p>
                </div>
              </div> */}
              <div
                onClick={() => setShowFiltersPanel(true)}
                className="flex items-center gap-2 cursor-pointer pr-8"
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
                    onClose={toggleFilters}
                    onResetAll={resetFilters}
                  />
                </div>
              </div>
            )}
          </div>

          {/* table */}
          {isLoading ? (
            <SkeletonTableEvent rows={8} />
          ) : students.length > 0 ? (
            <StudentTableEvent students={students} />
          ) : (
            <EmptyState
              hasSelectedCourse={true}
              message="این رویداد فراگیری ندارد."
            />
          )}
        </div>

        {/* pagination */}
        {students.length > 1 && totalPages > 1 && (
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

export default StudentListEvents;
