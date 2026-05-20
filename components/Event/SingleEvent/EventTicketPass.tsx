"use client";

import { cn } from "@/lib/utils";
import { User } from "@/types/Auth";
import { Event, EventTicket } from "@/types/event";
import { Clock, Download } from "lucide-react";
import moment from "jalali-moment";
import QRCode from "react-qr-code";
import { useCallback, useRef, useState } from "react";
import { toast } from "sonner";
import type { EventEnrollmentMeta } from "./useEventEnrollmentMeta";
import Location from "@/components/icons/Location";
import UserIcon2 from "@/components/icons/UserIcon2";
import HanilIconTicket from "@/components/icons/Platform/HanilIconTicket";

type Props = {
  event: Event;
  ticket: EventTicket;
  meta: EventEnrollmentMeta;
  user: User | null;
  className?: string;
};

const normalizeTimestamp = (timestamp?: number) => {
  if (typeof timestamp !== "number" || Number.isNaN(timestamp)) return null;
  const str = timestamp.toString();
  if (str.length === 10) return timestamp * 1000;
  if (str.length === 13) return timestamp;
  if (timestamp > 0 && timestamp < 1e12) return timestamp * 1000;
  if (timestamp > 0) return timestamp;
  return null;
};

export default function EventTicketPass({
  event,
  ticket,
  meta,
  user,
  className,
}: Props) {
  const [saving, setSaving] = useState(false);
  const mobileCardRef = useRef<HTMLDivElement>(null);
  const desktopCardRef = useRef<HTMLDivElement>(null);

  const buyerName =
    user?.displayName?.trim() ||
    [user?.name, user?.lastName].filter(Boolean).join(" ").trim() ||
    "خریدار";
  const buyerPhone = user?.phoneNumber ?? "";

  const formatJDate = (ts?: number) => {
    const n = normalizeTimestamp(ts);
    if (!n) return "نامشخص";
    const d = moment(n);
    return d.isValid() ? d.locale("fa").format("jYYYY/jMM/jDD") : "نامشخص";
  };

  const formatDateLine = () => {
    const ds = normalizeTimestamp(event.startTime);
    if (!ds) return "نامشخص";
    return moment(ds).locale("fa").format("dddd jYYYY/jMM/jDD");
  };

  const formatTimeLine = () => {
    const ds = normalizeTimestamp(event.startTime);
    const de = normalizeTimestamp(event.finishTime);
    if (!ds || !de) return null;
    const t1 = moment(ds).locale("fa").format("HH:mm");
    const t2 = moment(de).locale("fa").format("HH:mm");
    return `از ساعت: ${t1} تا ساعت ${t2}`;
  };

  const formatTimeRange = () => {
    const ds = normalizeTimestamp(event.startTime);
    const de = normalizeTimestamp(event.finishTime);
    if (!ds || !de) return "نامشخص";
    const dStr = moment(ds).locale("fa").format("dddd jYYYY/jMM/jDD");
    const t1 = moment(ds).locale("fa").format("HH:mm");
    const t2 = moment(de).locale("fa").format("HH:mm");
    return `${dStr} از ساعت: ${t1} تا ساعت ${t2}`;
  };

  const addressBlock =
    event.address?.find((a) => a.mainAddress) ?? event.address?.[0];
  const addressLine = addressBlock
    ? [addressBlock.province, addressBlock.city, addressBlock.detail]
        .filter(Boolean)
        .join("، ")
    : event.city && event.province
      ? `${event.province}، ${event.city}`
      : (event.locationTitle ?? "");

  const issueDateLabel = formatJDate(meta.enrollmentDate);

  const handleSave = useCallback(async () => {
    const element =
      window.innerWidth >= 768 ? desktopCardRef.current : mobileCardRef.current;

    if (!element) return;

    setSaving(true);

    try {
      const { toPng } = await import("html-to-image");

      const dataUrl = await toPng(element, {
        cacheBust: true,
        pixelRatio: 2,
        backgroundColor: "#ffffff",
        filter: (node) => {
          return !(
            node instanceof HTMLElement && node.dataset.exclude === "download"
          );
        },
      });

      const link = document.createElement("a");
      link.download = `bilite-${event.slug || event._id}.png`;
      link.href = dataUrl;
      link.click();

      toast.success("بلیت ذخیره شد");
    } catch (err) {
      console.error(err);
      toast.error("ذخیره تصویر بلیت ناموفق بود");
    } finally {
      setSaving(false);
    }
  }, [event.slug, event._id]);

  return (
    <div className={cn("w-full p-6 md:p-0", className)}>
      {/* ── Mobile layout (< md) ── */}
      <div
        ref={mobileCardRef}
        dir=""
        className="flex md:hidden flex-col w-full rounded-2xl bg-white border border-neutral-100 overflow-hidden"
      >
        <div className="flex flex-col gap-3 px-5 pt-4 pb-4">
          <h3 className="text-base font-bold text-neutral-900 text-center flex-1">
            {event.title}
          </h3>

          <div className="flex items-center justify-between gap-1 shrink-0">
            <div className="flex flex-col gap-0.5">
              <span className="text-[10px] text-neutral-400">برگزارکننده:</span>
              <div className="flex items-center gap-1.5">
                <HanilIconTicket />
              </div>
            </div>
            <span className="rounded-lg bg-green-100 px-4 py-1.5 text-xs font-semibold text-[#135200]">
              خریداری شده
            </span>
          </div>

          <div className="flex items-center justify-center gap-2 text-sm">
            <span className="text-neutral-500">خریدار:</span>
            <span className="font-semibold">{buyerName}</span>
            {buyerPhone && (
              <span className="text-neutral-600"> - {buyerPhone}</span>
            )}
          </div>

          <div className="flex items-center justify-center gap-3 flex-wrap text-xs">
            <span className="text-neutral-500">
              تاریخ صدور:{" "}
              <span className="text-neutral-700">{issueDateLabel}</span>
            </span>
            <span className="text-neutral-500">نوع بلیط:</span>
            <span className="rounded-lg bg-[#A5E6E3] px-2.5 py-0.5 font-medium text-neutral-700">
              عادی
            </span>
          </div>

          <div className="flex items-start gap-2 text-sm text-neutral-600">
            <Clock className="size-5 shrink-0 mt-0.5" color="gray" />
            <div className="flex flex-col gap-0.5">
              <span>{formatDateLine()}</span>
              {formatTimeLine() && <span>{formatTimeLine()}</span>}
            </div>
          </div>

          {addressLine && (
            <div className="flex items-start gap-2 text-sm text-neutral-600">
              <Location
                color="gray"
                height={20}
                width={20}
                className="shrink-0 mt-0.5"
              />
              <span className="text-right leading-relaxed">{addressLine}</span>
            </div>
          )}

          {event.instructors?.length > 0 && (
            <div className="flex items-start gap-2 text-sm text-neutral-600">
              <UserIcon2 />
              <div className="flex items-center gap-2 flex-wrap">
                {event.instructors.map((i, idx) => (
                  <span
                    key={i.instructorID._id}
                    className="font-medium text-neutral-700"
                  >
                    {i.instructorID.displayName}
                    {idx < event.instructors.length - 1 && " - "}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Dashed horizontal separator with notches */}
        <div className="relative flex items-center justify-center h-[1px] mx-0 my-1">
          <div className="absolute -right-[12px] top-1/2 -translate-y-1/2 h-10 w-10 rounded-l-full bg-[#f5f5f5] border border-neutral-100" />
          <div className="w-[75%] border border-dashed border-neutral-300" />
          <div className="absolute -left-[12px] top-1/2 -translate-y-1/2 h-10 w-10 rounded-r-full bg-[#f5f5f5] border border-neutral-100" />
        </div>

        {/* QR section */}
        <div className="flex flex-col items-center gap-2 px-5 py-5">
          <div className="rounded-lg bg-white p-1">
            <QRCode
              value={`${buyerName}|${buyerPhone}|"اسم رویداد" ${event.title}| اسم بلیط : ${ticket.title}`}
              size={160}
              level="M"
            />
          </div>
          <p className="text-[10px] text-neutral-400">شماره یکتای بلیت</p>
          <p className="text-[11px] font-semibold text-neutral-600 tracking-wide">
            {meta.enrollId}
          </p>
        </div>

        {/* Save button — excluded from image capture */}
        <button
          type="button"
          onClick={handleSave}
          disabled={saving}
          aria-label="ذخیره بلیت"
          data-exclude="download"
          className="mx-4 mb-4 flex items-center justify-center gap-2 rounded-xl bg-[#0FA3B3] py-3 text-sm font-bold text-white transition hover:brightness-110 disabled:opacity-60"
        >
          <Download className="size-5 shrink-0" strokeWidth={2} />
          <span>ذخیره بلیت</span>
        </button>
      </div>

      {/* ── Desktop layout (≥ md) ── */}
      <div className="hidden md:flex w-full items-stretch gap-3">
        <div
          dir="ltr"
          ref={desktopCardRef}
          className="flex flex-1 overflow-hidden rounded-2xl bg-white shadow border border-neutral-100"
        >
          {/* QR column */}
          <div className="flex shrink-0 flex-col items-center justify-center gap-2 px-5 py-5 w-[160px]">
            <div className="rounded-lg bg-white p-1">
              <QRCode
                value={`${buyerName}|${buyerPhone}|"اسم رویداد" ${event.title}| اسم بلیط : ${ticket.title}`}
                size={110}
                level="M"
              />
            </div>
            <p className="text-center text-[9px] text-neutral-400 leading-tight">
              شماره یکتای بلیت
            </p>
            <p className="break-all truncate text-center text-[10px] font-semibold tracking-wide text-neutral-600">
              {meta.enrollId}
            </p>
          </div>

          {/* Dashed vertical separator with notches */}
          <div className="relative flex shrink-0 flex-col items-center justify-center w-[1px] self-stretch">
            <div className="absolute -top-[10px] left-1/2 -translate-x-1/2 h-6 w-6 rounded-full bg-[#f5f5f5] border border-neutral-100" />
            <div className="h-4/6 w-px border border-dashed border-neutral-300" />
            <div className="absolute -bottom-[10px] left-1/2 -translate-x-1/2 h-6 w-6 rounded-full bg-[#f5f5f5] border border-neutral-100" />
          </div>

          {/* Main content */}
          <div className="flex min-w-0 flex-1 flex-col justify-center gap-3 px-5 py-5 pr-6">
            <div className="flex items-start justify-between gap-4">
              <div className="flex flex-col items-start gap-1 text-right">
                <span className="text-[10px] ml-4 text-neutral-400">
                  :برگزارکننده
                </span>
                <div className="flex items-center mr-2 gap-1.5">
                  <HanilIconTicket />
                </div>
              </div>

              <div className="flex flex-col items-end gap-1">
                <p className="text-sm">
                  <span className="text-neutral-500 ml-1">خریدار : </span>
                  <span className="font-semibold">{buyerName}</span>
                  {buyerPhone && <span> - {buyerPhone}</span>}
                </p>
                <div className="flex items-center gap-2">
                  <span className="rounded-lg bg-[#A5E6E3] px-2.5 py-0.5 text-xs font-medium text-neutral-700">
                    عادی
                  </span>
                  <span className="text-xs text-neutral-500">:نوع بلیط</span>
                  <span className="text-xs text-neutral-500">
                    تاریخ صدور:{" "}
                    <span className="text-neutral-700">{issueDateLabel}</span>
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-end gap-2">
              <span className="shrink-0 rounded-lg bg-green-100 px-3 p-2 text-xs font-semibold text-[#135200]">
                خریداری شده
              </span>
              <h3 className="text-base font-bold text-neutral-900">
                {event.title}
              </h3>
            </div>

            <div className="flex flex-col gap-1.5 text-xs text-neutral-600">
              <div className="flex items-center justify-end gap-2">
                <span>{formatTimeRange()}</span>
                <Location color="gray" height={20} width={20} />
              </div>

              {addressLine ? (
                <div className="flex items-center justify-end gap-2">
                  <span>{addressLine}</span>
                  <Clock className="size-[20px]" color="gray" />
                </div>
              ) : null}

              {event.instructors?.length > 0 && (
                <div className="flex items-center justify-end gap-2 flex-wrap">
                  {event.instructors.map((i, idx) => (
                    <div
                      key={i.instructorID._id}
                      className="flex items-center gap-1.5"
                    >
                      <span className="font-medium text-neutral-700">
                        {i.instructorID.displayName}
                        {idx < event.instructors.length - 1 && " - "}
                      </span>
                    </div>
                  ))}
                  <UserIcon2 />
                </div>
              )}
            </div>
          </div>

          <button
            type="button"
            onClick={handleSave}
            disabled={saving}
            aria-label="ذخیره بلیت"
            className="flex items-center flex-row-reverse justify-center gap-2 h-[168px] mt-4 mr-6 bg-[#0FA3B3] text-white rounded-xl py-2 transition hover:brightness-110 disabled:opacity-60 self-stretch"
            style={{ writingMode: "vertical-rl", minWidth: 44 }}
          >
            <Download className="size-5 shrink-0" strokeWidth={2} />
            <span className="text-[12px] font-bold rotate-180 tracking-wide">
              ذخیره بلیت
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
