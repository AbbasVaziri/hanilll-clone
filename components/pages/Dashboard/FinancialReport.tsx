import React from "react";
import ArrowRight from "@/components/icons/ArrowRight";
import { useRouter } from "next/navigation";
import InfoIcon from "@/components/icons/InfoIcon";
import BlackNotice from "@/components/icons/BlackNotice";
import {
  SalesAnalyticsProvider,
  useSalesAnalytics,
} from "@/providers/SalesAnalyticsProvider";

function FinancialReportContent() {
  const router = useRouter();
  const { totalSalesAmount, totalInstructorShare, loading, error } =
    useSalesAnalytics();

  const formatCurrency = (amount: number | null | undefined) =>
    typeof amount === "number"
      ? amount.toLocaleString("fa-IR") + " تومان"
      : "-";

  return (
    <>
      <div className="flex justify-start items-center gap-2 p-4 lg:hidden">
        <button onClick={() => router.push("/dashboard/instructor")}>
          <ArrowRight />
        </button>
        <p className="text-sm font-medium">گزارش مالی</p>
      </div>
      <div className="mx-auto bg-white rounded-2xl p-4 md:p-8">
        <div className="bg-cyan-50 p-4 rounded-lg mb-6 text-sm">
          <div className="flex flex-col items-start">
            <div className="flex items-center gap-2">
              <span className="text-black">
                <BlackNotice />
              </span>
              <b>راهنما</b>
            </div>
            <div className="mt-2">
              در این بخش می‌توانید به‌راحتی درآمدهای حاصل از فروش دوره‌های خود
              را بررسی کنید. جزئیات پرداخت‌ها، سهم شما و مبالغ تسویه‌شده به‌صورت
              شفاف نمایش داده شده‌اند. برای مشاهده جزییات بیشتر به صفحه آمار
              دوره‌ها در پروفایل تدریس خود مراجعه کنید.
            </div>
          </div>
        </div>

        <div className="border border-gray-300 rounded-lg overflow-hidden">
          <table className="w-full text-center border-collapse">
            <tbody>
              <tr className="bg-gray-100 h-12">
                <td colSpan={2} className="text-xs md:text-sm">
                  جمع کل فروش
                </td>
              </tr>
              <tr className="h-12">
                <td colSpan={2} className="font-bold text-xs md:text-base">
                  {loading ? "..." : formatCurrency(totalSalesAmount)}
                </td>
              </tr>
              <tr className="bg-gray-100 h-12">
                <td colSpan={2} className="text-xs md:text-sm">
                  <div className="flex items-center justify-center gap-2">
                    سهم شما از فروش
                    <span
                      title="درصد سهم شما از فروش"
                      className="text-gray-600 -mt-2"
                    >
                      <InfoIcon />
                    </span>
                  </div>
                </td>
              </tr>
              <tr className="h-12">
                <td colSpan={2} className="font-bold text-xs md:text-base">
                  {loading ? "..." : formatCurrency(totalInstructorShare)}
                </td>
              </tr>
              {/* <tr className="bg-gray-100 h-12">
                <td colSpan={2} className="text-xs md:text-sm">
                  مبلغ تسویه شده تا کنون
                </td>
              </tr>
              <tr className="h-12">
                <td
                  colSpan={2}
                  className="text-Primary-6 font-bold text-base md:text-[22px]"
                >
                  {formatCurrency(settledAmount)}
                </td>
              </tr> */}
              {/* <tr className="bg-gray-100 h-12">
                <td colSpan={2} className="text-xs md:text-sm">
                  مبلغ باقی‌مانده
                </td>
              </tr> */}
              {/* <tr className="h-12">
                <td
                  colSpan={2}
                  className="text-red-500 font-bold text-xs md:text-base"
                >
                  {formatCurrency(remainingAmount)}
                </td>
              </tr> */}
            </tbody>
          </table>
        </div>

        {/* <div className="mt-8 md:text-left text-center">
          <button className="bg-Primary-6 w-full md:w-[260px] text-white border-none rounded-lg px-8 py-4 text-sm cursor-pointer transition-colors duration-200">
            درخواست برداشت وجه
          </button>
        </div> */}

        {error && <div className="text-red-500 mt-4 text-sm">{error}</div>}
      </div>
    </>
  );
}

function FinancialReport() {
  return (
    <SalesAnalyticsProvider>
      <FinancialReportContent />
    </SalesAnalyticsProvider>
  );
}

export default FinancialReport;
