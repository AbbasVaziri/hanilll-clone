"use client";

import InstructorCourseCard from "./InstructorCourseCard";
import { Course } from "@/types/course";

interface CourseCardData {
  _id: string;
  title: string;
  status?: string;
  releaseStatus?: string;
  numberOfParticipants?: number;
  commentCount?: number;
  categoryID?: { title: string };
  imageUrl?: string;
  eventStartDate?: string;
  holdingType?: "online" | "inPerson" | "combined";
}

interface InstructorCourseListProps {
  className?: string;
  courses: (Course | CourseCardData)[];
  loading: boolean;
  setShowSetting: (show: boolean, courseId: string) => void;
  type?: "course" | "event";
  options: {
    id: string;
    label: string;
    icon?: React.ReactNode;
    onClick: (id: string) => void;
  }[];
}

export default function InstructorCourseList({
  className,
  courses,
  loading,
  setShowSetting,
  type = "course",
  options,
}: InstructorCourseListProps) {
  return (
    <div
      className={`pb-20 lg:p-8 gap-4 grid lg:grid-cols-2 xl:grid-cols-3 ${className}`}
    >
      {courses.length > 0 &&
        !loading &&
        courses.map((course) => (
          <InstructorCourseCard
            key={course._id}
            title={course.title}
            status={
              type === "event"
                ? "releaseStatus" in course
                  ? course.releaseStatus
                  : undefined
                : course.status
            }
            numberOfParticipants={course.numberOfParticipants?.toString()}
            categoryID={course.categoryID}
            imageUrl={course.imageUrl || "/images/default-course-image.png"}
            commentCount={course.commentCount?.toString() || "0"}
            setShowSetting={setShowSetting}
            id={course._id}
            type={type}
            eventStartDate={
              "eventStartDate" in course ? course.eventStartDate : undefined
            }
            options={options}
          />
        ))}
    </div>
  );
}
