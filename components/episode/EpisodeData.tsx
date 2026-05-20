import Share from "@/components/icons/Share";
import Comment from "@/components/icons/Comment";
import ArrowIcon from "@/components/icons/ArrowIcon";
import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import EpisodeVideo from "@/components/episode/EpisodeVideo";
import EpisodeNavigation from "@/components/episode/EpisodeNavigation";
import EpisodeInfoBar from "@/components/episode/EpisodeInfoBar";
import { useToast } from "@/components/hooks/useToast";
import { useIsDesktop } from "@/components/hooks/useIsDesktop";

interface NavigationData {
  previousEpisodeId: string | null;
  nextEpisodeId: string | null;
}

interface EpisodeDataProps {
  videoUrl: string;
  commentsCount: number;
  title: string;
  category: string;
  publishDate: string;
  duration: string;
  seasonDescription: string;
  createdDate?: number;
  activeTab?: string;
  onShareClick?: () => void;
  episodeId: string;
  seasonIdx: number;
  episodeIdx: number;
  navigation?: NavigationData;
  courseSlug?: string;
}

const EpisodeData = ({
  videoUrl,
  commentsCount,
  title,
  category,
  publishDate,
  duration,
  seasonDescription,
  createdDate,
  activeTab = "chapters",
  onShareClick,
  episodeId,
  seasonIdx,
  episodeIdx,
  navigation,
  courseSlug,
}: EpisodeDataProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [showButton, setShowButton] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);
  const isDesktop = useIsDesktop();
  const { success: successToast } = useToast();
  const router = useRouter();

  useEffect(() => {
    if (contentRef.current) {
      const contentHeight = contentRef.current.scrollHeight;
      setShowButton(contentHeight > 100);
    }
  }, [seasonDescription]);

  const handleShare = async () => {
    if (isDesktop) {
      try {
        await navigator.clipboard.writeText(window.location.href);
        successToast("لینک با موفقیت کپی شد!", { duration: 3000 });
      } catch (err) {
        // Handle error silently
      }
    } else {
      onShareClick?.();
    }
  };

  return (
    <div className="bg-white rounded-3xl">
      {/* Episode Video Section */}
      <div className={`lg:px-9 ${videoUrl ? "lg:pt-10 lg:pb-8" : "lg:pt-8"}`}>
        {videoUrl && (
          <EpisodeVideo
            url={videoUrl}
            poster=""
            episodeId={episodeId}
            className=""
          />
        )}
      </div>

      {/* Mobile Navigation */}
      <EpisodeNavigation
        navigation={navigation}
        courseSlug={courseSlug}
        commentsCount={commentsCount}
        onShareClick={onShareClick}
      />

      {activeTab === "chapters" && (
        <div className="lg:px-9 lg:pb-10">
          {/* Episode Title */}
          <p className="p-4 text-[20px] lg:p-0 lg:font-bold lg:text-2xl">
            {seasonIdx + 1}.{episodeIdx + 1}: {title}
          </p>

          <EpisodeInfoBar
            category={category}
            publishDate={publishDate}
            duration={duration}
            createdDate={createdDate}
          />

          {/* Episode Description */}
          <div className="relative min-h-[100px] md:h-max md:bg-white md:rounded-3xl">
            <div
              ref={contentRef}
              className={`text-Generic-Black text-right px-4 pt-4 lg:m-0 lg:p-0 text-sm lg:text-base font-normal leading-[160%] overflow-y-hidden transition-all duration-500 ${
                !isOpen && showButton ? "max-h-[418px]" : ""
              }`}
              dangerouslySetInnerHTML={{ __html: seasonDescription }}
            />

            {showButton && (
              <div
                className={`w-full flex justify-center items-end md:hidden ${
                  !isOpen &&
                  "absolute bottom-0 h-16 [background:linear-gradient(180deg,rgba(255,255,255,0.82)_0%,#FFF_98.18%)]"
                }`}
              >
                <div
                  onClick={() => setIsOpen(!isOpen)}
                  className="text-Primary-6 flex justify-center items-center gap-2 cursor-pointer"
                >
                  <span className="text-xs">
                    مشاهده {isOpen ? "کمتر" : "بیشتر"}
                  </span>
                  <div className={`transform ${isOpen && "rotate-180"}`}>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="16"
                      height="16"
                      viewBox="0 0 16 16"
                      fill="none"
                    >
                      <path
                        d="M13.28 5.9668L8.9333 10.3135C8.41997 10.8268 7.57997 10.8268 7.06664 10.3135L2.71997 5.9668"
                        stroke="#0FA3B3"
                        strokeMiterlimit="10"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="hidden lg:block">
            <EpisodeNavigation
              navigation={navigation}
              courseSlug={courseSlug}
              commentsCount={commentsCount}
              onShareClick={onShareClick}
              variant="desktop"
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default EpisodeData;
