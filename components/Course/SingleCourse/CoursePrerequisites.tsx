import CardCourse from "@/components/Course/SingleCourse/CardCourse";
import IntroductionIcon from "@/components/icons/IntroductionIcon";
import { DataCourse } from "@/types/course";

interface Props {
  course: DataCourse;
  desktop?: boolean;
}

const CoursePrerequisites = ({ course, desktop }: Props) => {
  const containerId = desktop ? "prerequisitesD" : "prerequisites";
  const containerClasses = desktop ? "p-8" : "bg-background py-6 px-4";

  return (
    <div id={containerId} className={containerClasses}>
      <div>
        <div className="flex flex-col gap-6 mb-10 lg:mb-0">
          <div className="flex gap-2 mb-5 items-center flex-row">
            <IntroductionIcon />
            <p className="text-Generic-Black text-lg font-medium leading-[110%] text-right">
              پیش‌نیاز‌های دوره
            </p>
          </div>
          <div className="text-xs font-normal leading-[160%] text-right">
            {course?.prerequisiteText}
          </div>
          <div className="flex flex-col gap-2 lg:gap-4">
            {course?.prerequisiteCourses?.map((prereqCourse) => (
              <CardCourse
                link={prereqCourse?.slug}
                key={prereqCourse?._id}
                creator={
                  typeof prereqCourse?.instructorID === "object"
                    ? prereqCourse.instructorID?.displayName
                    : ""
                }
                title={prereqCourse?.title}
                imageUrl={prereqCourse?.imageUrl}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CoursePrerequisites;
