import EpisodeCategory from "@/components/icons/EpisodeCategory";
import EpisodeCalendar from "@/components/icons/EpisodeCalendar";
import ClockIcon from "@/components/icons/ClockIcon";
import { useIsDesktop } from "@/components/hooks/useIsDesktop";

interface EpisodeInfoBarProps {
  category: string;
  publishDate: string;
  duration: string;
  createdDate?: number;
}

const EpisodeInfoBar = ({
  category,
  publishDate,
  duration,
  createdDate,
}: EpisodeInfoBarProps) => {
  const isDesktop = useIsDesktop();

  const formatDate = () => {
    if (!createdDate) return publishDate;

    const now = new Date();
    const created = new Date(createdDate);
    const diffTime = now.getTime() - created.getTime();
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays < 30) {
      return `${diffDays} روز پیش`;
    } else if (diffDays < 365) {
      const months = Math.floor(diffDays / 30);
      return `${months} ماه پیش`;
    } else {
      const years = Math.floor(diffDays / 365);
      return `${years} سال پیش`;
    }
  };
  // ...existing code...
  return (
    <div className="flex gap-6 px-4 lg:px-0 lg:py-4">
      <div className="flex items-center gap-1">
        <EpisodeCategory />
        <span className="text-xs lg:text-sm">{category}</span>
      </div>
      <div className="flex items-center gap-1">
        <EpisodeCalendar size={isDesktop ? "24" : "16"} />
        <span className="text-xs lg:text-sm">{formatDate()}</span>
      </div>
      {duration && duration !== "0" && duration !== "0:00" && (
        <div className="flex items-center gap-1">
          <ClockIcon size={isDesktop ? "24" : "16"} />
          <span className="text-xs lg:text-sm">{duration}</span>
        </div>
      )}
    </div>
  );
};

export default EpisodeInfoBar;
