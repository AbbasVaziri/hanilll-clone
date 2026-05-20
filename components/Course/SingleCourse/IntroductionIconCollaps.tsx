"use client";

import IntroductionIcon from "@/components/icons/IntroductionIcon";
import { useIsDesktop } from "@/components/hooks/useIsDesktop";
import ArrowDown from "../../icons/ArrowDown";
import { useEffect, useMemo, useRef, useState } from "react";

interface Props {
  content: string;
}

const MIN_CONTENT_HEIGHT = 100;
/** Collapsed preview height — shorter than the old 418px block. */
const COLLAPSED_HEIGHT = { mobile: 220, desktop: 240 } as const;
/** Fade zone at bottom (~two lines at leading-[160%] text-sm). */
const FADE_PX = 52;

const IntroductionIconCollapse = ({ content }: Props) => {
  const [isOpen, setIsOpen] = useState(false);
  const [showButton, setShowButton] = useState(false);
  const [overflowsCollapse, setOverflowsCollapse] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);
  const isDesktop = useIsDesktop();

  const collapsedMaxPx = isDesktop
    ? COLLAPSED_HEIGHT.desktop
    : COLLAPSED_HEIGHT.mobile;

  const fadeMask = useMemo(() => {
    const start = Math.max(0, collapsedMaxPx - FADE_PX);
    return `linear-gradient(to bottom, #000 0%, #000 ${start}px, transparent ${collapsedMaxPx}px)`;
  }, [collapsedMaxPx]);

  useEffect(() => {
    if (!contentRef.current) return;

    const { scrollHeight } = contentRef.current;
    setShowButton(scrollHeight > MIN_CONTENT_HEIGHT);
    setOverflowsCollapse(scrollHeight > collapsedMaxPx);
  }, [content, collapsedMaxPx]);

  const showFade = !isOpen && showButton && overflowsCollapse;

  return (
    <div className="relative min-h-[100px] md:h-max md:bg-white md:rounded-3xl lg:rounded-b-3xl">
      <div className="flex items-center gap-2 p-4 md:p-8">
        <IntroductionIcon />
        <p className="text-lg font-medium text-Generic-Black">معرفی دوره</p>
      </div>
      <div
        ref={contentRef}
        style={{
          maxHeight: !showButton
            ? undefined
            : isOpen
              ? "none"
              : `${collapsedMaxPx}px`,
          maskImage: showFade ? fadeMask : "none",
          WebkitMaskImage: showFade ? fadeMask : "none",
        }}
        className="mx-4 md:mx-8 text-sm font-normal leading-[160%] text-right text-Generic-Black overflow-hidden transition-all duration-500"
        dangerouslySetInnerHTML={{ __html: content }}
      />
      {!isOpen && showButton && <div className="h-20 shrink-0" aria-hidden />}
      {showButton && (
        <div
          className={`w-full h-20 flex justify-center items-end pb-2 lg:rounded-b-3xl lg:pb-5 ${
            !isOpen &&
            "absolute bottom-0 [background:linear-gradient(180deg,rgba(255,255,255,0)_0%,#fff_98%)]"
          }`}
        >
          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            className="flex items-center gap-2 text-Primary-6"
          >
            <span
              className={`transition-transform ${isOpen ? "rotate-180" : ""}`}
            >
              <ArrowDown />
            </span>
            <span>مشاهده {isOpen ? "کمتر" : "بیشتر"}</span>
          </button>
        </div>
      )}
    </div>
  );
};

export default IntroductionIconCollapse;
