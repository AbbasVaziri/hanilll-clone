"use client";

import ChaptersAccordion from "@/components/episode/Accordion";
import Comments from "@/components/Course/Comments";
import InstructorCard from "@/components/Course/InstructorCard";
import EpisodeData from "@/components/episode/EpisodeData";
import DesktopFileBox from "@/components/episode/DesktopFileBox";
import CourseCarousel from "@/components/reusableComponents/ReusableSlider";
import Vuesax from "@/components/icons/Vuesax";
import IntroductionIcon from "@/components/icons/IntroductionIcon";
import {
  EpisodeDataProps,
  ChapterData,
  FileItem,
  CourseData,
  Season,
} from "@/types/Episode";
import { Course } from "@/types/course";

interface DesktopLayoutProps {
  episodeDataProps: EpisodeDataProps;
  chapters: ChapterData[];
  onEpisodeSelect: (seasonIdx: number, episodeIdx: number) => void;
  activeSeasonIdx: number;
  activeEpisodeIdx: number;
  episodeFiles: FileItem[];
  courseFiles: FileItem[];
  course: CourseData;
  episodeId: string;
  recentCourse: Course[];
}

export default function DesktopLayout({
  episodeDataProps,
  chapters,
  onEpisodeSelect,
  activeSeasonIdx,
  activeEpisodeIdx,
  episodeFiles,
  courseFiles,
  course,
  episodeId,
  recentCourse,
}: DesktopLayoutProps) {
  return (
    <>
      <div
        className="flex items-start max-w-[1440px] mx-auto gap-6 pr-[36px] pl-[72px]"
        dir="rtl"
      >
        <div className="w-[792px]">
          <div>
            <EpisodeData {...episodeDataProps} />
          </div>
          <div className="bg-white font-medium my-6 rounded-3xl">
            <DesktopFileBox
              episodeFiles={episodeFiles}
              courseFiles={courseFiles}
            />
          </div>

          <div className="py-10 px-9 bg-white rounded-3xl" dir="rtl">
            <span className="flex gap-2" dir="rtl">
              <Vuesax />
              <p className="text-lg font-medium pb-6">مربی دوره</p>
            </span>
            <div className="w-[343px]">
              <InstructorCard
                position={course?.course?.instructorID?.expertise || ""}
                creator={course?.course?.instructorID?.displayName || ""}
                imageUrl={course?.course?.instructorID?.imageUrl || ""}
                link={`/instructors/${course?.course?.instructorID?.username || ""}`}
              />
            </div>
          </div>

          <div className="py-6 font-medium text-lg">
            <Comments episodeID={episodeId} />
          </div>
        </div>

        <div className="bg-white w-[516px] rounded-3xl pt-9">
          <div className="flex justify-between px-4 py-1">
            <span className="flex gap-2">
              <Vuesax />
              <p className="text-lg font-medium">سرفصل‌های دوره</p>
            </span>
            <span className="text-base">
              {course?.seasons?.length || 0} سرفصل |{" "}
              {course?.seasons?.reduce(
                (acc: number, season: Season) =>
                  acc + (season.episodes?.length || 0),
                0,
              )}{" "}
              قسمت
            </span>
          </div>
          <ChaptersAccordion
            chapters={chapters}
            onEpisodeSelect={onEpisodeSelect}
            activeSeasonIdx={activeSeasonIdx}
            activeEpisodeIdx={activeEpisodeIdx}
          />
        </div>
      </div>

      {recentCourse?.length > 0 && (
        <div className="bg-white rounded-t-4xl px-4">
          <CourseCarousel
            courses={recentCourse}
            title="دوره‌های مرتبط"
            titleIcon={<IntroductionIcon />}
          />
        </div>
      )}
    </>
  );
}
