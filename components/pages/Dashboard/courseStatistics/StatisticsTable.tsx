import { SalesAnalyticsCourse } from "@/types/CourseStatisticts";
import React from "react";
import { useRouter } from "next/navigation";

const StatisticsTable = ({ course }: { course: SalesAnalyticsCourse }) => {
  const router = useRouter();
  const courseId = course.itemId || course.courseId;

  return (
    <tr key={course.itemId} className="border-b border-border-Secondary ">
      <td className="py-4 lg:px-6 whitespace-normal font-normal text-center sm:text-right max-w-[100px] sm:max-w-[180px]">
        <span className="block text-xs sm:text-sm break-words">
          {course?.title}
        </span>
      </td>
      <td className="py-4 p-2 lg:px-6 whitespace-nowrap text-center font-normal max-w-5 sm:max-w-10 truncate ">
        {course?.numberOfParticipants}
      </td>
      <td className="py-4 p-2 lg:px-6 whitespace-nowrap text-center font-normal max-w-20 truncate">
        {course?.totalSalesAmount}
      </td>
      <td className="py-4 p-2 lg:px-6 whitespace-nowrap text-center font-normal max-w-20 truncate">
        {course?.instructorShare}
      </td>
      <td className="py-4 p-2 lg:px-6 whitespace-nowrap text-center font-normal max-w-20 truncate">
        <button
          type="button"
          disabled={!courseId}
          onClick={() => {
            if (!courseId) return;
            router.push(
              `/dashboard/instructor?tab=studentlist&courseId=${encodeURIComponent(
                String(courseId),
              )}`,
            );
          }}
          className={`underline underline-offset-4 ${courseId ? "text-Primary-7 hover:text-Primary-8" : "text-gray-400 cursor-not-allowed"}`}
        >
          مشاهده
        </button>
      </td>
    </tr>
  );
};

export default StatisticsTable;
