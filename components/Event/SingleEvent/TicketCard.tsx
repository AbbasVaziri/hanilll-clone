import separator from "@/components/Utils/separator";
import { Event, EventTicket } from "@/types/event";
import moment from "jalali-moment";
import UpChevronIcon from "@/components/icons/Events/UpChevronIcon";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import EventGiftCourses from "./EventGiftCourses";
import EventTicketPass from "./EventTicketPass";
import { Dispatch, SetStateAction, useMemo } from "react";
import { cn } from "@/lib/utils";
import { useSelector } from "react-redux";
import { RootState } from "@/store/store";
import type { EventEnrollmentMeta } from "./useEventEnrollmentMeta";

const normalizeTimestamp = (timestamp?: number) => {
  if (typeof timestamp !== "number" || Number.isNaN(timestamp)) {
    return null;
  }
  const str = timestamp.toString();
  if (str.length === 10) return timestamp * 1000;
  if (str.length === 13) return timestamp;
  if (timestamp > 0 && timestamp < 1e12) return timestamp * 1000;
  if (timestamp > 0) return timestamp;
  return null;
};

const formatDateTime = (timestamp?: number) => {
  const normalized = normalizeTimestamp(timestamp);
  if (!normalized) return "نامشخص";
  const date = moment(normalized);
  return date.isValid()
    ? date.locale("fa").format("jD jMMMM، ساعت HH:mm")
    : "نامشخص";
};

interface TicketTypes {
  ticket: EventTicket;
  className?: string;
  selectedTicket?: EventTicket;
  setSelectedTicket: Dispatch<SetStateAction<EventTicket | undefined>>;
  isEnrolled: boolean;
  event?: Event;
  enrollmentMeta?: EventEnrollmentMeta | null;
  enrollmentLoading?: boolean;
  ticketTypeCount?: number;
}

