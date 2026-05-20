"use client";

import ApiClient from "@/service/ApiService";
import { Event } from "@/types/event";
import { useEffect, useState } from "react";

export type EventEnrollmentMeta = {
  enrollId: string;
  enrollmentDate: number;
  purchasedTicketId?: string;
};

type ApiEnroll = {
  _id: string;
  enrollmentDate?: number;
  createdAt?: number;
  ticketID?: string | { _id: string };
  eventID?: string | { _id: string };
};

type EventEnrollsApi = {
  data?: {
    eventEnrolls?: ApiEnroll[];
  };
};

function eventIdFromEnroll(enroll: ApiEnroll): string | undefined {
  const raw = enroll.eventID;
  if (!raw) return undefined;
  if (typeof raw === "object") return raw._id;
  return raw;
}

export function useEventEnrollmentMeta(event?: Event, userId?: string) {
  const [meta, setMeta] = useState<EventEnrollmentMeta | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!event?.isEnrolled || !event._id || !userId) {
      setMeta(null);
      setLoading(false);
      return;
    }

    let cancelled = false;
    setLoading(true);

    (async () => {
      try {
        const apiClient = new ApiClient();
        const res = await apiClient.get<EventEnrollsApi>(
          `event-enrolls?userID=${userId}&limit=80&open[eventID]&open[ticketID]`,
        );
        const list = res?.data?.data?.eventEnrolls ?? [];
        const enroll = list.find((row) => eventIdFromEnroll(row) === event._id);

        if (cancelled) return;

        if (enroll?._id) {
          const tid =
            typeof enroll.ticketID === "object" && enroll.ticketID
              ? enroll.ticketID._id
              : enroll.ticketID;
          setMeta({
            enrollId: enroll._id,
            enrollmentDate:
              enroll.enrollmentDate ?? enroll.createdAt ?? Date.now(),
            purchasedTicketId: tid ? String(tid) : undefined,
          });
        } else {
          setMeta(null);
        }
      } catch {
        if (!cancelled) setMeta(null);
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [event?._id, event?.isEnrolled, userId]);

  return { enrollmentMeta: meta, enrollmentLoading: loading };
}
