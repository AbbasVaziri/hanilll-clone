import IntroductionIconCollaps from "@/components/Course/SingleCourse/IntroductionIconCollaps";
import IncludeCourse from "@/components/Course/SingleCourse/IncludeCourse";
import IntroductionIcon from "@/components/icons/IntroductionIcon";
import CheckIcon from "@/components/icons/CheckIcon";
import VideoPlayIcon from "@/components/icons/VideoPlayIcon";
import CourseDocIcon from "@/components/icons/CourseDocIcon";
import CourseTimeIcon from "@/components/icons/CourseTimeIcon";
import { DataCourse, season } from "@/types/course";
import formatDuration from "@/components/helper/formatDuration";
import CoursePrerequisites from "./CoursePrerequisites";

interface Props {
  course: DataCourse;
  seasons: season[];
  desktop?: boolean;
  hasNoPrerequisites: boolean;
}

const CourseCurriculum = ({
  course,
  seasons,
  desktop,
  hasNoPrerequisites,
}: Props) => {
  const whatLearnersLearnSection = course?.whatLearnersLearn?.length > 0 && (
    <div
      className={
        desktop
          ? "rounded-3xl bg-white p-8 flex flex-col pb-10 mt-6"
          : "rounded-t-4xl bg-white px-4 py-6 lg:px-8 lg:py-10 flex flex-col pb-10 relative bottom-6"
      }
    >
      <div className="flex gap-2 mb-5 items-center">
        <IntroductionIcon />
        <p className="text-Generic-Black text-lg font-medium leading-[110%]">
          آنچه در پایان این دوره می‌آموزیم:
        </p>
      </div>
      <div className="flex flex-col gap-4">
        {course.whatLearnersLearn.map((item, index) => (
          <div key={index} className="flex gap-2 items-center mr-2">
            <CheckIcon />
            <p className="text-Neutral-11 text-sm font-normal leading-[110%]">
              {item}
            </p>
          </div>
        ))}
      </div>
    </div>
  );

  if (desktop) {
    return (
      <>
        <div id="introductionD">
          <IntroductionIconCollaps content={course?.additionalDescription} />
        </div>
        {whatLearnersLearnSection}
        <div id="partsD" className="lg:rounded-3xl lg:bg-white lg:mt-6">
          <IncludeCourse
            sectionsCourse={seasons}
            isEnrolled={course?.isEnrolled}
            hasFullAccess={course?.hasFullAccess}
          />
          {!hasNoPrerequisites && (
            <CoursePrerequisites course={course} desktop />
          )}
        </div>
      </>
    );
  }

  return (
    <div className="bg-white rounded-t-4xl">
      <div id="introduction" className="pb-14">
        <IntroductionIconCollaps content={course?.additionalDescription} />
      </div>
      {/* Includes section for mobile */}
      <div className="rounded-t-4xl bg-background px-4 flex flex-col pb-12 pt-6">
        <div className="flex gap-2 mb-5 items-center">
          <IntroductionIcon />
          <p className="text-Generic-Black text-lg font-medium leading-[110%]">
            این دوره شامل:
          </p>
        </div>
        <div className="flex flex-col gap-4">
          <div className="mt-4 text-right text-xs flex flex-col gap-3 items-start">
            <div className="text-Generic-Black text-center gap-2 flex text-xs font-normal leading-[110%] items-center">
              <VideoPlayIcon />
              <p>{formatDuration(course?.totalDuration) + " آموزش ویدئویی"}</p>
            </div>
            <div className="text-Generic-Black text-center gap-2 flex text-xs font-normal leading-[110%] items-center">
              <CourseDocIcon />
              <p>همراه با {course?.totalAttachments ?? 0} فایل متنی</p>
            </div>
            <div className="text-Generic-Black text-center gap-2 flex text-xs font-normal leading-[110%] items-center">
              <CourseTimeIcon />
              <p>دسترسی دائمی به دوره</p>
            </div>
          </div>
        </div>
      </div>
      {whatLearnersLearnSection}
      <div id="parts">
        <IncludeCourse
          sectionsCourse={seasons}
          isEnrolled={course?.isEnrolled}
          hasFullAccess={course?.hasFullAccess}
        />
        {!hasNoPrerequisites && <CoursePrerequisites course={course} />}
      </div>
    </div>
  );
};

export default CourseCurriculum;