export default function TicketCard({
  ticket,
  className,
  selectedTicket,
  setSelectedTicket,
  isEnrolled,
  event,
  enrollmentMeta,
  enrollmentLoading,
  ticketTypeCount = 1,
}: TicketTypes) {
  const user = useSelector((state: RootState) => state.auth.user);

  const displayMeta = useMemo((): EventEnrollmentMeta | null => {
    if (enrollmentMeta) return enrollmentMeta;
    if (!isEnrolled || !event || ticketTypeCount !== 1 || !user) return null;
    return {
      enrollId: `HANIL-${event._id}-${ticket._id}-${user._id}`,
      enrollmentDate: Date.now(),
      purchasedTicketId: ticket._id,
    };
  }, [enrollmentMeta, event, isEnrolled, ticket._id, ticketTypeCount, user]);

  const isMyTicket =
    !!displayMeta &&
    (ticketTypeCount === 1 ||
      !displayMeta.purchasedTicketId ||
      displayMeta.purchasedTicketId === ticket._id);

  const showPassSkeleton =
    !!isEnrolled && !!enrollmentLoading && !displayMeta && ticketTypeCount > 1;

  const showDigitalPass =
    !!isEnrolled && !!displayMeta && isMyTicket && !showPassSkeleton;

  const isSelected = selectedTicket?._id === ticket?._id;
  const hasDiscount =
    typeof ticket.discountedPrice === "number" &&
    ticket.discountedPrice >= 0 &&
    ticket.discountedPrice < ticket.price;
  return (
    <div className={`text-content-grayDark ${className}`}>
      <div
        className={cn(
          "flex flex-col pt-4 my-4 group lg:rounded-2xl rounded-lg border",
          isSelected && "bg-Primary-1 border-Primary-6 border",
          isEnrolled && "text-Neutral-6",
        )}
      >
        <div
          className={cn(
            "flex flex-col gap-4 px-4 pb-4",
            ticket.status === "active" && !isEnrolled && "cursor-pointer",
          )}
          onClick={() => {
            if (ticket.status === "active" && !isEnrolled) {
              setSelectedTicket(ticket);
            }
          }}
        >
          {!showDigitalPass ? (
            <h6
              className={cn(
                "text-content-Primary font-medium text-base",
                isEnrolled && "text-Neutral-6",
              )}
            >
              {ticket.title}
            </h6>
          ) : null}

          {/* date and time */}
          {!showDigitalPass &&
            ticket.status !== "expired" &&
            ticket.status !== "soldOut" && (
              <div className="flex gap-1 lg:text-sm text-xs font-normal">
                <span>فعال از:</span>
                <div className="font-light flex gap-1">
                  <span>{formatDateTime(ticket.startTime)}</span>
                  <span>تا</span>
                  <span>{formatDateTime(ticket.finishTime)}</span>
                </div>
              </div>
            )}
          {!showDigitalPass && (ticket.status === "active" || isEnrolled) && (
            <>
              {/* remaining count */}
              <div
                className={cn(
                  "text-sm font-normal",
                  !ticket.showCapacity && "[&>*]:hidden py-1",
                )}
              >
                <span>باقی‌مانده:</span>
                <span>{ticket.remainingCount}</span>
              </div>
            </>
          )}
          {ticket.status === "soldOut" && !isEnrolled && (
            <p className="flex gap-1 lg:text-sm text-xs font-normal mb-10 text-Dust-Red-5">
              اتمام ظرفیت
            </p>
          )}
          {ticket.status === "expired" && !isEnrolled && (
            <p className="flex gap-1 lg:text-sm text-xs font-normal mb-10 text-Dust-Red-5">
              منقضی شده
            </p>
          )}
          {showDigitalPass && event ? (
            <EventTicketPass
              event={event}
              ticket={ticket}
              meta={displayMeta}
              user={user}
              className="mt-1"
            />
          ) : showPassSkeleton ? (
            <div className="h-52 animate-pulse rounded-2xl bg-neutral-100" />
          ) : isEnrolled && displayMeta && !isMyTicket ? (
            <p className="text-xs font-normal text-neutral-500">
              این نوع بلیت با ثبت‌نام شما مطابقت ندارد.
            </p>
          ) : isEnrolled ? (
            <div className="flex justify-center items-center rounded-lg bg-Polar-Green-6 h-8 w-20 text-xs text-white font-semibold">
              <p>خریداری شده</p>
            </div>
          ) : ticket.price === 0 ? (
            <p className="text-[22px] text-Neutral-6 font-medium">رایگان</p>
          ) : (
            <p className="text-Primary-6 lg:text-[22px] text-base ">
              <span>
                {hasDiscount ? (
                  ticket.discountedPrice === 0 ? (
                    <span className="text-[22px] text-Neutral-6 font-medium">
                      رایگان
                    </span>
                  ) : (
                    separator(ticket.discountedPrice) + " تومان"
                  )
                ) : (
                  separator(ticket.price) + " تومان"
                )}
              </span>
              {hasDiscount && (
                <span className="text-Neutral-6 text-base font-normal line-through mr-2">
                  {separator(ticket.price)} تومان
                </span>
              )}
            </p>
          )}
          {!!ticket.description && (
            <p className="font-normal text-xs lg:text-base leading-relaxed lg:leading-normal">
              {ticket.description}
            </p>
          )}
        </div>

        {!!ticket.giftCourses.length && (
          <div
            className={cn(
              "hidden border-t rounded-full border-Primary-6 mx-4",
              isSelected && "block",
            )}
          />
        )}
        {!!ticket.giftCourses.length && (
          <Accordion
            type="single"
            className={cn(
              "bg-background lg:rounded-2xl rounded-lg px-4",
              isSelected && "bg-Primary-1",
            )}
            collapsible
          >
            <AccordionItem value="item-1">
              <AccordionTrigger className="group hover:no-underline">
                <div className="flex justify-between items-center w-full">
                  <h6 className="font-medium lg:text-base text-xs">
                    مشاهده دوره (های) همراه بلیت
                  </h6>
                  <div className="transition-transform duration-300 ease-in-out rotate-180 group-data-[state=open]:rotate-0">
                    <UpChevronIcon />
                  </div>
                </div>
              </AccordionTrigger>
              <AccordionContent
                className="overflow-hidden text-sm transition-all duration-300
             data-[state=closed]:animate-accordion-up 
             data-[state=open]:animate-accordion-down"
              >
                <p className="font-normal text-sm mt-3">
                  با خرید این بلیت، علاوه بر شرکت در رویداد، به دوره‌های آموزشی
                  زیر نیز به‌صورت رایگان دسترسی خواهید داشت. این دوره‌ها پس از
                  تکمیل خرید، در حساب کاربری شما فعال می‌شوند و می‌توانید هر
                  زمان از طریق بخش «دوره‌های من» آن‌ها را مشاهده کنید.
                </p>
                <div className="flex flex-col gap-3 mt-6">
                  {ticket?.giftCourses?.map((relatedCourse) => (
                    <EventGiftCourses
                      course={relatedCourse}
                      key={relatedCourse._id}
                    />
                  ))}
                </div>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        )}
      </div>
    </div>
  );
}
