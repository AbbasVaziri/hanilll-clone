import { EventCourse } from "@/types/event";
import Image from "next/image";
import Link from "next/link";

export default function EventGiftCourses({
  course,
  className,
}: {
  course: EventCourse;
  className?: string;
}) {
  return (
    <Link
      href={`/course/${course.slug}`}
      className={`flex gap-2 items-center cursor-pointer ${className}`}
    >
      <Image
        className="rounded-md object-cover lg:w-10 w-8 lg:h-10 h-8"
        src={course.imageUrl}
        alt={course.title}
        width={40}
        height={40}
      />
      <h3 className="font-normal lg:text-sm text-xs text-content-Primary">
        {course.title}
      </h3>
    </Link>
  );
}
