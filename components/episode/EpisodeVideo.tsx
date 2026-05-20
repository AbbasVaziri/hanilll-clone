import { useRef, useState, useEffect } from "react";
import PlayIcon from "../icons/PlayIcon";
import PauseIcon from "../icons/PauseIcon";
import ApiClient from "@/service/ApiService";

interface Props {
  url: string;
  poster: string;
  episodeId?: string;
  onSeen?: () => void;
  className?: string;
}

const LoadingSpinner = () => (
  <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-gray-900"></div>
);

const EpisodeVideo = ({
  url,
  poster,
  episodeId,
  onSeen,
  className = "lg:px-9 lg:pt-10 lg:pb-8",
}: Props) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [showButton, setShowButton] = useState(true);
  const hideTimeout = useRef<NodeJS.Timeout | null>(null);

  const handleVideoSeen = async () => {
    // اگر onSeen prop داده شده باشه، اون رو اجرا کن
    if (onSeen) {
      onSeen();
      return;
    }

    // در غیر اینصورت منطق پیش‌فرض رو اجرا کن
    if (!episodeId) return;

    const seenEpisodes = JSON.parse(
      localStorage.getItem("seenEpisodes") || "[]",
    );

    if (!seenEpisodes.includes(episodeId)) {
      seenEpisodes.push(episodeId);
      localStorage.setItem("seenEpisodes", JSON.stringify(seenEpisodes));
    }

    try {
      const apiClient = new ApiClient();
      await apiClient.get(`episodes/${episodeId}/complete`);
    } catch (e) {
      // Handle error silently
    }
  };

  const togglePlayPause = () => {
    if (videoRef.current) {
      if (videoRef.current.paused) {
        videoRef.current.play().catch((error) => {
          console.error("Error playing video:", error);
        });
      } else {
        videoRef.current.pause();
      }
    }
  };

  // Hide button after 2 seconds when playing
  useEffect(() => {
    if (isPlaying) {
      setShowButton(true);
      if (hideTimeout.current) clearTimeout(hideTimeout.current);
      hideTimeout.current = setTimeout(() => setShowButton(false), 1000);
    } else {
      setShowButton(true);
      if (hideTimeout.current) clearTimeout(hideTimeout.current);
    }
    return () => {
      if (hideTimeout.current) clearTimeout(hideTimeout.current);
    };
  }, [isPlaying]);

  if (!url) return null;

  return (
    <div className={className}>
      <div className="relative rounded-2xl min-h-[200px] max-h-[400px]">
        <video
          ref={videoRef}
          controls={true}
          src={url}
          poster={poster}
          className="w-full h-full max-h-[400px] object-cover lg:rounded-2xl"
          onEnded={handleVideoSeen}
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
          onWaiting={() => setIsLoading(true)}
          onCanPlay={() => setIsLoading(false)}
          onError={() => setIsLoading(false)}
          controlsList="nodownload"
        />
        {isLoading && (
          <div className="absolute inset-0 flex items-center justify-center bg-white/60">
            <LoadingSpinner />
          </div>
        )}
        {!!url && showButton && (
          <button
            onClick={(e) => {
              e.stopPropagation();
              togglePlayPause();
              setShowButton(true); // show button again on click
            }}
            className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 px-4 py-2 text-white bg-opacity-50 rounded-full transition-opacity duration-300 cursor-pointer z-20"
          >
            {isPlaying ? <PauseIcon /> : <PlayIcon />}
          </button>
        )}
      </div>
    </div>
  );
};

export default EpisodeVideo;
