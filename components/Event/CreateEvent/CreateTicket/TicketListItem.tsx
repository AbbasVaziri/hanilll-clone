"use client";

import React, { useState } from "react";
import { EventTicket } from "@/types/event";
import moment from "jalali-moment";
import Edit from "@/components/icons/Events/Edit";
import ArrowDown from "@/components/icons/Events/ArrowDown";
import JustifyLeft from "@/components/icons/Events/JustifyLeft";
import TrashIcon from "@/components/icons/TrashIcon";
import TrashIcon4 from "@/components/icons/TrashIcon4";
import Modal from "@/components/reusableComponents/Modal";
import ButtonForm from "@/components/reusableComponents/Button";
import { useIsDesktop } from "@/components/hooks/useIsDesktop";
import DetailsList, {
  DetailsFieldConfig,
} from "@/components/Event/CreateEvent/DetailsList";

interface TicketListItemProps {
  ticket: EventTicket;
  onEdit?: (ticket: EventTicket) => void;
  onDelete?: (ticketId: string) => void;
  index: number;
}

export default function TicketListItem({
  ticket,
  onEdit,
  onDelete,
  index,
}: TicketListItemProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const isDesktop = useIsDesktop();

  const formatDate = (timestamp: number | undefined) => {
    if (!timestamp) return "تاریخ نامشخص";
    const timestampMs =
      timestamp.toString().length === 10 ? timestamp * 1000 : timestamp;
    return moment(timestampMs).locale("fa").format("dddd DD MMMM YYYY");
  };

  const formatTime = (time: string | undefined) => {
    if (!time) return "نامشخص";
    const persianToEnglish = (str: string) => {
      const persianDigits = ["۰", "۱", "۲", "۳", "۴", "۵", "۶", "۷", "۸", "۹"];
      const englishDigits = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"];
      let result = str;
      for (let i = 0; i < persianDigits.length; i++) {
        result = result.replace(
          new RegExp(persianDigits[i], "g"),
          englishDigits[i],
        );
      }
      return result;
    };

    const englishTime = persianToEnglish(time);
    const timeNum = parseInt(englishTime);
    if (!isNaN(timeNum) && englishTime === timeNum.toString()) {
      return `${timeNum}:۰۰`;
    }
    return time;
  };

  const formatPrice = (price: number | undefined) => {
    if (!price) return "رایگان";
    return new Intl.NumberFormat("fa-IR").format(price) + " تومان";
  };

  const formatGiftCourses = (courses: any[] | undefined) => {
    if (!courses || courses.length === 0) return "ندارد";
    return courses.map((course) => course.title).join("، ");
  };

  const handleEdit = () => {
    if (onEdit) {
      onEdit(ticket);
    }
  };

  const handleDeleteClick = () => {
    setIsModalOpen(true);
  };

  const handleDeleteConfirm = () => {
    if (onDelete) {
      onDelete(ticket._id);
      setIsModalOpen(false);
    }
  };

  const handleToggleDetails = () => {
    setIsExpanded(!isExpanded);
  };

  return (
    <div>
      <div className="bg-surface-Secondary rounded-lg my-6 mx-4  lg:my-4 lg:mx-8 ">
        {isDesktop ? (
          <div className="flex items-center justify-between px-4 pt-4 pb-6">
            <div className="flex items-center gap-2">
              <JustifyLeft />
              <h3 className="text-right text-base font-medium text-gray-900">
                {ticket.title || `عنوان بلیت ${index + 1}`}
              </h3>
            </div>

            <div className="flex items-center gap-6">
              <button
                type="button"
                onClick={handleEdit}
                className="flex items-center gap-1 text-surface-Accent text-sm font-medium"
              >
                <Edit />

                <span>ویرایش</span>
              </button>
              <button
                type="button"
                onClick={handleDeleteClick}
                className="flex items-center gap-1 text-content-Negative text-sm font-medium"
              >
                <TrashIcon />
                <span>حذف</span>
              </button>

              <button
                type="button"
                onClick={handleToggleDetails}
                className="flex items-center gap-1 text-content-Primary text-sm font-medium"
              >
                <span>جزییات</span>
                <button
                  className={`transition-transform duration-300 ${
                    isExpanded ? "rotate-180" : "rotate-0"
                  }`}
                >
                  <ArrowDown />
                </button>
              </button>
            </div>
          </div>
        ) : (
          <div className="px-4 pt-4 pb-6">
            <div className="flex items-center gap-2 mb-4">
              <JustifyLeft />
              <h3 className="text-right text-base font-medium text-gray-900">
                {ticket.title || `عنوان بلیت ${index + 1}`}
              </h3>
            </div>

            <div className="flex  gap-6 justify-between">
              <div className="flex items-right gap-4">
                <button
                  type="button"
                  onClick={handleEdit}
                  className="flex items-center gap-1 text-surface-Accent text-sm font-medium"
                >
                  <Edit />

                  <span>ویرایش</span>
                </button>
                <button
                  type="button"
                  onClick={handleDeleteClick}
                  className="flex items-center gap-1 text-content-Negative text-sm font-medium"
                >
                  <TrashIcon />
                  <span>حذف</span>
                </button>
              </div>

              <button
                type="button"
                onClick={handleToggleDetails}
                className="flex items-center gap-1 text-content-Primary text-sm font-medium"
              >
                <span>جزییات</span>
                <button
                  className={`transition-transform duration-300 ${
                    isExpanded ? "rotate-180" : "rotate-0"
                  }`}
                >
                  <ArrowDown />
                </button>
              </button>
            </div>
          </div>
        )}

        {isExpanded && (
          <div className="px-11 pb-4">
            <DetailsList<EventTicket>
              data={ticket}
              fields={[
                {
                  key: "title",
                  label: "عنوان بلیت",
                  formatter: (value) => value || `عنوان بلیت ${index + 1}`,
                } as DetailsFieldConfig<EventTicket>,
                {
                  key: "startTime",
                  label: "زمان شروع",
                  formatter: (_value, data) =>
                    data.startTime
                      ? `${formatDate(data.startTime)} - ${(() => {
                          const timestampMs =
                            data.startTime.toString().length === 10
                              ? data.startTime * 1000
                              : data.startTime;
                          const date = new Date(timestampMs);
                          const hours = date
                            .getHours()
                            .toString()
                            .padStart(2, "0");
                          const minutes = date
                            .getMinutes()
                            .toString()
                            .padStart(2, "0");
                          return `${hours}:${minutes}`;
                        })()}`
                      : "نامشخص",
                } as DetailsFieldConfig<EventTicket>,
                {
                  key: "finishTime",
                  label: "زمان پایان",
                  formatter: (_value, data) =>
                    data.finishTime
                      ? `${formatDate(data.finishTime)} - ${(() => {
                          const timestampMs =
                            data.finishTime.toString().length === 10
                              ? data.finishTime * 1000
                              : data.finishTime;
                          const date = new Date(timestampMs);
                          const hours = date
                            .getHours()
                            .toString()
                            .padStart(2, "0");
                          const minutes = date
                            .getMinutes()
                            .toString()
                            .padStart(2, "0");
                          return `${hours}:${minutes}`;
                        })()}`
                      : "نامشخص",
                } as DetailsFieldConfig<EventTicket>,
                {
                  key: "count",
                  label: "تعداد بلیت",
                  formatter: (value) =>
                    value
                      ? new Intl.NumberFormat("fa-IR").format(value)
                      : "نامشخص",
                } as DetailsFieldConfig<EventTicket>,
                {
                  key: "price",
                  label: "قیمت",
                  formatter: (value) => formatPrice(value),
                } as DetailsFieldConfig<EventTicket>,
                {
                  key: "giftCourses",
                  label: "دوره همراه",
                  formatter: (_value, data) =>
                    formatGiftCourses(data.giftCourses),
                } as DetailsFieldConfig<EventTicket>,
                {
                  key: "description",
                  label: "توضیحات",
                  formatter: (value) => value || "ندارد",
                } as DetailsFieldConfig<EventTicket>,
              ]}
            />
          </div>
        )}
      </div>
      <Modal
        open={isModalOpen}
        onOpenChange={setIsModalOpen}
        title="حذف بلیت"
        width="xs"
        dialogHeaderClass="justify-center"
        dialogTitleClass="font-normal leading-relaxed"
        closeIconClass="!right-4 !left-auto"
        className="rounded-2xl"
      >
        <div className="flex flex-col gap-4">
          <div className="text-sm text-Neutral-11 text-center leading-relaxed">
            مطمئنی میخوای بلیت &nbsp;
            <span className="underline underline-offset-4">
              {ticket.title || `عنوان بلیت ${index + 1}`}
            </span>
            &nbsp; را حذف کنی؟
          </div>
          <div className="flex gap-4">
            <ButtonForm
              type="primary"
              text="حذف"
              className="w-1/2 flex justify-center items-center gap-2"
              onClick={handleDeleteConfirm}
              icon={<TrashIcon4 />}
            />
            <ButtonForm
              type="border"
              text="انصراف"
              className="w-1/2 flex justify-center items-center"
              onClick={() => setIsModalOpen(false)}
            />
          </div>
        </div>
      </Modal>
    </div>
  );
}
