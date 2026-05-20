import { useRouter } from "next/navigation";
import ArrowIcon from "../icons/ArrowIcon";
import Comment from "../icons/Comment";
import Share from "../icons/Share";
import { useToast } from "../hooks/useToast";
import { useIsDesktop } from "../hooks/useIsDesktop";

interface NavigationData {
  previousEpisodeId: string | null;
  nextEpisodeId: string | null;
}

interface EpisodeNavigationProps {
  navigation?: NavigationData;
  courseSlug?: string;
  commentsCount: number;
  onShareClick?: () => void;
  variant?: "mobile" | "desktop";
}

const EpisodeNavigation = ({
  navigation,
  courseSlug,
  commentsCount,
  onShareClick,
  variant = "mobile",
}: EpisodeNavigationProps) => {
  const router = useRouter();
  const isDesktop = useIsDesktop();
  const { success: successToast } = useToast();

  const handlePreviousEpisode = () => {
    if (navigation?.previousEpisodeId && courseSlug) {
      router.push(`/course/${courseSlug}/${navigation.previousEpisodeId}`);
    }
  };

  const handleNextEpisode = () => {
    if (navigation?.nextEpisodeId && courseSlug) {
      router.push(`/course/${courseSlug}/${navigation.nextEpisodeId}`);
    }
  };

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

  if (variant === "desktop") {
    return (
      <div className="w-fit bg-Neutral-4 flex items-center gap-6 py-2 px-4 rounded-lg">
        {/* Previous Episode Button */}
        <button
          type="button"
          onClick={handlePreviousEpisode}
          disabled={!navigation?.previousEpisodeId}
          className={`px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2 transition ${
            navigation?.previousEpisodeId
              ? "border border-Primary-6 text-Primary-6 cursor-pointer hover:bg-Primary-1"
              : "border border-gray-300 text-gray-400 cursor-not-allowed"
          }`}
        >
          <ArrowIcon
            direction="rotated"
            color={navigation?.previousEpisodeId ? "#0FA3B3" : "#BFBFBF"}
          />
          <span>قبلی</span>
        </button>
        {/* Next Episode Button */}
        <button
          type="button"
          onClick={handleNextEpisode}
          disabled={!navigation?.nextEpisodeId}
          className={`px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2 transition ${
            navigation?.nextEpisodeId
              ? "border border-Primary-6 text-Primary-6 cursor-pointer hover:bg-Primary-1"
              : "border border-gray-300 text-gray-400 cursor-not-allowed"
          }`}
        >
          <span>بعدی</span>
          <ArrowIcon
            direction="default"
            color={navigation?.nextEpisodeId ? "#0FA3B3" : "#BFBFBF"}
          />
        </button>

        <div className="flex items-center gap-[6px]">
          <Comment />
          <span className="text-sm font-medium">{commentsCount}</span>
        </div>
        <button
          type="button"
          onClick={handleShare}
          className="rounded-full cursor-pointer transition"
          aria-label="اشتراک گذاری"
        >
          <Share />
        </button>
      </div>
    );
  }

  // Mobile version
  return (
    <div className="lg:hidden bg-Neutral-4 flex justify-between items-center py-2 px-4">
      {/* Previous Episode Button */}
      <button
        type="button"
        onClick={handlePreviousEpisode}
        disabled={!navigation?.previousEpisodeId}
        className={`px-[10px] py-[7px] rounded-lg text-xs font-medium flex items-center gap-2 transition ${
          navigation?.previousEpisodeId
            ? "border border-Primary-6 text-Primary-6 cursor-pointer hover:bg-Primary-1"
            : "border border-gray-300 text-gray-400 cursor-not-allowed"
        }`}
      >
        <ArrowIcon
          direction="rotated"
          color={navigation?.previousEpisodeId ? "#0FA3B3" : "#BFBFBF"}
        />
        <span>قبلی</span>
      </button>

      <div className="flex items-center gap-[6px]">
        <Comment />
        <span className="text-sm font-medium">{commentsCount}</span>
      </div>

      <button
        type="button"
        onClick={handleShare}
        className="p-2 rounded-full cursor-pointer transition"
        aria-label="اشتراک گذاری"
      >
        <Share />
      </button>

      {/* Next Episode Button */}
      <button
        type="button"
        onClick={handleNextEpisode}
        disabled={!navigation?.nextEpisodeId}
        className={`px-[10px] py-[7px] rounded-lg text-xs font-medium flex items-center gap-2 transition ${
          navigation?.nextEpisodeId
            ? "border border-Primary-6 text-Primary-6 cursor-pointer hover:bg-Primary-1"
            : "border border-gray-300 text-gray-400 cursor-not-allowed"
        }`}
      >
        <span>بعدی</span>
        <ArrowIcon
          direction="default"
          color={navigation?.nextEpisodeId ? "#0FA3B3" : "#BFBFBF"}
        />
      </button>
    </div>
  );
};

export default EpisodeNavigation;
