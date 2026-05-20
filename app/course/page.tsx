import { Suspense } from "react";
import CoursePageContent from "@/components/Course/CoursePageContent";

interface PageProps {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

async function page({ searchParams }: PageProps) {
  const resolvedSearchParams = await searchParams;

  return (
    <div>
      <Suspense>
        <CoursePageContent searchParams={resolvedSearchParams} />
      </Suspense>
    </div>
  );
}

export default page;
