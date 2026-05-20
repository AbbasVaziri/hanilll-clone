"use client";

import React, { useEffect, useState } from "react";
import { toast } from "sonner";
import { EventTicket, TicketsResponse } from "@/types/event";
import ApiClient from "@/service/ApiService";
import ButtonForm from "@/components/reusableComponents/Button";
import NoItems from "@/components/icons/NoItems";
import Plus from "@/components/icons/Events/Plus";
import TicketListItem from "./TicketListItem";

interface TicketsListProps {
  eventID: string;
  onEdit?: (ticket: EventTicket) => void;
  onDelete?: (ticketId: string) => void;
  onTicketDeleted?: () => void;
  onCreate?: () => void;
  onTicketsLoaded?: (count: number) => void;
}

const apiClient = new ApiClient();

export default function TicketsList({
  eventID,
  onEdit,
  onDelete,
  onTicketDeleted,
  onCreate,
  onTicketsLoaded,
}: TicketsListProps) {
  const [tickets, setTickets] = useState<EventTicket[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const fetchTickets = async () => {
    if (!eventID) {
      setIsLoading(false);
      return;
    }

    try {
      setIsLoading(true);
      const response = await apiClient.get<TicketsResponse>(
        `tickets?eventID=${eventID}&sort=createdAt`,
        {},
        {},
        false,
      );
      const ticketsData = response?.data?.data?.tickets || [];
      setTickets(ticketsData);
      if (onTicketsLoaded) {
        onTicketsLoaded(ticketsData.length);
      }
    } catch (error: any) {
      console.error("Error fetching tickets:", error);
      toast.error("خطا در دریافت لیست بلیت‌ها");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchTickets();
  }, [eventID]);

  const handleDelete = async (ticketId: string) => {
    try {
      const response = await apiClient.delete(
        `tickets/${ticketId}`,
        {},
        {},
        false,
      );

      if (response && (response.status === 200 || response.status === 204)) {
        toast.success("بلیت با موفقیت حذف شد");
        await fetchTickets();
        if (onTicketDeleted) {
          onTicketDeleted();
        }
      } else {
        throw new Error("خطا در حذف بلیت");
      }
    } catch (error: any) {
      toast.error(error?.message || "خطا در حذف بلیت. لطفا دوباره تلاش کنید.");
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-8">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-Primary-6"></div>
      </div>
    );
  }

  if (tickets.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center gap-6 rounded-2xl bg-surface-Base px-6 py-12 text-center">
        <div className="flex justify-center">
          <NoItems />
        </div>
        <div className="text-base font-medium text-gray-700">
          هنوز بلیتی ایجاد نکرده‌اید.
        </div>
        {onCreate && (
          <ButtonForm
            icon={<Plus />}
            type="primary"
            text="ایجاد بلیت"
            onClick={onCreate}
            className="flex items-center justify-center gap-1.5 !px-6 !py-2"
          />
        )}
      </div>
    );
  }

  return (
    <div className="mt-6 space-y-4">
      {tickets.map((ticket, index) => (
        <TicketListItem
          key={ticket._id}
          ticket={ticket}
          index={index}
          onEdit={onEdit}
          onDelete={onDelete || handleDelete}
        />
      ))}
    </div>
  );
}
