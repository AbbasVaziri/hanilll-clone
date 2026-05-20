"use client";
import { useParams } from "next/navigation";
import SingleCoursePage from "@/components/Course/SingleCourse/SingleCourse";
import LoadingComponents from "@/components/Utils/Loading";
import { Course } from "@/types/course";
import { useFetchMetaData } from "@/components/hooks/useFetchMetaData";
import CourseSchema from "@/components/Course/SingleCourse/CourseSchema";

interface DEFAULT_COURSE {
  course: Course;
}

export default function Page() {
  const { id } = useParams<{ id: string }>();

  const { data, loading, error } = useFetchMetaData<DEFAULT_COURSE>({
    endpoint: "courses",
    slug: id as string,
    defaultTitle: "دوره | هانیل",
    defaultDesc: "مشاهده اطلاعات دوره در هانیل.",

    getTitle: (d) => `دوره ${d?.course?.title} | هانیل`,
    getDescription: (d) => d?.course?.metaDescription,
  });

  if (loading) return <LoadingComponents />;
  if (error)
    return (
      <p className=" w-screen h-[50dvh] flex items-center justify-center">
        {error}
      </p>
    );

  return (
    <>
      <SingleCoursePage />
      {data && <CourseSchema courseData={data.course} />}
    </>
  );
}
