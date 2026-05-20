import InstructorCard from "@/components/Course/InstructorCard";
import IntroductionIcon from "@/components/icons/IntroductionIcon";
import { DataCourse } from "@/types/course";

interface Props {
  course: DataCourse;
  desktop?: boolean;
}

const CourseInstructor = ({ course, desktop }: Props) => {
  const containerId = desktop ? "teacherD" : "teacher";
  const containerClasses = desktop
    ? "lg:rounded-3xl lg:bg-white lg:my-6 flex flex-col gap-6 py-10 px-9"
    : "rounded-t-4xl bg-white flex flex-col gap-6 py-6 px-4 pb-18";

  return (
    <div id={containerId} className={containerClasses}>
      <div className="flex gap-2 items-center flex-row">
        <IntroductionIcon />
        <p className="text-Generic-Black text-lg font-medium leading-[110%]">
          مربی دوره
        </p>
      </div>
      <div className="lg:w-1/2 lg:ml-auto">
        <InstructorCard
          creator={course?.instructorID?.displayName}
          position={course?.instructorID?.expertise}
          link={`/instructors/${course?.instructorID?.username}`}
          imageUrl={course?.instructorID?.imageUrl}
        />
      </div>
    </div>
  );
};

export default CourseInstructor;
