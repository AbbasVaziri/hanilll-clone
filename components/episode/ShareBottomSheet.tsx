import Share from "@/components/icons/Share";
import Whatsapp from "@/components/icons/Whatsapp";
import Telegram from "@/components/icons/Telegram";
import Ita from "@/components/icons/Ita";
import IntroductionIcon from "@/components/icons/IntroductionIcon";
import React from "react";
import BaleIcon from "../icons/BaleIcon";

interface ShareBottomSheetProps {
  open: boolean;
  onClose: () => void;
  title: string;
  url: string;
  successToast?: (msg: string, options?: any) => void;
  errorToast?: (msg: string, options?: any) => void;
}

const ShareBottomSheet: React.FC<ShareBottomSheetProps> = ({
  open,
  onClose,
  title,
  url,
}) => {
  if (!open) return null;
  return (
    <div
      className="fixed top-0 left-0 right-0 bottom-0 z-60 flex items-end justify-center"
      style={{ background: "rgba(18, 18, 18, 0.60)" }}
      onClick={onClose}
    >
      <div
        className="w-full bg-white rounded-t-2xl p-6 animate-slideUp"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex gap-2 items-center mb-4">
          <IntroductionIcon />
          <p className="text-Generic-Black text-lg font-medium leading-[110%]">
            اشتراک گذاری این قسمت
          </p>
        </div>
        <div className="flex justify-end gap-1">
          <button
            onClick={() => {
              navigator.share &&
                navigator.share({
                  title: title,
                  url: url,
                });
            }}
            className="flex flex-col items-center gap-2"
          >
            <div className="w-10 h-10 flex items-center justify-center">
              <Share />
            </div>
          </button>
          <button
            onClick={() => {
              window.open(
                `https://wa.me/?text=${encodeURIComponent(title + "\n" + url)}`,
                "_blank",
              );
            }}
            className="flex flex-col items-center gap-2"
          >
            <div className="w-10 h-10 flex items-center justify-center">
              <Whatsapp />
            </div>
          </button>
          <button
            onClick={() => {
              window.open(
                `https://t.me/share/url?url=${encodeURIComponent(
                  url,
                )}&text=${encodeURIComponent(title)}`,
                "_blank",
              );
            }}
            className="flex flex-col items-center gap-2"
          >
            <div className="w-10 h-10 flex items-center justify-center">
              <Telegram />
            </div>
          </button>
          <button
            onClick={() => {
              window.open(
                `https://web.bale.ai/share/url?url=${encodeURIComponent(
                  url,
                )}&text=${encodeURIComponent(title)}`,
                "_blank",
              );
            }}
            className="flex flex-col items-center gap-2"
          >
            <div className="w-10 h-10 flex items-center justify-center">
              <BaleIcon />
            </div>
          </button>
          <button
            onClick={() => {
              window.open(
                `https://www.eitaa.com/share/url?url=${encodeURIComponent(
                  url,
                )}`,
                "_blank",
              );
            }}
            className="flex flex-col items-center gap-2"
          >
            <div className="w-10 h-10 flex items-center justify-center">
              <Ita />
            </div>
          </button>
        </div>
        <button
          className="w-full mt-4 py-2 rounded bg-gray-200"
          onClick={onClose}
        >
          بستن
        </button>
      </div>
    </div>
  );
};

export default ShareBottomSheet;
