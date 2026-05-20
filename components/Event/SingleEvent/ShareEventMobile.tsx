import { useToast } from "@/components/hooks/useToast";
import { useAuthSlice } from "@/components/hooks/useAuthSlice";
import BaleIcon from "@/components/icons/BaleIcon";
import CopyEventIcon from "@/components/icons/CopyEventIcon";
import InstagramEventIcon from "@/components/icons/InstagramEventIcon";
import ItaEventIcon from "@/components/icons/ItaEventIcon";
import ShareEventIcon from "@/components/icons/ShareEventIcon";
import TelegramEventIcon from "@/components/icons/TelegramEventIcon";
import TwitterEventIcon from "@/components/icons/TwitterEventIcon";
import WhatsappEventIcon from "@/components/icons/WhatsappEventIcon";
import { Event } from "@/types/event";
import { buildBaleWebShareUrl } from "@/lib/baleWebShare";
import React from "react";

interface Props {
  event?: Pick<Event, "title" | "holdingType" | "startTime" | "finishTime">;
}

const normalizeText = (value?: string) =>
  (value ?? "").replace(/\s+/g, " ").trim();

const formatDateTimeFa = (timestamp?: number) => {
  if (!timestamp) return "";
  const date = new Date(timestamp);
  if (Number.isNaN(date.getTime())) return "";
  return new Intl.DateTimeFormat("fa-IR", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  }).format(date);
};

const buildEventShareText = (params: {
  eventTitle: string;
  holdingType?: Event["holdingType"];
  startTime?: number;
  finishTime?: number;
  shareUrl: string;
  inviterName: string;
}) => {
  const start = formatDateTimeFa(params.startTime);
  const end = formatDateTimeFa(params.finishTime);
  const openingLine =
    params.holdingType === "online"
      ? "پایه‌ای با هم بریم لایو؟"
      : "میای با هم بریم؟";

  const dateRange = [start, end].filter(Boolean).join(" تا ");

  return [
    openingLine,
    `از طرف ${params.inviterName} دعوتی به رویداد ${params.eventTitle}${
      dateRange ? ` که در تاریخ ${dateRange} برگزار می‌شه.` : "."
    }`,
    "لینک ثبت‌نام:",
    params.shareUrl,
    "هانیل🩵| برای زندگی پرقدرت",
  ]
    .filter(Boolean)
    .join("\n");
};

const ShareEventMobile = ({ event }: Props) => {
  const { success: successToast, error: errorToast } = useToast();
  const { user } = useAuthSlice();

  const inviterName = normalizeText(
    `${user?.name ?? ""} ${user?.lastName ?? ""}`.trim() ||
      user?.displayName ||
      user?.userName ||
      "کاربر هانیل",
  );

  const eventTitle = event?.title ?? "";
  const getShareText = () =>
    buildEventShareText({
      eventTitle,
      holdingType: event?.holdingType,
      startTime: event?.startTime,
      finishTime: event?.finishTime,
      shareUrl: window.location.href,
      inviterName,
    });

  const shareButtons = [
    {
      Icon: ShareEventIcon,
      onClick: () =>
        navigator.share &&
        navigator.share({
          title: eventTitle,
          text: getShareText(),
          url: window.location.href,
        }),
    },
    {
      Icon: TwitterEventIcon,
      onClick: () =>
        window.open(
          `https://twitter.com/intent/tweet?text=${encodeURIComponent(
            getShareText(),
          )}&url=${encodeURIComponent(window.location.href)}`,
          "_blank",
        ),
    },
    {
      Icon: WhatsappEventIcon,
      onClick: () =>
        window.open(
          `https://wa.me/?text=${encodeURIComponent(getShareText())}`,
          "_blank",
        ),
    },
    {
      Icon: InstagramEventIcon,
      onClick: () => window.open("https://www.instagram.com/", "_blank"),
    },
    {
      Icon: TelegramEventIcon,
      onClick: () =>
        window.open(
          `https://t.me/share/url?url=${encodeURIComponent(window.location.href)}&text=${encodeURIComponent(getShareText().replace(window.location.href, "").trim())}`,
          "_blank",
        ),
    },
    {
      Icon: ItaEventIcon,
      onClick: () =>
        window.open(
          `https://www.eitaa.com/share/url?url=${encodeURIComponent(window.location.href)}`,
          "_blank",
        ),
    },
    {
      Icon: BaleIcon,
      name: "Bale",
      onClick: () =>
        window.open(
          buildBaleWebShareUrl(window.location.href, getShareText()),
          "_blank",
        ),
    },
  ];
  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      successToast("لینک با موفقیت کپی شد!", { duration: 3000 });
    } catch (err) {
      errorToast("خطا در کپی لینک", {
        description: err instanceof Error ? err.message : String(err),
      });
    }
  };
  return (
    <div className="p-6 bg-background rounded-t-4xl pb-12">
      <div className="bg-surface-Primary rounded-2xl px-8 py-4 flex flex-col items-center gap-6">
        <div className="text-[18px]">اشتراک‌گذاری رویداد</div>
        <div className="flex flex-col items-center gap-6">
          <div className="flex gap-4">
            {shareButtons.map((item, index) => (
              <button key={index} onClick={item.onClick}>
                <item.Icon />
              </button>
            ))}
          </div>
          <div
            onClick={handleCopyLink}
            className="flex items-center gap-1 text-sm font-medium cursor-pointer text-content-OnOutlined-Primary-Base border border-content-OnOutlined-Primary-Base rounded-lg p-2"
          >
            <CopyEventIcon />
            <span>کپی لینک</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ShareEventMobile;
