"use client";

import { NextPage } from "next";
import { Accordion } from "@/components/ui/accordion";
import IntroductionIcon from "../../icons/IntroductionIcon";
import AccordionCourse from "./AccordionCourse";
import { season } from "@/types/course";

interface Props {
  sectionsCourse: season[];
  isEnrolled: boolean;
  hasFullAccess?: boolean;
}

const IncludeCourse: NextPage<Props> = ({
  sectionsCourse,
  isEnrolled,
  hasFullAccess,
}) => {
  const episodes = sectionsCourse?.flatMap((episode) => {
    return [...episode.episodes];
  });

  if (sectionsCourse.length <= 0) return null;
  return (
    <div className="px-4 py-6 lg:p-8 bg-background rounded-t-3xl lg:rounded-3xl lg:bg-white">
      <div className="flex gap-2 mb-5 items-center justify-between flex-row">
        <div className="flex gap-2 items-center flex-row">
          <IntroductionIcon />
          <p className="text-Generic-Black text-lg font-medium leading-[110%]">
            سرفصل‌های دوره
          </p>
        </div>
        <div className="flex gap-2 text-Generic-Black text-xs font-medium leading-[110%]">
          <p className="flex gap-1">
            <span>{sectionsCourse?.length}</span> سرفصل
          </p>
          |
          <p className="flex gap-1">
            <span>{episodes?.length}</span> قسمت
          </p>
        </div>
      </div>

      <Accordion type="single" collapsible className="w-full">
        {sectionsCourse?.map((section, index) => (
          <AccordionCourse
            isEnrolled={isEnrolled}
            key={index}
            title={section.title}
            data={section}
            episodes={episodes}
            index={index}
            hasFullAccess={hasFullAccess}
          />
        ))}
      </Accordion>
    </div>
  );
};

export default IncludeCourse;
