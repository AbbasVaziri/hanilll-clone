"use client";

import ChaptersAccordion from "@/components/episode/Accordion";
import Tabs from "@/components/episode/TabsNavigation";
import Comments from "@/components/Course/Comments";
import InstructorCard from "@/components/Course/InstructorCard";
import FilesBox from "@/components/episode/FileBox";
import EpisodeData from "@/components/episode/EpisodeData";
import RelatedCourses from "@/components/reusableComponents/RelatedCourse";
import IntroductionIcon from "@/components/icons/IntroductionIcon";
import {
  EpisodeDataProps,
  ChapterData,
  FileItem,
  CourseData,
} from "@/types/Episode";
import { Course } from "@/types/course";

interface MobileLayoutProps {
  episodeDataProps: EpisodeDataProps;
  activeTab: string;
  setActiveTab: (tab: string) => void;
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

export default function MobileLayout({
  episodeDataProps,
  activeTab,
  setActiveTab,
  chapters,
  onEpisodeSelect,
  activeSeasonIdx,
  activeEpisodeIdx,
  episodeFiles,
  courseFiles,
  course,
  episodeId,
  recentCourse,
}: MobileLayoutProps) {
  return (
    <>
      <EpisodeData {...episodeDataProps} />
      <Tabs
        activeTab={activeTab}
        onTabChange={setActiveTab}
        chapters={
          <ChaptersAccordion
            chapters={chapters}
            onEpisodeSelect={onEpisodeSelect}
            activeSeasonIdx={activeSeasonIdx}
            activeEpisodeIdx={activeEpisodeIdx}
          />
        }
        files={
          <FilesBox episodeFiles={episodeFiles} courseFiles={courseFiles} />
        }
        instructor={
          <div className="h-60 p-4">
            <InstructorCard
              position={course?.course?.instructorID?.expertise || ""}
              creator={course?.course?.instructorID?.displayName || ""}
              imageUrl={course?.course?.instructorID?.imageUrl || ""}
              link={`/instructors/${course?.course?.instructorID?.username || ""}`}
            />
          </div>
        }
        comments={
          <div className="pt-10">
            <Comments episodeID={episodeId} />
          </div>
        }
        related={
          recentCourse?.length > 0 ? (
            <div className="p-4 pb-11">
              <RelatedCourses
                courses={recentCourse}
                title="دوره‌های مرتبط"
                titleIcon={<IntroductionIcon />}
              />
            </div>
          ) : null
        }
      />
    </>
  );
}
