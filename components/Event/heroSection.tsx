"use client";
import React, { useState, useEffect } from "react";
import moment from "jalali-moment";
import { Event } from "@/types/event";
import { Button } from "@/components/ui/button";
import Location from "@/components/icons/Location";
import Categories from "@/components/icons/Categories";
import VideoIcon from "@/components/icons/Events/VideoIcon";
import Image from "next/image";
import Price from "@/components/icons/Events/Price";
import Calender from "@/components/icons/Events/Calender";
import Bookmarks from "@/components/icons/Events/Bookmarks";
import VideoModal from "./VideoModal";
import ApiClient from "@/service/ApiService";
import { useToast } from "@/components/hooks/useToast";
import { getAuthToken } from "@/utils/cookies";
import Link from "next/link";

interface HeroSectionProps {
  event: Event;
  eventPrice?: number | string;
}

function HeroSection({ event, eventPrice }: HeroSectionProps) {
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);
  const [isBookmarked, setIsBookmarked] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const apiClient = new ApiClient();
  const { success: successToast, error: errorToast } = useToast();

  useEffect(() => {
    setIsBookmarked(event.isBookmarked || false);
  }, [event]);

  if (!event || !event._id) return null;

  const minimumPrice = eventPrice ?? null;
  const isFreeEvent = minimumPrice === 0 || minimumPrice === "0";

  const getHoldingTypeLabel = (holdingType?: Event["holdingType"]) => {
    switch (holdingType) {
      case "online":
        return "آنلاین";
      case "combined":
        return "حضوری و آنلاین";
      case "inPerson":
      default:
        return "حضوری";
    }
  };

  const getCalendarLocation = () => {
    const locationParts = [event.province, event.city]
      .filter(Boolean)
      .join(", ");

    switch (event.holdingType) {
      case "online":
        return "آنلاین";
      case "combined":
        return locationParts
          ? `حضوری و آنلاین (${locationParts})`
          : "حضوری و آنلاین";
      case "inPerson":
      default:
        return locationParts || "حضوری";
    }
  };

  const formatJalali = (unixSec?: number) => {
    if (!unixSec) return "";
    return moment(unixSec * 1000)
      .locale("fa")
      .format("dddd D MMMM YYYY [ساعت] HH:mm");
  };

  const formatDateForCalendar = (unixSec: number) => {
    return moment(unixSec * 1000).format("YYYYMMDDTHHmmssZ");
  };

  const addToGoogleCalendar = () => {
    const startDate = formatDateForCalendar(event.startTime);
    const endDate = formatDateForCalendar(event.finishTime);
    const googleCalendarUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(
      event.title,
    )}&dates=${startDate}/${endDate}&details=${encodeURIComponent(
      event.description,
    )}&location=${encodeURIComponent(getCalendarLocation())}`;
    window.open(googleCalendarUrl, "_blank");
  };

  const handleBookmarkToggle = async () => {
    setIsLoading(true);
    try {
      await apiClient.post("bookmarks", { eventID: event._id }, {}, false);
      successToast(
        isBookmarked
          ? "رویداد از نشان‌شده‌ها حذف شد"
          : "رویداد به نشان‌شده‌ها اضافه شد",
        { duration: 3000 },
      );
      setIsBookmarked(!isBookmarked);
    } catch {
      if (!getAuthToken()) errorToast("لطفاً ابتدا وارد شوید");
    } finally {
      setIsLoading(false);
    }
  };

  const formatPrice = (price: number | string): string => {
    if (typeof price !== "number") return price;
    return price.toLocaleString("fa-IR");
  };

  return (
    <div className="bg-surface-Accent text-white rounded-t-4xl xl:px-18 md:px-8 px-4 py-4 lg:py-10 lg:pb-18">
      <VideoModal
        open={isVideoModalOpen}
        onOpenChange={setIsVideoModalOpen}
        event={event}
      />

      <div className="max-w-[1300px] mx-auto">
        <div className="mx-auto  flex flex-col lg:flex-row lg:items-stretch gap-4 lg:gap-6 lg:h-[482px]">
          {/* Status Banner for Mobile - Above Image */}
          <div className="lg:hidden">
            {event.isEnrolled && (
              <div className="bg-Primary-8 w-full font-normal text-sm py-2 px-4 text-white mb-4  rounded-4xl">
                <p className="text-center">
                  شما در این رویداد ثبت‌نام کرده‌اید
                </p>
              </div>
            )}
            {!event.isEnrolled && event.status === "expired" && (
              <div className="bg-surface-Disable w-full font-normal text-sm py-2 px-4 text-white mb-4 rounded-4xl">
                <p className="text-center text-black">
                  این رویداد به پایان رسیده است
                </p>
              </div>
            )}
            {!event.isEnrolled && event.status === "soldOut" && (
              <div className="bg-surface-WarningLight w-full font-normal text-sm py-2 px-4 text-Sunset-Orange-6 mb-4 rounded-lg">
                <p className="text-center">
                  ظرفیت بلیت‌های این رویداد تمام شده است.
                </p>
              </div>
            )}
          </div>

          <div className="w-full lg:w-[852px] order-1 lg:order-2 flex justify-center">
            <div className="relative w-full  rounded-2xl overflow-hidden shadow-lg h-[193px] lg:h-[480px]">
              <Image
                src={
                  event.imageURL ||
                  "/images/HeroSlider/hanil-banner-default.png"
                }
                alt={event.title}
                fill
                className="object-cover"
                unoptimized
                priority
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 66vw, 852px"
              />
              {(event.introductionVideo || event.video) && (
                <Button
                  onClick={() => setIsVideoModalOpen(true)}
                  className="absolute bottom-4 left-4 border border-surface-Accent text-surface-Accent rounded-3xl  text-sm font-medium flex items-center gap-1 bg-white/10 hover:bg-white/20 backdrop-blur-sm"
                >
                  <VideoIcon className="w-5 h-5" />
                  <span className="text-base font-normal ">ویدئو معرفی</span>
                </Button>
              )}
            </div>
          </div>

          <div className="w-full lg:w-[33%] order-2 lg:order-1 flex flex-col justify-between lg:h-full ">
            {event.isEnrolled && (
              <div className="bg-Primary-8 w-full font-normal text-sm py-4 px-4 text-white mb-4 rounded-3xl hidden lg:block">
                <p className="text-center">
                  شما در این رویداد ثبت‌نام کرده‌اید
                </p>
              </div>
            )}
            {!event.isEnrolled && event.status === "expired" && (
              <div className="bg-surface-Disable w-full font-normal text-sm py-4 px-4 text-black mb-4 rounded-3xl hidden lg:block">
                <p className="text-center">این رویداد به پایان رسیده است</p>
              </div>
            )}
            {!event.isEnrolled && event.status === "soldOut" && (
              <div className="bg-surface-WarningLight w-full font-normal text-sm py-4 px-4 text-Sunset-Orange-6 mb-4 rounded-3xl hidden lg:block">
                <p className="text-center">
                  ظرفیت بلیت‌های این رویداد تمام شده است.
                </p>
              </div>
            )}

            <h1 className="text-2xl md:text-2xl font-bold mt-2 text-right lg:text-right  lg:w-auto">
              {event.title}
            </h1>

            <div className="space-y-2 lg:space-y-6 text-xs md:text-base mt-3 lg:mt-0 font-normal">
              <div className="flex items-center gap-2">
                <Calender className="w-5 h-5" />
                <span className="font-normal">
                  تاریخ شروع: {formatJalali(event.startTime)}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <Calender className="w-5 h-5" />
                <span className="font-normal">
                  تاریخ پایان: {formatJalali(event.finishTime)}
                </span>
              </div>

              {minimumPrice !== null && minimumPrice !== "" && (
                <div className="flex items-center gap-2">
                  <Price className="w-5 h-5" />
                  <span className="font-normal">
                    {isFreeEvent
                      ? "رایگان"
                      : `از ${formatPrice(minimumPrice)} تومان`}
                  </span>
                </div>
              )}

              <div className="flex items-center gap-2">
                <Location className="w-5 h-5" color="white" />
                <span className="font-normal">
                  {getHoldingTypeLabel(event.holdingType)}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <Categories className="w-5 h-5" color="white" />
                {event.categoryID?.title ? (
                  <Link
                    href={`/events/categories/${encodeURIComponent(
                      event.categoryID.title.trim().replace(/\s+/g, "-"),
                    )}?page=1`}
                    className="font-normal "
                  >
                    دسته‌بندی: {event.categoryID.title}
                  </Link>
                ) : (
                  <span className="font-normal">دسته‌بندی: بدون دسته‌بندی</span>
                )}
              </div>
            </div>

            <div className="flex flex-wrap justify-center lg:justify-start gap-3 mt-10 lg:gap-4 lg:px-0">
              <Button
                onClick={handleBookmarkToggle}
                disabled={isLoading}
                className={`border rounded-lg px-3 py-5 lg:px-6 lg:py-5 text-sm flex items-center gap-2 transition-colors ${
                  isBookmarked
                    ? "border-white bg-white text-surface-Accent"
                    : "border-white text-white bg-transparent hover:bg-white/10"
                } disabled:opacity-50`}
              >
                <Bookmarks
                  color={isBookmarked ? "var(--color-surface-Accent)" : "white"}
                />
                <span className="hidden lg:inline lg:py-1 font-normal">
                  {isLoading
                    ? "در حال ذخیره..."
                    : isBookmarked
                      ? "ذخیره شده"
                      : "ذخیره کن"}
                </span>
              </Button>

              <Button
                onClick={addToGoogleCalendar}
                className="border border-white text-white rounded-lg px-5 py-5 flex items-center gap-2 whitespace-nowrap bg-surface-Accent hover:bg-surface-Accent/90 flex-1 lg:flex-none"
              >
                <Calender className="w-5 h-5" />
                <span className="lg:px-1 font-normal">افزودن به تقویم</span>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default HeroSection;
