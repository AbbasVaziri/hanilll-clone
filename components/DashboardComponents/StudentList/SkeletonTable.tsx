import { STUDENTS_PER_PAGE } from "./StudentList";

const SkeletonTable = ({ rows = STUDENTS_PER_PAGE }: { rows?: number }) => (
  <div className="overflow-x-auto rounded-b-lg w-full">
    <table className="min-w-full rounded-b-lg overflow-hidden">
      <thead>
        <tr className="text-right text-xs border-t border-border-Secondary">
          {[
            "نام و نام خانوادگی",
            "درصد پیشرفت",
            "تاریخ ثبت‌نام",
            "استان",
            "مبلغ اصلی",
            "مبلغ خرید کاربر",
            "سهم مربی",
          ].map((header, idx) => (
            <th
              key={header}
              className={`py-4 px-6 ${idx === 0 ? "text-right first:rounded-br-lg" : "text-center"} bg-surface-Background ${idx === 6 ? "last:rounded-bl-lg" : ""}`}
            >
              {header}
            </th>
          ))}
        </tr>
      </thead>
      <tbody className="text-sm font-light">
        {[...Array(rows)].map((_, index) => (
          <tr
            key={index}
            className="border-b border-border-Secondary animate-pulse"
          >
            <td className="py-4 px-6 text-right whitespace-nowrap">
              <div className="flex items-center gap-3">
                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-gray-300" />
                <div className="text-right">
                  <div className="h-4 bg-gray-300 rounded w-32 mb-1" />
                  <div className="h-3 bg-gray-200 rounded w-24" />
                </div>
              </div>
            </td>
            {[12, 20, 16, 20, 16, 16, 16].map((width, idx) => (
              <td key={idx} className="py-4 px-6 text-center whitespace-nowrap">
                <div className={`h-4 bg-gray-300 rounded w-${width} mx-auto`} />
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

export default SkeletonTable;
