"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import MainContentCard from "./MainContentCard";
import {
  Event,
  EventSession,
  EventTicket,
  SessionsResponse,
  TicketsResponse,
} from "@/types/event";
import { toast } from "sonner";
import ApiClient from "@/service/ApiService";
import SessionCard from "./SessionCard";
import TicketCard from "./TicketCard";
import { useEventEnrollmentMeta } from "./useEventEnrollmentMeta";
import EventTicketPass from "./EventTicketPass";
import SeeMore from "@/components/reusableComponents/SeeMore";
import separator from "@/components/Utils/separator";
import CountdownTimer from "./CountdownTimer";
import { useDispatch, useSelector } from "react-redux";
import { RootState, AppDispatch } from "@/store/store";
import { updateUser } from "@/store/authSlice";
import CompleteProfileModal from "./CompleteProfileModal";
import { getAuthToken } from "@/utils/cookies";

const apiClient = new ApiClient();
const DEFAULT_CALLBACK_URL =
  process.env.NEXT_PUBLIC_CALLBACK_URL || "https://dev.hanil.life";

const resolveDefaultCallbackUrl = () => {
  if (typeof window === "undefined") {
    return DEFAULT_CALLBACK_URL;
  }

  const { hostname, href } = window.location;
  const isLocalHost =
    hostname === "localhost" ||
    hostname === "127.0.0.1" ||
    hostname.endsWith(".local");

  return isLocalHost ? DEFAULT_CALLBACK_URL : href;
};

