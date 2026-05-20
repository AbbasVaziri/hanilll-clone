"use client";
import { Suspense, useRef, useState } from "react";
import PlayIcon from "../../icons/PlayIcon";
import Image from "next/image";
import LoadingComponents from "@/components/Utils/Loading";

interface Props {
  url: string;
  poster: string;
}

const IntroductionVideo = ({ url, poster }: Props) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const togglePlayPause = () => {
    if (videoRef.current) {
      if (videoRef.current.paused) {
        videoRef.current.play();
        setIsPlaying(true);
      } else {
        videoRef.current.pause();
        setIsPlaying(false);
      }
    }
  };

  return (
    <div className="relative rounded-2xl min-h-[200px] max-h-[400px] h-full w-full">
      <Suspense fallback={<LoadingComponents />}>
        {!!url && (
          <video
            ref={videoRef}
            controls={isPlaying}
            src={url ?? ""}
            poster={poster}
            className="w-full h-full max-h-[400px] object-cover rounded-2xl"
            onClick={togglePlayPause}
          />
        )}
        {!!poster && !url && (
          <Image
            src={poster}
            alt={"cover"}
            width={400}
            height={200}
            className="w-full h-full max-h-[400px] object-cover rounded-2xl"
          />
        )}
      </Suspense>
      {!!url && (
        <button
          onClick={togglePlayPause}
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 px-4 py-2 text-white bg-opacity-50 rounded-full"
        >
          {isPlaying ? <></> : <PlayIcon />}
        </button>
      )}
    </div>
  );
};

export default IntroductionVideo;
