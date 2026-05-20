"use client";

import ArrowRight from "@/components/icons/ArrowRight";
import Filters from "@/components/icons/Filters";
import Sort from "@/components/icons/Sort";
import InstructorCourseList from "@/components/InstructorDashboard/InstructorCourseList";
import AddSquere from "@/components/icons/AddSquere";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { Course } from "@/types/course";
import { useEffect, useState } from "react";
import ApiClient from "@/service/ApiService";
import { useToast } from "@/components/hooks/useToast";
import { AuthResponse } from "@/types/Auth";
import SortComponent from "@/components/reusableComponents/Sort/Sort";
import CourseFilters from "@/components/reusableComponents/Filters/CourseFilters";
import ClosePrimary from "@/components/icons/ClosePrimary";
import OptionsComponent from "@/components/reusableComponents/Options/OptionsComponent";
import EyeIcon from "@/components/icons/EyeIcon";
import EditIcon from "@/components/icons/EditIcon";
import HideIcon from "@/components/icons/HideIcon";
import NoCourses from "@/components/InstructorDashboard/NoCourses";
import SortDesktop from "@/components/InstructorDashboard/SortDesktop";
import EyeIconDesktop from "@/components/icons/EyeIconDesktop";
import EditIconDesktop from "@/components/icons/EditIconDesktop";
import HideIconDesktop2 from "@/components/icons/HideIconDesktop2";
type ApiResponse<T> = {
  data: {
    courses: T[];
  };
};

const apiClient = new ApiClient();

