import React, { useState, useRef, useEffect } from "react";
import ArrowDown from "../icons/ArrowDown";
import { useIsDesktop } from "../hooks/useIsDesktop";

interface SeeMoreProps {
  text: string;
  maxHeight?: number;
  heightThreshold?: {
    mobile: number;
    desktop: number;
  };
  isHtml?: boolean;
}

const SeeMore: React.FC<SeeMoreProps> = ({
  text,
  maxHeight = 300,
  heightThreshold = { mobile: 300, desktop: 310 },
  isHtml = false,
}) => {
  const [expanded, setExpanded] = useState(false);
  const [shouldShowButton, setShouldShowButton] = useState(false);
  const textRef = useRef<HTMLDivElement>(null);
  const isDesktop = useIsDesktop();

  const exceeds250Chars = text.length > 250;

  const deviceHeightThreshold = isDesktop
    ? heightThreshold.desktop
    : heightThreshold.mobile;
  const actualMaxHeight = exceeds250Chars ? deviceHeightThreshold : maxHeight;

  useEffect(() => {
    if (textRef.current) {
      const isOverflowing = textRef.current.scrollHeight > actualMaxHeight;
      setShouldShowButton(isOverflowing);
    }
  }, [text, actualMaxHeight, isDesktop]);

  const toggleExpand = () => {
    setExpanded(!expanded);
  };

  return (
    <div className="w-full">
      <div
        ref={textRef}
        style={{
          maxHeight: expanded ? "100%" : `${actualMaxHeight}px`,
          maskImage:
            !expanded && exceeds250Chars
              ? "linear-gradient(to bottom, black 250px, transparent 300px)"
              : "none",
          WebkitMaskImage:
            !expanded && exceeds250Chars
              ? "linear-gradient(to bottom, black 250px, transparent 300px)"
              : "none",
        }}
        className="text-Generic-Black text-right lg:pb-10 pt-8 text-sm font-normal leading-[160%] overflow-y-hidden transition-all text-wrap duration-500 whitespace-pre-line"
      >
        {isHtml ? <div dangerouslySetInnerHTML={{ __html: text }} /> : text}
      </div>
      {shouldShowButton && (
        <div className="flex justify-center w-full mt-2">
          <button
            onClick={toggleExpand}
            className="text-Primary-6 flex items-center gap-2 text-xs"
          >
            {expanded ? "مشاهده کمتر" : "مشاهده بیشتر"}
            <div
              className={`transition-transform duration-300  ${expanded ? "rotate-180" : ""}`}
            >
              <ArrowDown />
            </div>
          </button>
        </div>
      )}
    </div>
  );
};

export default SeeMore;
