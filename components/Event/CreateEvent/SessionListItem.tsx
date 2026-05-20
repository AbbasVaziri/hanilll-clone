"use client";

import React, { useState } from "react";
import { EventSession } from "@/types/event";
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

interface SessionListItemProps {
  session: EventSession;
  onEdit?: (session: EventSession) => void;
  onDelete?: (sessionId: string) => void;
  index: number;
}

export default function SessionListItem({
  session,
  onEdit,
  onDelete,
  index,
}: SessionListItemProps) {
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

  const handleEdit = () => {
    if (onEdit) {
      onEdit(session);
    }
  };

  const handleDeleteClick = () => {
    setIsModalOpen(true);
  };

  const handleDeleteConfirm = () => {
    if (onDelete) {
      onDelete(session._id);
      setIsModalOpen(false);
    }
  };

  const handleToggleDetails = () => {
    setIsExpanded(!isExpanded);
  };

  return (
    <div>
      <div className="bg-surface-Secondary rounded-lg  mx-4  lg:my-4 lg:mx-8 ">
        {isDesktop ? (
          <div className="flex items-center justify-between px-4 pt-4 pb-6">
            <div className="flex items-center gap-2">
              <JustifyLeft />
              <h3 className="text-right text-base font-medium text-gray-900">
                {session.title || `عنوان جلسه ${index + 1}`}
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
                aria-expanded={isExpanded}
              >
                <span>جزییات</span>
                <span
                  className={`transition-transform duration-200 ${isExpanded ? "rotate-180" : ""}`}
                >
                  <ArrowDown />
                </span>
              </button>
            </div>
          </div>
        ) : (
          <div
            className={`px-4 pt-4 pb-3 ${isExpanded ? "border-b border-border-Secondary" : ""}`}
          >
            <div className="flex items-center gap-2 mb-6">
              <JustifyLeft />
              <h3 className="text-right text-sm font-medium text-gray-900">
                {session.title || `عنوان جلسه ${index + 1}`}
              </h3>
            </div>

            <div className="flex  gap-6 justify-between">
              <div className="flex items-right gap-4">
                <button
                  type="button"
                  onClick={handleEdit}
                  className="flex items-center gap-1 text-surface-Accent text-xs font-medium"
                >
                  <Edit />

                  <span>ویرایش</span>
                </button>
                <button
                  type="button"
                  onClick={handleDeleteClick}
                  className="flex items-center gap-1 text-content-Negative text-xs font-medium"
                >
                  <TrashIcon />
                  <span>حذف</span>
                </button>
              </div>

              <button
                type="button"
                onClick={handleToggleDetails}
                className="flex items-center gap-1 text-content-Primary text-xs font-medium"
                aria-expanded={isExpanded}
              >
                <span>جزییات</span>
                <span
                  className={`transition-transform duration-200 ${isExpanded ? "rotate-180" : ""}`}
                >
                  <ArrowDown />
                </span>
              </button>
            </div>
          </div>
        )}

        {isExpanded && (
          <DetailsList<EventSession>
            data={session}
            containerClassName="flex flex-col"
            rowClassName="grid grid-cols-[100px_1fr] md:grid-cols-[250px_1fr] items-center py-4 px-4 lg:px-11 border-b border-border-Secondary last:border-b-0"
            fields={[
              {
                key: "title",
                label: "عنوان جلسه",
                formatter: (value) => value || `عنوان جلسه ${index + 1}`,
              } as DetailsFieldConfig<EventSession>,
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
              } as DetailsFieldConfig<EventSession>,
              {
                key: "endTime",
                label: "زمان پایان",
                formatter: (_value, data) =>
                  data.startTime && data.endTime
                    ? `${formatDate(data.startTime)} - ${(() => {
                        const timestampMs =
                          data.endTime.toString().length === 10
                            ? data.endTime * 1000
                            : data.endTime;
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
              } as DetailsFieldConfig<EventSession>,
              ...(session.holdingType === "online"
                ? ([
                    {
                      key: "platformTitle",
                      label: "پلتفرم",
                      visible: (data) => Boolean(data.platformTitle),
                    } as DetailsFieldConfig<EventSession>,
                  ] as DetailsFieldConfig<EventSession>[])
                : ([
                    {
                      key: "address",
                      label: "محل برگزاری",
                      formatter: (_value, data) =>
                        (() => {
                          const address: any = (data as any).address;
                          if (!address) return "نامشخص";
                          if (Array.isArray(address)) {
                            const first = address[0];
                            return first?.locationTitle || "بدون عنوان";
                          }
                          return address.locationTitle || "بدون عنوان";
                        })(),
                    } as DetailsFieldConfig<EventSession>,
                  ] as DetailsFieldConfig<EventSession>[])),
            ]}
          />
        )}
      </div>
      <Modal
        open={isModalOpen}
        onOpenChange={setIsModalOpen}
        title="حذف جلسه"
        width="xs"
        dialogHeaderClass="justify-center"
        dialogTitleClass="font-normal leading-relaxed"
        closeIconClass="!right-4 !left-auto"
        className="rounded-2xl"
      >
        <div className="flex flex-col gap-4">
          <div className="text-sm text-Neutral-11 text-center leading-relaxed">
            مطمئنی میخوای جلسه &nbsp;
            <span className="underline underline-offset-4">
              {session.title || `عنوان جلسه ${index + 1}`}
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
