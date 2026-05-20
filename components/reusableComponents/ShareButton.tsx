"use client";

import ShearW from "../icons/ShearW";
import { useToast } from "../hooks/useToast";
import { JSX } from "react";

interface ShareButtonProps {
  url?: string;
  className?: string;
  icon?: JSX.Element;
}

const ShareButton = ({ url, className, icon }: ShareButtonProps) => {
  const { success: successToast, error: errorToast } = useToast();

  const handleShare = async () => {
    const shareUrl = url || window.location.href;

    if (navigator.share) {
      try {
        await navigator.share({
          url: shareUrl,
        });
      } catch (error) {
        console.error("Error sharing:", error);
      }
    } else if (navigator.clipboard) {
      try {
        await navigator.clipboard.writeText(shareUrl);
        successToast("کپی شد! ✅");
      } catch (error) {
        console.error("Error copying to clipboard:", error);
        errorToast("خطا در کپی");
      }
    }
  };

  return (
    <button onClick={handleShare} className={`${className} cursor-pointer`}>
      {icon ?? <ShearW />}
    </button>
  );
};

export default ShareButton;
