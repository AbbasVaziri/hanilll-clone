import React, { useEffect, useState } from "react";
import { useToast } from "@/components/hooks/useToast";
import ApiClient from "@/service/ApiService";
import StatisticsTableEvent from "./StatisticsTableEvent";
import SortIcon from "@/components/icons/Sort";
import SortComponent from "@/components/reusableComponents/Sort/Sort";
import {
  EventItem,
  EventPagination,
  EventStatisticsResponse,
} from "@/types/EventStatistic";
import Pagination from "@/components/reusableComponents/Pagination";

const apiClient = new ApiClient();

const SORT_OPTIONS = [
  { id: "numberOfParticipants", label: "تعداد فراگیران" },
  { id: "totalSalesAmount", label: "کل فروش" },
  { id: "instructorShare", label: "کل درآمد" },
];

const EventStatistics = () => {
  const [eventAnalytics, setEventAnalytics] = useState<EventItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedSort, setSelectedSort] = useState("numberOfParticipants");
  const [showSortModal, setShowSortModal] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [pagination, setPagination] = useState<EventPagination | null>(null);
  const { error: errorToast } = useToast();

  useEffect(() => {
    const fetchSalesAnalytics = async () => {
      setLoading(true);
      try {
        let sortParam = "";
        if (
          selectedSort === "numberOfParticipants" ||
          selectedSort === "totalSales"
        ) {
          sortParam = "sort=-numberOfParticipants";
        } else if (selectedSort === "totalSalesAmount") {
          sortParam = "sort=-totalSalesAmount";
        } else if (selectedSort === "instructorShare") {
          sortParam = "sort=-instructorShare";
        }

        const res = await apiClient.get<EventStatisticsResponse>(
          `instructors/sales-analytics?type=event&page=${currentPage}&limit=10&${sortParam}`,
          {},
          {},
          false,
        );
        const analytics = res?.data?.data?.salesAnalytics?.[0];
        setEventAnalytics(analytics?.items || []);
        setPagination(analytics?.pagination || null);
      } catch (err: any) {
        errorToast(err?.message || "خطا در دریافت اطلاعات");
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
    <div>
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
            <h1 className="mb-1 text-xs ">آمار رویدادها</h1>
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
          <div className="text-center mt-8">درحال بارگذاری...</div>
        ) : (
          <>
            <div className="rounded-b-lg w-full">
              <table className="min-w-full rounded-b-lg overflow-hidden">
                <thead>
                  <tr className="text-xs border-t border-border-Secondary">
                    <th className="w-1/2 py-2.5 px-6 text-center first:rounded-br-lg bg-surface-Background font-normal">
                      عنوان رویداد
                    </th>
                    <th className="w-1/6 py-2.5 lg:px-6 text-center bg-surface-Background font-normal">
                      تعداد فراگیران
                    </th>
                    <th className="w-1/6 py-2.5 lg:px-6 text-center bg-surface-Background font-normal">
                      کل فروش
                    </th>
                    <th className="w-1/6 py-2.5 lg:px-6 text-center bg-surface-Background last:rounded-bl-lg font-normal">
                      کل درآمد
                    </th>
                  </tr>
                </thead>
                <tbody className="text-sm font-light">
                  {eventAnalytics.length === 0 ? (
                    <tr>
                      <td colSpan={4} className="text-center py-8">
                        رویدادی یافت نشد.
                      </td>
                    </tr>
                  ) : (
                    <StatisticsTableEvent events={eventAnalytics} />
                  )}
                </tbody>
              </table>
            </div>
          </>
        )}

        {/* Pagination */}
        {pagination && pagination.totalPages > 1 && (
          <div className="mt-auto">
            <Pagination
              totalItems={pagination.totalItems}
              totalPages={pagination.totalPages}
              currentPage={pagination.currentPage}
              onPageChange={handlePageChange}
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default EventStatistics;
