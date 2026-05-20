import DetailsBox from "../DetailsBox";
import { DataCourse } from "@/types/course";

interface Props {
  course: DataCourse;
}

const CourseHeader = ({ course }: Props) => {
  return (
    <div className="bg-white p-9 flex flex-col gap-y-6 rounded-3xl">
      <h1 className="text-2xl font-medium">{course?.title}</h1>
      <p className="text-sm font-normal leading-[160%] text-right">
        {course?.description}
      </p>
      <div className="bg-white m-4 rounded-xl flex flex-row justify-between border border-Primary-7 p-6 lg:mx-0">
        <DetailsBox course={course} />
      </div>
    </div>
  );
};

export default CourseHeader;
