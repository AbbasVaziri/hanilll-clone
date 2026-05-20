"use client";
import React, { useState, useEffect } from "react";
import Vector from "../icons/Vector";
import VideoSquare from "../icons/VideoSquare";
import AttachmentNum from "../icons/Attachment";

type Episode = {
  id: number;
  title: string;
  duration: string;
  attachments?: number;
  exercises?: number;
  seen?: boolean;
};

type Chapter = {
  id: number;
  title: string;
  episodes: Episode[];
};

type Props = {
  chapters: Chapter[];
  onEpisodeSelect: (seasonIdx: number, episodeIdx: number) => void;
  activeSeasonIdx: number;
  activeEpisodeIdx: number;
};

const ChaptersAccordion: React.FC<Props> = ({
  chapters,
  onEpisodeSelect,
  activeSeasonIdx,
  activeEpisodeIdx,
}) => {
  const [openIndexes, setOpenIndexes] = useState<number[]>([]);

  useEffect(() => {
    setOpenIndexes((prev) => {
      if (!prev.includes(activeSeasonIdx)) {
        return [...prev, activeSeasonIdx];
      }
      return prev;
    });
  }, [activeSeasonIdx]);

  return (
    <div className="p-4  pb-9 lg:pb-0 ">
      {chapters.map((chapter, idx) => (
        <div key={chapter.id} className="mb-3 lg:mb-4 rounded-lg">
          <button
            className={`w-full text-right flex justify-between items-center p-4 transition-colors cursor-pointer
              ${openIndexes.includes(idx) ? "bg-Primary-7 text-white" : "bg-background text-Generic-Black"}
              ${openIndexes.includes(idx) ? "rounded-t-lg" : "rounded-lg"}`}
            onClick={() => {
              setOpenIndexes((prev) =>
                prev.includes(idx)
                  ? prev.filter((i) => i !== idx)
                  : [...prev, idx],
              );
            }}
          >
            <span
              className={`text-base lg:text-lg font-medium transition-colors ${openIndexes.includes(idx) ? "text-white" : "text-Generic-Black"}`}
            >
              {idx + 1}. {chapter.title}
            </span>
            <span className="cursor-pointer">
              <Vector
                direction={openIndexes.includes(idx) ? "up" : "bottom"}
                color={openIndexes.includes(idx) ? "#FFFFFF" : "#141414"}
              />
            </span>
          </button>
          {openIndexes.includes(idx) && (
            <div className=" text-Primary-7 text-sm lg:text-base font-normal border-2 border-Primary-7 rounded-b-lg">
              {chapter.episodes.map((ep, epIdx) => {
                const isActiveEp =
                  activeSeasonIdx === idx && activeEpisodeIdx === epIdx;
                return (
                  <div
                    key={ep.id}
                    className={`px-4 py-2 my-2 flex justify-between  cursor-pointer transition-colors
                      ${isActiveEp ? "bg-Primary-1" : ""}
                     
                    `}
                    onClick={() => onEpisodeSelect(idx, epIdx)}
                  >
                    <div className="flex flex-col gap-3">
                      <div>
                        <span
                          className={`transition-colors ${
                            isActiveEp ? "text-Primary-7" : "text-Generic-Black"
                          }`}
                        >
                          {idx + 1}.{epIdx + 1} {ep.title}
                        </span>
                      </div>
                      <div className="flex gap-2">
                        <span
                          className={`text-xs flex gap-1 items-center transition-colors ${
                            isActiveEp ? "text-Primary-7" : "text-Generic-Black"
                          }`}
                        >
                          {ep.duration &&
                            ep.duration !== "0" &&
                            ep.duration !== "0:00" && (
                              <>
                                <VideoSquare
                                  color={isActiveEp ? "#047A8C" : "#121212"}
                                />
                                {ep.duration}
                              </>
                            )}
                        </span>
                        {(ep.attachments ?? 0) > 0 && (
                          <span
                            className={`flex gap-1 items-center ${
                              isActiveEp
                                ? "text-Primary-7"
                                : "text-Generic-Black"
                            }`}
                          >
                            <AttachmentNum
                              color={isActiveEp ? "#047A8C" : "#121212"}
                            />
                            {ep.attachments} پیوست
                          </span>
                        )}
                      </div>
                    </div>
                    {ep.seen && (
                      <span className=" pl-1 pt-1">
                        <VideoSquare color="#047A8C" size="24" />
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default ChaptersAccordion;