export default function Instructor() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);
  const [noCourses, setNoCourses] = useState(true);
  const { error: showError, success: showSuccess } = useToast();
  const [showSortPanel, setShowSortPanel] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const [showOptions, setShowOptions] = useState(false);
  const [selectedCourseId, setSelectedCourseId] = useState<string>("");
  const [selectedSort, setSelectedSort] = useState(() => {
    return searchParams.get("sort") || "newest";
  });
  const [selectedStatus, setSelectedStatus] = useState<string[]>([]);
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [categories, setCategories] = useState<
    { _id: string; title: string }[]
  >([]);
  const [showFilterModal, setShowFilterModal] = useState(false);

  const toggleFilter = () => {
    setShowFilterModal(!showFilterModal);
  };

  const options = [
    {
      id: "preview",
      icon: <EyeIcon />,
      desktopIcon: <EyeIconDesktop />,
      label: "پیش‌نمایش دوره",
      onClick: (courseId: string) => {
        router.push(`/course/${courseId}?preview=true`);
      },
    },
    {
      id: "edit",
      icon: <EditIcon color="black" size={24} />,
      desktopIcon: <EditIconDesktop />,
      label: "ویرایش دوره",
      onClick: (courseId: string) => {
        router.push(`/course/createcourse/${courseId}`);
      },
    },
    {
      id: "hide",
      icon: <HideIcon />,
      desktopIcon: <HideIconDesktop2 />,
      label: "درخواست عدم نمایش دوره",
      onClick: async (courseId: string) => {
        try {
          await apiClient.patch(
            `courses/${courseId}`,
            {
              status: "hidden",
            },
            {},
            false,
          );

          setCourses((prevCourses) =>
            prevCourses.map((course) =>
              course._id === courseId
                ? { ...course, status: "hidden" }
                : course,
            ),
          );

          showSuccess("دوره پنهان شد", {
            description: "تغییرات با موفقیت اعمال شد",
            duration: 3000,
          });
        } catch (error) {
          showError("خطا در مخفی کردن دوره", {
            description: "لطفا دوباره تلاش کنید",
            duration: 3000,
          });
          return error;
        }
      },
    },
  ];

  const sortOptions = [
    { id: "newest", label: "جدیدترین" },
    { id: "students", label: "تعداد دانشجویان" },
    { id: "reviews", label: "تعداد نظرات" },
  ];

  const fetchCategories = async () => {
    try {
      const response = await apiClient.get<{
        data: {
          categories: { _id: string; title: string }[];
        };
      }>("categories");

      if (response?.data?.data?.categories) {
        setCategories(response.data.data.categories);
      }
    } catch (error) {
      console.error("Error fetching categories:", error);
    }
  };

  const fetchCourses = async (sortBy: string) => {
    try {
      const authResponse = await apiClient.get<AuthResponse>("auth/me");

      if (authResponse?.data?.data?.user?.instructorID) {
        const instructorID = authResponse.data.data.user.instructorID._id;
        setLoading(true);

        let sortParam = "";
        switch (sortBy) {
          case "newest":
            sortParam = "-createdDate";
            break;
          case "students":
            sortParam = "-numberOfParticipants";
            break;
          case "reviews":
            sortParam = "-commentCount";
            break;
          default:
            sortParam = "-createdDate";
        }

        let url = `/courses?instructorID=${instructorID}&open[instructorID]&open[categoryID]=title&sort=${sortParam}`;

        if (selectedStatus.length > 0) {
          url += `&status=${selectedStatus.join(",")}`;
        }

        if (selectedCategories.length > 0) {
          url += `&categoryID=${selectedCategories.join(",")}`;
        }

        const coursesResponse = await apiClient.get<ApiResponse<Course>>(
          url,
          {},
          {},
          false,
        );

        if (coursesResponse?.data?.data?.courses) {
          setCourses(coursesResponse.data.data.courses);

          if (
            coursesResponse.data.data.courses.length === 0 &&
            !selectedStatus.length &&
            !selectedCategories.length
          ) {
            setNoCourses(true);
          } else {
            setNoCourses(false);
          }
        }
      }
    } catch (error) {
      showError("دوره‌ای یافت نشد", {
        description: "لطفا دوباره تلاش کنید یا با پشتیبانی تماس بگیرید",
        duration: 3000,
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories();
    fetchCourses(selectedSort);
  }, []);

  useEffect(() => {
    fetchCourses(selectedSort);
  }, [selectedSort, selectedStatus, selectedCategories]);

  const handleSortSelect = (sortId: string) => {
    setSelectedSort(sortId);
    setShowSortPanel(false);

    const params = new URLSearchParams(searchParams.toString());
    params.set("sort", sortId);
    router.push(`?${params.toString()}`);
  };

  const toggleSortPanel = () => {
    setShowSortPanel(!showSortPanel);
    if (showFilters) setShowFilters(false);
  };

  const toggleFilters = () => {
    setShowFilters(!showFilters);
    if (showSortPanel) setShowSortPanel(false);
  };

  const handleStatusSelect = (statusId: string) => {
    setSelectedStatus((prev) => {
      if (prev.includes(statusId)) {
        return prev.filter((id) => id !== statusId);
      } else {
        return [...prev, statusId];
      }
    });
  };

  const handleCategorySelect = (categoryId: string) => {
    setSelectedCategories((prev) => {
      if (prev.includes(categoryId)) {
        return prev.filter((id) => id !== categoryId);
      } else {
        return [...prev, categoryId];
      }
    });
  };

  const clearAllFilters = () => {
    setSelectedStatus([]);
    setSelectedCategories([]);
  };

  const filterSections = [
    {
      key: "status" as const,
      title: "وضعیت",
      options: [
        { id: "pending", label: "در حال بررسی" },
        { id: "approved", label: "منتشر شده" },
        { id: "rejected", label: "تایید نشده" },
        { id: "hidden", label: "عدم نمایش" },
        { id: "draft", label: "پیش نویس" },
      ],
      selectedOptions: selectedStatus,
      onOptionSelect: handleStatusSelect,
      singleSelect: false,
      hasSearch: false,
    },
    {
      key: "category" as const,
      title: "دسته بندی",
      options: [
        ...categories.map((category) => ({
          id: category._id,
          label: category.title,
        })),
      ],
      selectedOptions: selectedCategories,
      onOptionSelect: handleCategorySelect,
      singleSelect: false,
      hasSearch: false,
    },
  ];

  const activeFiltersCount = selectedStatus.length + selectedCategories.length;

  return (
    <div dir="rtl" className="relative">
      <div className="lg:hidden">
        <OptionsComponent
          isOpen={showOptions}
          onClose={() => setShowOptions(false)}
          options={options}
          courseId={selectedCourseId}
        />
      </div>

      <div className="flex gap-2 items-center px-4 mb-3 pt-4 lg:pt-0 lg:hidden">
        <button onClick={() => router.back()} className="cursor-pointer">
          <ArrowRight />
        </button>
        <p>دوره‌ها</p>
      </div>
      <section className="pt-6 bg-white  rounded-t-4xl lg:rounded-2xl min-h-[calc(100vh-175px)] overflow-y-auto pb-20">
        {loading ? (
          // <div className="flex justify-center items-center h-full">
          //   <Loader2 className="w-6 h-6 animate-spin" />
          // </div>
          <div className="fixed inset-0 flex items-center justify-center bg-white bg-opacity-80 z-50">
            <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-Primary-6"></div>
          </div>
        ) : noCourses ? (
          <NoCourses />
        ) : (
          <>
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

            <div className="hidden lg:flex justify-between items-center px-8 gap-6">
              <div className="flex gap-6">
                <button
                  onClick={toggleFilter}
                  className="flex items-center text-sm font-medium gap-2 border rounded-full py-[14px] px-8 border-neutral-900 cursor-pointer ${
                   "
                >
                  <Filters />
                  <p>فیلترها</p>
                </button>
                <SortDesktop
                  options={sortOptions}
                  selectedOption={selectedSort}
                  onOptionSelect={(optionId) => setSelectedSort(optionId)}
                />
              </div>
              <Link href="/course/createcourse">
                <button className=" bg-Primary-6 text-white font-medium gap-1 rounded-lg flex justify-center items-center  h-12 w-32  cursor-pointer">
                  <AddSquere />
                  <p>ایجاد دوره</p>
                </button>
              </Link>
            </div>
            {showFilterModal && (
              <div
                className="fixed inset-0 z-[1000]  flex items-center justify-center bg-black/30"
                onClick={() => setShowFilterModal(false)}
              >
                <div
                  className="w-[375px] h-[600px] mt-20 bg-white rounded-lg shadow-lg pointer-events-auto"
                  onClick={(e) => e.stopPropagation()}
                >
                  <CourseFilters
                    title="فیلترها"
                    sections={filterSections}
                    onClose={() => setShowFilterModal(false)}
                    onResetAll={clearAllFilters}
                  />
                </div>
              </div>
            )}

            {activeFiltersCount === 0 ? (
              <div className="flex justify-between px-4 lg:hidden">
                <button
                  onClick={toggleSortPanel}
                  className="flex items-center  gap-[5px] border rounded-full py-2 px-3 border-neutral-900 cursor-pointer"
                >
                  <Sort />
                  <p>مرتب‌سازی</p>
                </button>
                <button
                  onClick={toggleFilters}
                  className={`flex items-center gap-[5px] border rounded-full py-2 px-3 ${
                    activeFiltersCount > 0
                      ? "border-Primary-6 bg-Primary-1 text-Primary-6"
                      : "border-neutral-900"
                  } cursor-pointer`}
                >
                  <Filters />
                  <p>فیلترها</p>
                  {activeFiltersCount > 0 && (
                    <span className="text-Primary-6">
                      ({activeFiltersCount})
                    </span>
                  )}
                </button>
              </div>
            ) : (
              <div className="lg:hidden overflow-x-auto hide-scrollbar py-4 bg-white rounded-t-lg">
                <div className="flex items-center gap-2 whitespace-nowrap -translate-x-4">
                  <button
                    onClick={toggleSortPanel}
                    className="flex items-center gap-[5px] border rounded-full py-2 px-3 border-neutral-900 cursor-pointer"
                  >
                    <Sort />
                    <p>مرتب‌سازی</p>
                  </button>
                  <button
                    onClick={toggleFilters}
                    className={`flex items-center gap-[5px] border rounded-full py-2 px-3 ${
                      activeFiltersCount > 0
                        ? "border-Primary-6 bg-Primary-1 text-Primary-6"
                        : "border-neutral-900"
                    } cursor-pointer`}
                  >
                    <Filters color="#0fa3b3" />
                    <p>فیلترها</p>
                    {activeFiltersCount > 0 && (
                      <span className="text-Primary-6">
                        ({activeFiltersCount})
                      </span>
                    )}
                  </button>
                  {selectedStatus.map((status) => {
                    const statusLabel = filterSections[0].options.find(
                      (opt) => opt.id === status,
                    )?.label;
                    if (!statusLabel) return null;
                    return (
                      <button
                        key={`status-${status}`}
                        className="flex-shrink-0 flex items-center gap-1 px-3 py-1 bg-white text-Primary-6 border border-Primary-6 rounded-full text-sm cursor-pointer h-10"
                        onClick={() => handleStatusSelect(status)}
                      >
                        <span>{statusLabel}</span>
                        <ClosePrimary />
                      </button>
                    );
                  })}

                  {selectedCategories.map((catId) => {
                    const category = categories.find(
                      (cat) => cat._id === catId,
                    );
                    if (!category) return null;
                    return (
                      <button
                        key={`cat-${catId}`}
                        className="flex items-center gap-1 px-3 py-1 bg-white text-Primary-6 border border-Primary-6 rounded-full text-sm h-10"
                        onClick={() => handleCategorySelect(catId)}
                      >
                        <span>{category.title}</span>
                        <ClosePrimary />
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
            {courses.length === 0 && activeFiltersCount > 0 ? (
              <div className="flex flex-col justify-center items-center h-full mt-8">
                <p className="text-gray-500 text-center text-lg">
                  هیچ دوره‌ای با فیلترهای انتخابی یافت نشد
                </p>
                <button
                  onClick={clearAllFilters}
                  className="mt-4 text-Primary-6 border border-Primary-6 rounded-lg px-4 py-2"
                >
                  پاک کردن فیلترها
                </button>
              </div>
            ) : (
              <InstructorCourseList
                className="mt-5 px-4 lg:m-0"
                courses={courses}
                loading={loading}
                setShowSetting={(show, courseId) => {
                  setShowOptions(show);
                  setSelectedCourseId(courseId);
                }}
                options={options}
              />
            )}
            <Link href="/course/createcourse">
              <button className="lg:hidden fixed bottom-22 right-4  bg-Primary-6 text-white font-medium  rounded-lg flex justify-center items-center gap-1.5 h-12 w-32 z-10 pl-1 cursor-pointer">
                <AddSquere />
                <p>ایجاد دوره</p>
              </button>
            </Link>
          </>
        )}
      </section>
    </div>
  );
}
