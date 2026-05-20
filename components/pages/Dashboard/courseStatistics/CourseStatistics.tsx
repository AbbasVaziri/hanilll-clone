import React, { useEffect, useRef, useState } from "react";
import ApiClient from "@/service/ApiService";
import SortIcon from "@/components/icons/Sort";
import SortComponent from "@/components/reusableComponents/Sort/Sort";
import Pagination from "@/components/reusableComponents/Pagination";
import { useRouter } from "next/navigation";
import ArrowRight from "@/components/icons/ArrowRight";
import {
  PaginationInfo,
  SalesAnalyticsCourse,
  SalesAnalyticsResponse,
} from "@/types/CourseStatisticts";
import StatisticsTable from "./StatisticsTable";
import { useToast } from "@/components/hooks/useToast";

const apiClient = new ApiClient();

const SORT_OPTIONS = [
  { id: "numberOfParticipants", label: "تعداد فراگیران" },
  { id: "totalSalesAmount", label: "کل فروش" },
  { id: "instructorShare", label: "کل درآمد" },
];

function CourseStatistics() {
  const [courses, setCourses] = useState<SalesAnalyticsCourse[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedSort, setSelectedSort] = useState("numberOfParticipants");
  const [showSortModal, setShowSortModal] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [pagination, setPagination] = useState<PaginationInfo | null>(null);
  const { error: errorToast } = useToast();
  const errorToastRef = useRef(errorToast);
  const router = useRouter();

  useEffect(() => {
    errorToastRef.current = errorToast;
  }, [errorToast]);

  useEffect(() => {
    const fetchSalesAnalytics = async () => {
      setLoading(true);
      try {
        let sortParam = "";
        if (selectedSort === "numberOfParticipants") {
          sortParam = "&sort=-numberOfParticipants";
        } else if (selectedSort === "instructorShare") {
          sortParam = "&sort=-instructorShare";
        } else if (selectedSort === "totalSalesAmount") {
          sortParam = "&sort=-totalSalesAmount";
        }

        const res = await apiClient.get<SalesAnalyticsResponse>(
          `instructors/sales-analytics?page=${currentPage}${sortParam}`,
          {},
          {},
          false,
        );
        const analytics = res?.data?.data?.salesAnalytics?.[0];
        setCourses(analytics?.items || []);
        setPagination(analytics?.pagination || null);
      } catch (err: any) {
        errorToastRef.current(err?.message || "خطا در دریافت اطلاعات");
      } finally {
        setLoading(false);
      }
    };
    fetchSalesAnalytics();
  }, [selectedSort, currentPage]);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  return (
    <>
      <div className="flex justify-start items-center gap-2 p-4 lg:hidden">
        <button onClick={() => router.push("/dashboard/instructor")}>
          <ArrowRight />
        </button>
        <p className="text-sm font-medium">آمار دوره‌ها</p>
      </div>
      <div className="p-2 py-8 lg:p-8 bg-white min-h-[79dvh] rounded-2xl border border-gray-100 flex flex-col">
        <div className="sm:hidden flex justify-end w-full mb-4">
          <button
            className="flex flex-row items-center gap-2 px-2 py-1 border border-black rounded-full hover:bg-gray-50 text-base cursor-pointer"
            onClick={() => setShowSortModal(true)}
          >
            <SortIcon />
            <span>مرتب‌سازی</span>
          </button>
          {showSortModal && (
            <SortComponent
              options={SORT_OPTIONS}
              selectedOption={selectedSort}
              onOptionSelect={(optionId) => setSelectedSort(optionId)}
              onClose={() => setShowSortModal(false)}
            />
          )}
        </div>
        {/* Desktop sort row */}
        <div className="hidden sm:flex w-full flex-row justify-between items-center text-xs font-medium bg-surface-Background rounded-t-lg p-4 gap-3">
          <div className="text-right font-medium">
            <h1 className="mb-1 text-xs ">آمار دوره‌ها</h1>
          </div>
          <div className="flex items-center divide-x">
            <div className="flex items-center gap-2 cursor-pointer pl-4 ">
              <SortIcon />
              <span className="">مرتب سازی بر اساس: </span>
              <div className="flex gap-4">
                <p
                  className={`${selectedSort === "numberOfParticipants" && "text-Primary-7"} cursor-pointer`}
                  onClick={() => setSelectedSort("numberOfParticipants")}
                >
                  تعداد فراگیران
                </p>
                <p
                  className={`${selectedSort === "totalSalesAmount" && "text-Primary-7"} cursor-pointer`}
                  onClick={() => setSelectedSort("totalSalesAmount")}
                >
                  کل فروش
                </p>
                <p
                  className={`${selectedSort === "instructorShare" && "text-Primary-7"} cursor-pointer`}
                  onClick={() => setSelectedSort("instructorShare")}
                >
                  کل درآمد
                </p>
              </div>
            </div>
          </div>
        </div>
        {loading ? (
          <div className="text-center"></div>
        ) : (
          <div className="rounded-b-lg w-full">
            <table className="min-w-full rounded-b-lg overflow-hidden">
              <thead>
                <tr className="text-xs border-t border-border-Secondary">
                  <th className="py-4 px-6 text-center first:rounded-br-lg bg-surface-Background font-normal">
                    عنوان دوره
                  </th>
                  <th className="py-4 lg:px-6 text-center bg-surface-Background font-normal">
                    تعداد فراگیران
                  </th>
                  <th className="py-4 lg:px-6 text-center bg-surface-Background font-normal">
                    کل فروش
                  </th>
                  <th className="py-4 lg:px-6 text-center bg-surface-Background font-normal">
                    کل درآمد
                  </th>
                  <th className="py-4 lg:px-6 text-center bg-surface-Background last:rounded-bl-lg font-normal">
                    جزئیات
                  </th>
                </tr>
              </thead>
              <tbody className="text-sm font-light">
                {courses.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="text-center py-8">
                      دوره‌ای یافت نشد.
                    </td>
                  </tr>
                ) : (
                  courses.map((course) => (
                    <StatisticsTable key={course.itemId} course={course} />
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}
        {/* Pagination */}
        {pagination && pagination.totalPages > 1 && (
          <div className="mt-6">
            <Pagination
              totalItems={pagination.totalCourses}
              totalPages={pagination.totalPages}
              currentPage={pagination.currentPage}
              onPageChange={handlePageChange}
            />
          </div>
        )}
      </div>
    </>
  );
}
export default CourseStatistics;
