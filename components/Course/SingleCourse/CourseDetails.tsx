import DetailsBox from "../DetailsBox";
import { DataCourse } from "@/types/course";

interface Props {
  course: DataCourse;
}

const CourseDetails = ({ course }: Props) => {
  return (
    <div className="bg-white m-4 p-4 rounded-xl flex flex-row justify-between">
      <DetailsBox course={course} />
    </div>
  );
};

export default CourseDetails;
