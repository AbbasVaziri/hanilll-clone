"use client";

import separator from "@/components/Utils/separator";
import ApiClient from "@/service/ApiService";
import { updateUser } from "@/store/authSlice";
import { AppDispatch, RootState } from "@/store/store";
import {
  Event,
  EventSession,
  EventTicket,
  SessionsResponse,
  TicketsResponse,
} from "@/types/event";
import { getAuthToken } from "@/utils/cookies";
import dynamic from "next/dynamic";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useCallback, useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "sonner";
import CompleteProfileModal from "./CompleteProfileModal";
import CustomMainContentCard from "./CustomMainContentCard";
import EventSeason from "./EventSeason";
import EventTicketPass from "./EventTicketPass";
import MainContentCard from "./MainContentCard";
import SessionCard from "./SessionCard";
import TicketCard from "./TicketCard";
import { useEventEnrollmentMeta } from "./useEventEnrollmentMeta";

const LogInModal = dynamic(() => import("../../Auth/LogInModal"));
const LoginForm = dynamic(() => import("../../Auth/LogInForm"));

const apiClient = new ApiClient();

type AppliedDiscount = {
  code: string;
  discount?: string;
};

const getTicketPayableAmount = (ticket?: EventTicket) => {
  if (!ticket) return 0;
  return typeof ticket.discountedPrice === "number"
    ? ticket.discountedPrice
    : ticket.price;
};

const shouldUseFreeEnrollEndpoint = (
  ticket?: EventTicket,
  appliedDiscount?: AppliedDiscount | null,
  payableAmount?: number,
) => {
  if (!ticket) return false;

  const amount =
    typeof payableAmount === "number"
      ? payableAmount
      : getTicketPayableAmount(ticket);

  if (amount === 0) return true;
  if (ticket.price === 0) return true;

  if (
    appliedDiscount?.code &&
    typeof ticket.discountedPrice === "number" &&
    ticket.discountedPrice === 0
  ) {
    return true;
  }

  return false;
};

type EventEnrollResponse = {
  status?: string;
  paymentUrl?: string;
  data?: {
    redirectUrl?: string;
    paymentLink?: string;
    paymentUrl?: string;
    url?: string;
  };
};

type TicketsDiscountResponse = {
  status?: string;
  results?: number;
  discount?: string;
  discountError?: string;
  discountHint?: string;
  data?: {
    tickets?: EventTicket[];
  };
};