const getTicketPayableAmount = (ticket?: EventTicket) => {
  if (!ticket) return 0;
  return typeof ticket.discountedPrice === "number"
    ? ticket.discountedPrice
    : ticket.price;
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

export default function MainContentMobile({
  event,
  className,
  onSectionVisibilityChange,
}: {
  event?: Event;
  className?: string;
  onSectionVisibilityChange?: (sectionId: string, isVisible: boolean) => void;
}) {
  const [sessions, setSessions] = useState<EventSession[]>();
  const [tickets, setTickets] = useState<EventTicket[]>();
  const [selectedTicket, setSelectedTicket] = useState<EventTicket>();
  const [isEnrolling, setIsEnrolling] = useState(false);
  const [isVerifyingPayment, setIsVerifyingPayment] = useState(false);
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [pendingEnroll, setPendingEnroll] = useState(false);
  const [discountCode, setDiscountCode] = useState("");
  const [appliedDiscount, setAppliedDiscount] = useState<{
    code: string;
    discount?: string;
  } | null>(null);
  const [isApplyingDiscount, setIsApplyingDiscount] = useState(false);
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const dispatch = useDispatch<AppDispatch>();
  const user = useSelector((state: RootState) => state.auth.user);
  const { enrollmentMeta, enrollmentLoading } = useEventEnrollmentMeta(
    event,
    user?._id,
  );

  const activeTickets = useMemo(() => {
    return tickets ?? [];
  }, [tickets]);

  const hasActiveTickets = activeTickets.length > 0;
  const shouldShowTickets = hasActiveTickets || !!event?.isEnrolled;
  const hasSessions = (sessions?.length ?? 0) > 0;
  const hasDescription = (event?.description ?? "").trim().length > 0;

  useEffect(() => {
    if (event?.isEnrolled) return;
    if (selectedTicket) return;
    if (activeTickets.length !== 1) return;

    const onlyTicket = activeTickets[0];
    if (onlyTicket?.status !== "active") return;

    setSelectedTicket(onlyTicket);
  }, [activeTickets, event?.isEnrolled, selectedTicket]);
  const userInstructorId = user?.instructorID?._id;
  const eventInstructorIds = useMemo(() => {
    if (!event?.instructors?.length) return [];
    return event.instructors.map((instructor) => instructor.instructorID._id);
  }, [event?.instructors]);
  const isEventInstructor = useMemo(() => {
    if (!userInstructorId) return false;
    return eventInstructorIds.includes(userInstructorId);
  }, [eventInstructorIds, userInstructorId]);

  const callbackUrl = useMemo(() => {
    const rawCallback = searchParams?.get("callbackUrl");

    if (rawCallback) {
      try {
        return decodeURIComponent(rawCallback);
      } catch {
        return rawCallback;
      }
    }

    return resolveDefaultCallbackUrl();
  }, [searchParams]);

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

  useEffect(() => {
    onSectionVisibilityChange?.("tickets", shouldShowTickets);
  }, [onSectionVisibilityChange, shouldShowTickets]);

  useEffect(() => {
    onSectionVisibilityChange?.("sessions", hasSessions);
  }, [hasSessions, onSectionVisibilityChange]);

  useEffect(() => {
    onSectionVisibilityChange?.("description", hasDescription);
  }, [hasDescription, onSectionVisibilityChange]);

  const enrollButtonLabel = useMemo(() => {
    if (!selectedTicket) return "بلیت موردنظر را انتخاب کنید";

    const payableAmount = getTicketPayableAmount(selectedTicket);

    if (payableAmount === 0) return "ثبت نام (رایگان)";
    return `ثبت نام (${separator(payableAmount)} تومان)`;
  }, [selectedTicket]);

  const isEnrollDisabled =
    !selectedTicket || isEnrolling || !!event?.isEnrolled || isVerifyingPayment;

  const isDiscountInputDisabled = isApplyingDiscount || !!appliedDiscount;

  useEffect(() => {
    const status = searchParams?.get("Status");
    const authority = searchParams?.get("Authority");

    if (!status || !authority || isVerifyingPayment) return;

    const verifyPayment = async () => {
      setIsVerifyingPayment(true);

      try {
        await apiClient.get("event-payments/verify", {
          status,
          authority,
        });

        if (status?.toLowerCase() === "ok") {
          toast.success("پرداخت با موفقیت تأیید شد");
        } else {
          toast.error("وضعیت پرداخت نامعتبر است");
        }
      } catch (error: any) {
        return error;
      } finally {
        const params = new URLSearchParams(searchParams.toString());
        params.delete("Status");
        params.delete("Authority");

        const newSearch = params.toString();

        router.replace(
          newSearch ? `${pathname}?${newSearch}` : pathname || "",
          { scroll: false },
        );

        setIsVerifyingPayment(false);
      }
    };

    verifyPayment();
  }, [isVerifyingPayment, pathname, router, searchParams]);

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

      if (payableAmount === 0) {
        await apiClient.post("event-enrolls/free", requestBody);

        toast.success("ثبت‌نام با موفقیت انجام شد");
        if (typeof window !== "undefined") {
          window.location.reload();
        }
        return;
      }

      const enrollRequestBody: {
        ticketID: string;
        callbackUrl: string;
        code?: string;
      } = {
        ticketID: selectedTicket._id,
        callbackUrl: callbackUrl || resolveDefaultCallbackUrl(),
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
  }, [callbackUrl, event, selectedTicket, appliedDiscount]);

  const handleEnroll = () => {
    if (!selectedTicket) {
      toast.error("لطفاً ابتدا یک بلیت را انتخاب کنید");
      return;
    }

    // Check if user is authenticated
    const authToken = getAuthToken();
    if (!authToken) {
      // User is not logged in, redirect to login page
      router.push("/login?redirect=" + encodeURIComponent(pathname || ""));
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

  const resolveSessionLink = (link?: string) => {
    if (!link) return null;

    try {
      const url = new URL(link);
      return url.toString();
    } catch {
      if (link.startsWith("//")) {
        return `https:${link}`;
      }

      if (link.startsWith("/")) {
        return link;
      }

      return `https://${link}`;
    }
  };

  const handleJoinSession = () => {
    const targetLink = resolveSessionLink(event?.nextSessionLink);

    if (!targetLink) {
      toast.error("لینک جلسه در دسترس نیست");
      return;
    }

    window.location.href = targetLink;
  };

  if (!event) return null;
  return (
    <div className={`flex flex-col ${className}`}>
      <div id="tickets">
        {event.isEnrolled && enrollmentMeta ? (
          (() => {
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
          })()
        ) : (
          <MainContentCard title="بلیت‌های رویداد" className="p-4 font-medium">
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
            {hasActiveTickets && !event.isEnrolled && (
              <div className="mt-4 flex flex-col gap-2 text-sm font-medium">
                <div
                  className={`w-full flex items-center gap-3 rounded-md px-3 py-1 ${
                    isDiscountInputDisabled
                      ? "bg-surface-Background text-content-Disabled cursor-not-allowed"
                      : "bg-white border border-border-Secondary"
                  }`}
                >
                  <input
                    type="text"
                    placeholder="کد تخفیف خود را وارد کنید"
                    className={`w-full border-none text-base focus:outline-none text-xs font-medium text-content-Disabled py-2 ${
                      isDiscountInputDisabled
                        ? "bg-surface-Background text-content-Disabled placeholder:text-content-Disabled"
                        : "bg-transparent"
                    }`}
                    value={discountCode}
                    onChange={(event) => setDiscountCode(event.target.value)}
                    disabled={isDiscountInputDisabled}
                  />
                  {!isDiscountInputDisabled && (
                    <button
                      type="button"
                      className="py-2 text-xs font-medium text-Primary-6 transition"
                      onClick={handleApplyDiscount}
                      disabled={!discountCode.trim() || isApplyingDiscount}
                    >
                      {isApplyingDiscount ? "در حال اعمال..." : "اعمال"}
                    </button>
                  )}
                </div>
                {appliedDiscount && (
                  <div className="flex items-center justify-between gap-3 rounded-lg bg-surface-Background px-3 py-2.5">
                    <span className="font-medium text-content-Primary text-xs">{` ${appliedDiscount.code}`}</span>
                    {appliedDiscount.discount && (
                      <span className="text-xs font-medium text-content-Primary">
                        {appliedDiscount.discount}
                      </span>
                    )}
                    <button
                      type="button"
                      className="text-xs font-medium text-content-Negative"
                      onClick={handleRemoveDiscount}
                    >
                      حذف
                    </button>
                  </div>
                )}
              </div>
            )}
          </MainContentCard>
        )}
      </div>
      <div id="sessions">
        <MainContentCard
          title="جلسه‌های رویداد"
          className="p-4 mt-4 font-medium rounded-b-none"
        >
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
      <div id="description" className="w-full bg-surface-Primary">
        <div className="w-full p-4 rounded-t-2xl bg-background">
          <h5 className="text-content-Primary font-medium text-lg pb-3 border-b border-[#dfdfdf]">
            توضیحات رویداد
          </h5>
          <SeeMore text={event?.description || ""} />
        </div>
      </div>
      {event.isEnrolled ? (
        event.remainingTime && event.remainingTime > 0 ? (
          // remove countDownTimerProps
          <></>
        ) : event.nextSessionLink ? (
          <div className="fixed inset-x-0 bottom-[60px] z-10 border-t border-[#dfdfdf] bg-white px-4 py-2 ">
            <button
              className="w-full rounded-lg bg-Primary-6 py-3 text-white font-semibold transition "
              onClick={handleJoinSession}
            >
              ورود به جلسه
            </button>
          </div>
        ) : null
      ) : (
        hasActiveTickets &&
        !isEventInstructor && (
          <div className="fixed inset-x-0 bottom-[60px] z-10 border-t border-[#dfdfdf] bg-white px-4 py-2 ">
            <button
              className="w-full rounded-lg bg-Primary-6 py-3 text-white font-semibold transition "
              onClick={handleEnroll}
              disabled={isEnrollDisabled}
            >
              {isEnrolling ? "در حال پردازش..." : enrollButtonLabel}
            </button>
          </div>
        )
      )}
      <CompleteProfileModal
        isOpen={showProfileModal}
        onClose={handleProfileModalClose}
        user={user}
        onCompleted={handleProfileCompleted}
      />
    </div>
  );
}
/**
 * TODO:
 * 1- Implement the remaining tickets count so that it updates live.
 * 2- add inPresence type for sessions, add the accardion
 */
