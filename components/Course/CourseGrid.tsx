import React from "react";
import { Course } from "@/types/course";
import { Event } from "@/types/event";
import CourseCard from "@/components/ListCourse/CardListCourse";
import EventCard from "@/components/Event/EventCard";

interface CourseGridProps {
  data: (Course | Event)[];
  type: "course" | "event";
  loading: boolean;
  error: string | null;
  urlParamsProcessed: boolean;
}

const CourseGrid: React.FC<CourseGridProps> = ({
  data,
  type,
  loading,
  error,
  urlParamsProcessed,
}) => {
  if (loading || !urlParamsProcessed) {
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-white bg-opacity-80 z-50">
        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-Primary-6"></div>
      </div>
    );
  }

  if (error) {
    return <div className="text-center text-red-500 my-12">{error}</div>;
  }

  if (data.length === 0) {
    return (
      <div className="col-span-full text-center py-12">
        <p className="text-gray-500">
          هیچ {type === "course" ? "دوره‌ای" : "رویدادی"} با فیلترهای انتخابی
          یافت نشد
        </p>
      </div>
    );
  }

  return (
    <>
      {data.map((item, index) =>
        type === "course" ? (
          <CourseCard
            key={(item as Course)._id ?? (item as any).id ?? `course-${index}`}
            course={item as Course}
          />
        ) : (
          <EventCard
            key={(item as Event)._id ?? (item as any).id ?? `event-${index}`}
            event={item as Event}
          />
        ),
      )}
    </>
  );
};

export default CourseGrid;
