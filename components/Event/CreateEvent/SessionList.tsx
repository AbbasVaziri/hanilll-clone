"use client";

import React, { useEffect, useState } from "react";
import { toast } from "sonner";
import { EventSession, SessionsResponse } from "@/types/event";
import ApiClient from "@/service/ApiService";
import ButtonForm from "@/components/reusableComponents/Button";
import EmptySession from "@/components/icons/EmptySession";
import Plus from "@/components/icons/Events/Plus";
import SessionListItem from "./SessionListItem";

interface SessionListProps {
  eventID: string;
  onEdit?: (session: EventSession) => void;
  onDelete?: (sessionId: string) => void;
  onSessionDeleted?: () => void;
  onCreate?: () => void;
  onSessionsLoaded?: (count: number) => void;
}

const apiClient = new ApiClient();

export default function SessionList({
  eventID,
  onEdit,
  onDelete,
  onSessionDeleted,
  onCreate,
  onSessionsLoaded,
}: SessionListProps) {
  const [sessions, setSessions] = useState<EventSession[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const fetchSessions = async () => {
    if (!eventID) {
      setIsLoading(false);
      return;
    }

    try {
      setIsLoading(true);
      const response = await apiClient.get<SessionsResponse>(
        `sessions?eventID=${eventID}&sort=createdAt`,
      );
      const sessionsData = response?.data?.data?.sessions || [];
      setSessions(sessionsData);
      if (onSessionsLoaded) {
        onSessionsLoaded(sessionsData.length);
      }
    } catch (error: any) {
      console.error("Error fetching sessions:", error);
      // toast.error("خطا در دریافت لیست جلسات");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchSessions();
  }, [eventID]);

  const handleDelete = async (sessionId: string) => {
    try {
      const response = await apiClient.delete(`sessions/${sessionId}`);

      if (response && (response.status === 200 || response.status === 204)) {
        toast.success("جلسه با موفقیت حذف شد");
        await fetchSessions();
        if (onSessionDeleted) {
          onSessionDeleted();
        }
      }
      // else {
      //   throw new Error("خطا در حذف جلسه");
      // }
    } catch (error: any) {
      // toast.error(error?.message || "خطا در حذف جلسه. لطفا دوباره تلاش کنید.");
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-8">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-Primary-6"></div>
      </div>
    );
  }

  if (sessions.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center gap-6 rounded-2xl bg-surface-Base px-6 py-12 text-center">
        <div className="flex justify-center">
          <EmptySession />
        </div>
        <div className="text-base font-medium text-gray-700">
          هنوز جلسه‌ای ایجاد نکرده‌اید.
        </div>
        {onCreate && (
          <ButtonForm
            icon={<Plus />}
            type="primary"
            text="ایجاد جلسه"
            onClick={onCreate}
            className="flex items-center justify-center gap-1.5 !px-6 !py-2"
          />
        )}
      </div>
    );
  }

  return (
    <div className="mt-4 space-y-6">
      {sessions.map((session, index) => (
        <SessionListItem
          key={session._id}
          session={session}
          index={index}
          onEdit={onEdit}
          onDelete={onDelete || handleDelete}
        />
      ))}
    </div>
  );
}
