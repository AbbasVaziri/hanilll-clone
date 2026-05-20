"use client";

import { useParams } from "next/navigation";
import InsructorPage from "@/components/Instructor/InstructorPage";
import { useFetchMetaData } from "@/components/hooks/useFetchMetaData";
import LoadingComponents from "@/components/Utils/Loading";

type Instructor = {
  username: string;
  displayName?: string;
  bio?: string;
};

interface INSTRUCTOR_RESPONSE {
  instructor?: Instructor;
}

export default function Page() {
  const { slug } = useParams<{ slug: string }>();

  const { loading, error } = useFetchMetaData<INSTRUCTOR_RESPONSE>({
    endpoint: "instructors",
    slug: slug ?? "",
    defaultTitle: "مربی | هانیل",
    defaultDesc: "مشاهده اطلاعات مربی در هانیل.",
    getTitle: (d) => {
      const instructor = d?.instructor;
      const name = instructor?.displayName || instructor?.username || "مربی";
      return `صفحه ${name} | هانیل`;
    },
    getDescription: (d) => d?.instructor?.bio || "",
  });

  if (loading) return <LoadingComponents />;
  if (error)
    return (
      <p className=" w-screen h-[50dvh] flex items-center justify-center">
        {error}
      </p>
    );

  return <InsructorPage />;
}
