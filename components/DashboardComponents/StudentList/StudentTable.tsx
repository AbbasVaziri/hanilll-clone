import { Enrollment } from "@/types/User";
import { convertToShamsi } from "@/utils/date";
import Image from "next/image";

const formatToman = (value: number | null | undefined) =>
  typeof value === "number" && !Number.isNaN(value)
    ? `${value.toLocaleString("fa-IR")} تومان`
    : "--";

const StudentTable = ({ students }: { students: Enrollment[] }) => (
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
        {students.map((student) => (
          <tr key={student._id} className="border-b border-border-Secondary">
            <td className="py-4 px-6 text-right whitespace-nowrap">
              <div className="flex items-center gap-3">
                <div className="flex-shrink-0">
                  <Image
                    className="w-10 h-10 rounded-full object-cover border-2 border-gray-300"
                    width={40}
                    height={40}
                    src={student.userID?.imageUrl || "/default-avatar.svg"}
                    alt={`${student.userID?.name} ${student.userID?.lastName}`}
                  />
                </div>
                <div className="text-right">
                  <div className="font-medium text-gray-900">
                    {student.userID?.name} {student.userID?.lastName}
                  </div>
                </div>
              </div>
            </td>
            <td className="py-4 px-6 text-center whitespace-nowrap">
              <span className="text-sm font-medium text-gray-700">
                {student.progress}%
              </span>
            </td>
            <td className="py-4 px-6 text-center whitespace-nowrap">
              {convertToShamsi(student?.enrollmentDate)}
            </td>
            <td className="py-4 px-6 text-center whitespace-nowrap">
              {student.userID?.city?.nameFa || "--"}
            </td>
            <td className="py-4 px-6 text-center whitespace-nowrap text-sm">
              {formatToman(student.originalPrice)}
            </td>
            <td className="py-4 px-6 text-center whitespace-nowrap text-sm">
              {formatToman(student.amountPaid)}
            </td>
            <td className="py-4 px-6 text-center whitespace-nowrap text-sm">
              {formatToman(student.instructorContribution?.revenueAmount)}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

export default StudentTable;