export default function MainContentDesktop({
  event,
  className,
}: {
  event?: Event;
  className?: string;
}) {
  const [sessions, setSessions] = useState<EventSession[]>();
  const [tickets, setTickets] = useState<EventTicket[]>();
  const [selectedTicket, setSelectedTicket] = useState<EventTicket>();
  const [isEnrolling, setIsEnrolling] = useState(false);
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [pendingEnroll, setPendingEnroll] = useState(false);
  const [discountCode, setDiscountCode] = useState("");
  const [appliedDiscount, setAppliedDiscount] =
    useState<AppliedDiscount | null>(null);
  const [isApplyingDiscount, setIsApplyingDiscount] = useState(false);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const router = useRouter();
  const dispatch = useDispatch<AppDispatch>();
  const user = useSelector((state: RootState) => state.auth.user);
  const { enrollmentMeta, enrollmentLoading } = useEventEnrollmentMeta(
    event,
    user?._id,
  );
  const activeTickets = useMemo(() => {
    return tickets ?? [];
  }, [tickets]);

  const userInstructorId = user?.instructorID?._id;
  const eventInstructorIds = useMemo(() => {
    if (!event?.instructors?.length) return [];

    return event.instructors.map((instructor) => instructor.instructorID?._id);
  }, [event?.instructors]);
  const isEventInstructor = useMemo(() => {
    if (!userInstructorId) return false;
    return eventInstructorIds.includes(userInstructorId);
  }, [eventInstructorIds, userInstructorId]);

  const hasPurchasableTickets = activeTickets.some(
    (ticket) => ticket.status === "active",
  );

  const searchParams = useSearchParams();
  const pathname = usePathname();

  useEffect(() => {
    if (tickets?.length === 1 && tickets[0].status === "active") {
      setSelectedTicket(tickets[0]);
    }
  }, [tickets]);

  useEffect(() => {
    if (!selectedTicket?._id) return;
    const params = new URLSearchParams(searchParams.toString());
    const currentSelectedTicketId = params.get("selectedTicket");
    if (currentSelectedTicketId === selectedTicket._id) return;

    params.set("selectedTicket", selectedTicket._id);

    router.replace(`${pathname}?${params.toString()}`, { scroll: false });
  }, [selectedTicket, pathname, router, searchParams]);

  useEffect(() => {
    if (!tickets?.length) return;

    const params = new URLSearchParams(searchParams.toString());
    const selectedTicketParamsId = params.get("selectedTicket");
    if (!selectedTicketParamsId) return;

    setSelectedTicket((previous) => {
      if (previous?._id === selectedTicketParamsId) {
        return previous;
      }

      return (
        tickets.find((ticket) => ticket._id === selectedTicketParamsId) ??
        previous
      );
    });
  }, [searchParams, tickets]);

  const fetchSessions = useCallback(async () => {
    if (!event?._id) return;

    const sessionsRes = await apiClient.get<SessionsResponse>(
      `sessions?eventID=${event._id}`,
    );
    const sessions = sessionsRes?.data?.data?.sessions;
    setSessions(sessions);
  }, [event?._id]);

  const fetchBaseTickets = useCallback(async () => {
    if (!event?._id) return;

    const ticketsRes = await apiClient.get<TicketsResponse>(
      `tickets?eventID=${event._id}`,
    );
    const tickets = ticketsRes?.data?.data?.tickets;
    setTickets(tickets);
    setAppliedDiscount(null);
    setDiscountCode("");
  }, [event?._id]);

  useEffect(() => {
    (async () => {
      try {
        await Promise.all([fetchSessions(), fetchBaseTickets()]);
      } catch (error: any) {
        toast.error(error.message);
      }
    })();
  }, [fetchSessions, fetchBaseTickets]);

  const handleApplyDiscount = useCallback(async () => {
    const trimmedCode = discountCode.trim();

    if (!trimmedCode) {
      toast.error("لطفاً کد تخفیف را وارد کنید");
      return;
    }

    if (!event?._id) {
      toast.error("رویداد نامشخص است");
      return;
    }

    setIsApplyingDiscount(true);

    try {
      const response = await apiClient.post<
        TicketsDiscountResponse,
        { code: string }
      >(`tickets/discount?eventID=${event._id}`, {
        code: trimmedCode,
      });

      const discountError = response?.data?.discountError;
      const discountedTickets = response?.data?.data?.tickets;
      const discountHint = response?.data?.discountHint;

      if (discountedTickets && discountedTickets.length > 0) {
        setTickets(discountedTickets);
      }

      if (discountError) {
        toast.error(discountError);
        return;
      }

      if (!discountedTickets || discountedTickets.length === 0) {
        toast.error("کد تخفیف معتبر نیست");
        return;
      }

      setAppliedDiscount({
        code: trimmedCode,
        discount: response?.data?.discount,
      });
      setDiscountCode("");
      if (discountHint) {
        toast.warning(discountHint);
      }
      toast.success("کد تخفیف اعمال شد");
    } catch (error: any) {
      return error;
    } finally {
      setIsApplyingDiscount(false);
    }
  }, [discountCode, event?._id]);

  const handleRemoveDiscount = useCallback(() => {
    setAppliedDiscount(null);
    setDiscountCode("");
    void fetchBaseTickets();
  }, [fetchBaseTickets]);

  useEffect(() => {
    if (!selectedTicket) return;

    const updatedTicket = activeTickets.find(
      (ticket) => ticket._id === selectedTicket._id,
    );

    if (!updatedTicket) {
      setSelectedTicket(undefined);
      return;
    }

    if (updatedTicket !== selectedTicket) {
      setSelectedTicket(updatedTicket);
    }
  }, [activeTickets, selectedTicket]);

  const enrollButtonLabel = useMemo(() => {
    if (!selectedTicket) return "بلیت موردنظر را انتخاب کنید";

    const payableAmount = getTicketPayableAmount(selectedTicket);

    if (payableAmount === 0) return "ثبت نام (رایگان)";
    return `ثبت نام (${separator(payableAmount)} تومان)`;
  }, [selectedTicket]);

  const isEnrollDisabled =
    !selectedTicket || isEnrolling || !!event?.isEnrolled;

  const isDiscountInputDisabled = isApplyingDiscount || !!appliedDiscount;

  const performEnroll = useCallback(async () => {
    if (!selectedTicket) {
      toast.error("لطفاً ابتدا یک بلیت را انتخاب کنید");
      return;
    }

    if (event?.isEnrolled) {
      toast.info("شما قبلاً در این رویداد ثبت‌نام کرده‌اید");
      return;
    }

    try {
      setIsEnrolling(true);

      const payableAmount = getTicketPayableAmount(selectedTicket);
      const useFreeEndpoint = shouldUseFreeEnrollEndpoint(
        selectedTicket,
        appliedDiscount,
        payableAmount,
      );

      const requestBody: {
        ticketID: string;
        callbackUrl?: string;
        code?: string;
      } = {
        ticketID: selectedTicket._id,
      };

      if (appliedDiscount?.code) {
        requestBody.code = appliedDiscount.code;
      }

      if (useFreeEndpoint) {
        await apiClient.post("event-enrolls/free", requestBody);
        router.push(`/events/${event?.slug}/payment?id=${event?._id}`);
        toast.success("ثبت‌نام با موفقیت انجام شد");
        return;
      }

      const enrollRequestBody: {
        ticketID: string;
        callbackUrl: string;
        code?: string;
      } = {
        ticketID: selectedTicket._id,
        callbackUrl: `${window.location.origin}/events/${event?.slug}/payment?id=${event?._id}`,
      };

      if (appliedDiscount?.code) {
        enrollRequestBody.code = appliedDiscount.code;
      }

      const response = await apiClient.post<
        EventEnrollResponse,
        {
          ticketID: string;
          callbackUrl: string;
          code?: string;
        }
      >("event-enrolls", enrollRequestBody);

      const redirectUrl =
        response?.data?.paymentUrl ??
        response?.data?.data?.paymentUrl ??
        response?.data?.data?.redirectUrl ??
        response?.data?.data?.paymentLink ??
        response?.data?.data?.url;

      if (redirectUrl) {
        window.location.href = redirectUrl;
        return;
      }

      toast.success("ثبت‌نام با موفقیت انجام شد");
      if (typeof window !== "undefined") {
        window.location.reload();
      }
    } catch (error: any) {
      return error;
    } finally {
      setIsEnrolling(false);
    }
  }, [event, router, selectedTicket, appliedDiscount]);

  const handleEnrollClick = () => {
    if (!selectedTicket) {
      toast.error("لطفاً ابتدا یک بلیت را انتخاب کنید");
      return;
    }

    // Check if user is authenticated
    const authToken = getAuthToken();
    if (!authToken) {
      // User is not logged in, show login modal
      setIsLoginModalOpen(true);
      return;
    }

    // User is logged in but doesn't have phone number
    if (!user?.phoneNumber) {
      setPendingEnroll(true);
      setShowProfileModal(true);
      return;
    }

    void performEnroll();
  };

  const handleProfileModalClose = () => {
    setShowProfileModal(false);
    setPendingEnroll(false);
  };

  const handleProfileCompleted = (payload: {
    name: string;
    lastName: string;
    phoneNumber: string;
  }) => {
    dispatch(updateUser(payload));
    setShowProfileModal(false);
  };

  useEffect(() => {
    if (pendingEnroll && user?.phoneNumber) {
      setPendingEnroll(false);
      void performEnroll();
    }
  }, [pendingEnroll, performEnroll, user?.phoneNumber]);

  if (!event) return null;

  return (
    <div className={`flex flex-col gap-4 ${className}`}>
      <EventSeason
        seasons={[
          { title: "بلیت", link: "tickets" },
          { title: "جلسه ها", link: "sessions" },
          { title: "توضیحات", link: "description" },
        ]}
        default="tickets"
      />
      <div id="ticketsD">
        {event.isEnrolled && enrollmentMeta ? (
          <CustomMainContentCard className="font-bold">
            {(() => {
              const purchasedTicket =
                activeTickets.find(
                  (t) => t._id === enrollmentMeta.purchasedTicketId,
                ) ?? activeTickets[0];
              return purchasedTicket ? (
                <EventTicketPass
                  event={event}
                  ticket={purchasedTicket}
                  meta={enrollmentMeta}
                  user={user}
                />
              ) : null;
            })()}
          </CustomMainContentCard>
        ) : (
          <MainContentCard title="بلیت‌های رویداد" className="p-8 font-bold">
            {activeTickets.map((ticket) => (
              <TicketCard
                key={ticket._id}
                ticket={ticket}
                selectedTicket={selectedTicket}
                setSelectedTicket={setSelectedTicket}
                isEnrolled={event.isEnrolled}
                event={event}
                enrollmentMeta={enrollmentMeta}
                enrollmentLoading={enrollmentLoading}
                ticketTypeCount={activeTickets.length}
              />
            ))}
            {hasPurchasableTickets &&
              !event.isEnrolled &&
              !isEventInstructor && (
                <div className="flex flex-row-reverse justify-between items-start gap-3 mt-8 text-base font-medium">
                  <button
                    className="rounded-lg bg-Primary-6 py-2 text-white text-base px-4 font-medium"
                    onClick={handleEnrollClick}
                    disabled={isEnrollDisabled}
                  >
                    {isEnrolling ? "در حال پردازش..." : enrollButtonLabel}
                  </button>
                  {hasPurchasableTickets && (
                    <div
                      className={`flex flex-col gap-2 transition-all ${
                        isDiscountInputDisabled
                          ? "text-[#9CA3AF] opacity-70"
                          : "opacity-100"
                      }`}
                    >
                      <div
                        className={`w-[310px] flex items-center gap-3 rounded-md px-2 py-1  ${
                          isDiscountInputDisabled
                            ? "bg-[#F5F5F5] text-[#9CA3AF] cursor-not-allowed"
                            : "bg-white border border-border-Secondary"
                        }`}
                      >
                        <input
                          type="text"
                          placeholder="کد تخفیف خود را وارد کنید"
                          className={`w-[310px] border-none  text-base focus:outline-none text-xs font-medium text-content-Disabled py-2 ${
                            isDiscountInputDisabled
                              ? "bg-[#F5F5F5] text-[#9CA3AF] placeholder:text-[#9CA3AF] "
                              : "bg-transparent"
                          }`}
                          value={discountCode}
                          onChange={(event) =>
                            setDiscountCode(event.target.value)
                          }
                          disabled={isDiscountInputDisabled}
                        />
                        {!isDiscountInputDisabled && (
                          <button
                            type="button"
                            className="py-2 text-xs
                       font-medium text-Primary-6 transition"
                            onClick={handleApplyDiscount}
                            disabled={
                              !discountCode.trim() || isApplyingDiscount
                            }
                          >
                            {isApplyingDiscount ? "در حال اعمال..." : "اعمال"}
                          </button>
                        )}
                      </div>
                      {appliedDiscount && (
                        <div
                          className={
                            "justify-between flex items-center gap-3 rounded-lg  bg-surface-Background px-3 py-2.5  "
                          }
                        >
                          <span className="font-medium text-content-Primary text-xs font-medium">{` ${appliedDiscount.code}`}</span>
                          {appliedDiscount.discount && (
                            <span className="text-xs font-medium text-content-Primary">
                              {appliedDiscount.discount}
                            </span>
                          )}
                          <button
                            type="button"
                            className="text-xs font-medium text-Dust-Red-5"
                            onClick={handleRemoveDiscount}
                          >
                            حذف
                          </button>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              )}
          </MainContentCard>
        )}
      </div>
      <div id="sessionsD">
        <MainContentCard title="جلسه‌های رویداد" className="p-8 font-bold">
          {sessions?.map((session) => {
            return (
              <SessionCard
                session={session}
                key={session._id}
                isEnrolled={event.isEnrolled}
              />
            );
          })}
        </MainContentCard>
      </div>
      <div id="descriptionD">
        <MainContentCard title="توضیحات رویداد" className="p-8 font-bold">
          <p
            dangerouslySetInnerHTML={{ __html: event?.description }}
            className="font-normal text-sm my-4"
          />
        </MainContentCard>
      </div>
      <CompleteProfileModal
        isOpen={showProfileModal}
        onClose={handleProfileModalClose}
        user={user}
        onCompleted={handleProfileCompleted}
      />
      <LogInModal
        open={isLoginModalOpen}
        onOpenChange={setIsLoginModalOpen}
        height="xl"
      >
        <LoginForm
          onSuccess={() => {
            setIsLoginModalOpen(false);
            window.location.reload();
          }}
          onClose={() => setIsLoginModalOpen(false)}
        />
      </LogInModal>
    </div>
  );
}
/**
 * TODO:
 * 1- Implement the remaining tickets count so that it updates live.
 * 2- add inPresence type for sessions, add the accardion
 */
