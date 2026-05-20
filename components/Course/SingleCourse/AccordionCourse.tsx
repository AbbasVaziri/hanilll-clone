"use client";
import { NextPage } from "next";
import {
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import LockIcon from "../../icons/LockIcon";
import VideoIcon from "../../icons/VideoIcon";
import { season, episode } from "@/types/course";
import DocumentIcon from "../../icons/DocumentIcon";
import PreviewCourseDrawer from "./PreviewCourseDrawer";
import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import ArrowAccordion from "../../icons/ArrowAccordion";
import formatDuration from "../../helper/formatDuration";

interface Props {
  title: string;
  data: season;
  episodes: episode[];
  index: number;
  isEnrolled: boolean;
  hasFullAccess?: boolean;
}

const AccordionCourse: NextPage<Props> = ({
  title = "",
  data,
  episodes,
  index,
  isEnrolled,
  hasFullAccess = false,
}) => {
  const [previewDrawerOpen, setPreviewDrawerOpen] = useState(false);
  const [selectedepisode, setSelectedepisode] = useState<episode | null>(null);
  const router = useRouter();
  const params = useParams();

  // Filter free episodes
  const freeepisodes = episodes?.filter((episode) => episode.free);

  const handleepisodeClick = (episodeId: episode) => {
    setSelectedepisode(episodeId);
  };

  const handleFreeepisodeClick = (episode: episode) => {
    if (episode?.free && !isEnrolled && !hasFullAccess) {
      setSelectedepisode(episode);
      setPreviewDrawerOpen(true);
    }
    if (isEnrolled) {
      router.push(`${params.id}/${episode?._id}`);
    }
    if (hasFullAccess) {
      router.push(`${params.id}/${episode?._id}`);
    }
  };
  return (
    <>
      <AccordionItem
        value={`item-${index}`}
        className="border-b border-gray-200 lg:border lg:rounded-lg lg:last:border-b bg-white rounded-lg mb-4"
      >
        <AccordionTrigger className="group hover:no-underline transition-all duration-300 bg-Primary-7 lg:bg-Primary-6 lg:!rounded-b-0 px-4 py-3 lg:mb-0 lg:rounded-lg !text-white accordionTrigger">
          <div className="flex justify-between items-center w-full">
            <div className="flex items-center gap-2">
              <span className="text-base font-medium text-white text-right">
                {index + 1}. {title}
              </span>
            </div>
            <div className="flex">
              <ArrowAccordion
                // color="#141414"
                className="group-data-[state=open]:rotate-180 group-data-[state=open]:stroke-white group-data-[state=closed]:stroke-black transition-transform duration-200"
              />
            </div>
          </div>
        </AccordionTrigger>
        <AccordionContent className="px-4">
          {data?.episodes.length > 0 &&
            data?.episodes.map((item, count) => (
              <div
                key={item._id || `episode-${index}-${count}`}
                onClick={() => handleFreeepisodeClick(item)}
                className={`${
                  item?.free || isEnrolled || hasFullAccess
                    ? "cursor-pointer"
                    : "text-gray-600"
                } mb-4 lg:border-b lg:border-gray-200 lg:py-3 lg:mb-0 lg:last:border-0`}
              >
                <div className="flex justify-between mb-2 flex-row">
                  <p className="text-sm font-medium flex gap-1">
                    {index + 1}.{count + 1}
                    <span>{item.title}</span>
                  </p>
                  <div>
                    {item?.free || isEnrolled || hasFullAccess ? (
                      <VideoIcon color="#0FA3B3" />
                    ) : (
                      <LockIcon />
                    )}
                  </div>
                </div>
                <div className="flex gap-4">
                  {item?.video && (
                    <div className="flex gap-1 items-center">
                      {item?.free || isEnrolled || hasFullAccess ? (
                        <VideoIcon color="#121212" />
                      ) : (
                        <VideoIcon color="#8C8C8C" />
                      )}
                      <p
                        className={`text-sm ${
                          item?.free || isEnrolled || hasFullAccess
                            ? "text-Generic-Black"
                            : "text-gray-600"
                        }`}
                      >
                        {formatDuration(item.videoDuration)}
                      </p>
                    </div>
                  )}
                  {item?.attachments?.length > 0 && (
                    <div className="flex gap-1 items-center">
                      <DocumentIcon />
                      <p
                        className={`text-sm ${
                          item?.free || isEnrolled || hasFullAccess
                            ? "text-Generic-Black"
                            : "text-gray-600"
                        }`}
                      >
                        {item?.attachments?.length} پیوست
                      </p>
                    </div>
                  )}
                  {/* Uncomment and modify if you need to show exercises */}
                  {/* <div className="flex gap-1 items-center">
                  <AttachmentsIcon />
                  <p
                    className={`text-sm ${
                      item?.free ? "text-Generic-Black" : "text-gray-600"
                    }`}
                  >
                    {item?.exercises?.length || 0} تمرین
                  </p>
                </div> */}
                </div>
              </div>
            ))}
        </AccordionContent>
      </AccordionItem>

      {/* Pass the selected episode to the PreviewCourseDrawer */}
      <PreviewCourseDrawer
        courseTitle={selectedepisode?.title}
        previewepisodes={freeepisodes || []}
        onepisodeClick={handleepisodeClick}
        isOpen={previewDrawerOpen}
        onOpenChange={setPreviewDrawerOpen}
        selectedEpisode={selectedepisode ?? undefined}
      />
    </>
  );
};

export default AccordionCourse;
