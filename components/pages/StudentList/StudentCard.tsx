import Image from "next/image";
import CalenderSmallIcon from "@/components/icons/calenderSmallIcon";
import DiscountIcon from "@/components/icons/DiscountIcon";
import Location from "@/components/icons/Location";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Enrollment } from "@/types/User";
import { convertToShamsi } from "@/utils/date";
import AccordionArrow from "@/components/icons/AccordionArrow";
import CircleProgressBar from "./CircleProgressBar";

const formatToman = (value: number | null | undefined) =>
  typeof value === "number" && !Number.isNaN(value)
    ? `${value.toLocaleString("fa-IR")} تومان`
    : "--";

const StudentCard = ({ student }: { student: Enrollment }) => {
  return (
    <div className="even:bg-surface-AccentLight mb-2 overflow-hidden">
      <div className="p-4">
        <div className="flex flex-row-reverse justify-end items-center">
          <div className="flex items-center gap-2">
            <div className="text-right">
              <h3 className="text-sm font-medium">{student?.userID?.name}</h3>
            </div>
            <div className="w-10 h-10 rounded-full overflow-hidden relative">
              <Image
                src={student?.userID?.imageUrl}
                alt={student?.userID?.name}
                width={40}
                height={40}
                className="object-cover"
              />
            </div>
          </div>
        </div>
        <Accordion type="single" collapsible>
          <AccordionItem value={"item-" + student?._id?.toString()}>
            <AccordionTrigger className="flex items-center hover:no-underline">
              <div className="max-w-10/12 ml-auto flex gap-3 justify-between w-full  items-center">
                <div
                  className={`flex items-center gap-1 text-content-Primary w-1/3 justify-end text-xs`}
                >
                  <CircleProgressBar percentage={student?.progress ?? 0} />
                </div>

                <div
                  className={`flex items-center gap-1 text-content-Primary w-1/3 justify-end text-xs ${!student?.enrollmentDate && "!text-content-Disabled"}`}
                >
                  <span>{convertToShamsi(student?.enrollmentDate)}</span>
                  <CalenderSmallIcon
                    color={!student?.enrollmentDate ? "#BFBFBF" : "#141414"}
                  />
                </div>

                <div
                  className={`flex items-center gap-1 text-content-Primary w-1/3 justify-end text-xs ${!student?.userID?.city?.nameFa && "!text-content-Disabled"}`}
                >
                  <span>{student?.userID?.city?.nameFa}</span>
                  <Location
                    color={
                      !student?.userID?.city?.nameFa ? "#BFBFBF" : "#141414"
                    }
                  />
                </div>
              </div>
              <AccordionArrow />
            </AccordionTrigger>
            <AccordionContent>
              <div className="mt-3 flex flex-col gap-2 max-w-10/12 ml-auto">
                {student?.userID?.identificationCode ? (
                  <div className="flex items-center gap-1 text-content-Primary justify-end text-xs">
                    <span>{student.userID.identificationCode}</span>
                    <DiscountIcon color="#141414" />
                  </div>
                ) : null}
                <div className="flex gap-2 justify-between items-start text-xs text-content-Primary">
                  <div className="flex-1 text-center min-w-0">
                    <div className="text-content-Secondary text-[10px] mb-0.5">
                      مبلغ اصلی
                    </div>
                    <span className="font-medium break-words">
                      {formatToman(student.originalPrice)}
                    </span>
                  </div>
                  <div className="flex-1 text-center min-w-0">
                    <div className="text-content-Secondary text-[10px] mb-0.5">
                      خرید کاربر
                    </div>
                    <span className="font-medium break-words">
                      {formatToman(student.amountPaid)}
                    </span>
                  </div>
                  <div className="flex-1 text-center min-w-0">
                    <div className="text-content-Secondary text-[10px] mb-0.5">
                      سهم مربی
                    </div>
                    <span className="font-medium break-words">
                      {formatToman(
                        student.instructorContribution?.revenueAmount,
                      )}
                    </span>
                  </div>
                </div>
              </div>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>
    </div>
  );
};

export default StudentCard;
