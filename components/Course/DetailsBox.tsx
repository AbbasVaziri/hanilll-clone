import { NextPage } from "next";
import StarIcon from "../icons/StarIcon";
import TeacherCourseIcon from "../icons/TeacherCourseIcon";
import CheckListIcon from "../icons/CheckListIcon";
import { DataCourse } from "@/types/course";
import StarDesIcon from "../icons/StarDesIcon";
import TeacherDesCourseIcon from "../icons/TeacherDesCourseIcon";
import CheckListDesIcon from "../icons/CheckListDesIcon";

interface Props {
  course: DataCourse;
}

const DetailsBox: NextPage<Props> = ({ course }) => {
  return (
    <>
      <div className="flex flex-col lg:flex-row gap-2 lg:gap-4 justify-center text-center lg:text-right">
        <p className="mx-auto lg:hidden">
          <StarIcon />
        </p>
        <p className="mx-auto hidden lg:block">
          <StarDesIcon />
        </p>
        <div className=" flex flex-col gap-2">
          <p className="text-Neutral-8 text-sm font-normal leading-[110%]">
            امتیاز دوره
          </p>
          <span className="flex flex-row items-center gap-1 justify-center text-Primary-7 text-center text-sm font-medium leading-[110%] lg:justify-start lg:text-right">
            {course?.avgRate ?? 0}
            <p className="text-Primary-7 text-center text-sm font-medium leading-[110%]">
              ({course?.totalRates ?? 0} نظر)
            </p>
          </span>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-2 lg:gap-4 justify-center text-center lg:text-right">
        <p className="mx-auto lg:hidden">
          <TeacherCourseIcon />
        </p>
        <p className="mx-auto hidden lg:block">
          <TeacherDesCourseIcon />
        </p>
        <div className=" flex flex-col gap-2">
          <p className="text-Neutral-8 text-sm font-normal leading-[110%]">
            شرکت کنندگان
          </p>
          <p className="text-Primary-7 text-center text-sm flex justify-center gap-1  font-medium leading-[110%] lg:justify-start">
            <span>{course?.numberOfParticipants ?? 0}</span>
            نفر
          </p>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-2 lg:gap-4 justify-center text-center lg:text-right">
        <p className="mx-auto lg:hidden">
          <CheckListIcon />
        </p>
        <p className="mx-auto hidden lg:block">
          <CheckListDesIcon />
        </p>
        <div className=" flex flex-col gap-2">
          <p className="text-Neutral-8 text-sm font-normal leading-[110%]">
            تعداد جلسات
          </p>
          <p className="text-Primary-7 text-center text-sm font-medium leading-[110%] lg:text-right">
            {course?.totalEpisodes ?? 0}
          </p>
        </div>
      </div>
    </>
  );
};

export default DetailsBox;
