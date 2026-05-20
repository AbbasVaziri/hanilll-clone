import Image from "next/image";
import Link from "next/link";
import { convertTimestamp } from "../../Event/EventCard";

interface MyEventProps {
  title: string;
  image: string;
  instructor: {
    instructorID: {
      displayName?: string;
      username?: string;
      imageUrl?: string;
    };
    commission: number;
  }[];
  startedDateTime: number;
  id: string;
}

export default function MyEvent({
  title,
  image,
  instructor,
  id,
  startedDateTime,
}: MyEventProps) {
  const primaryInstructor = instructor[0]?.instructorID;

  return (
    <Link
      href={`/events/${id}`}
      className="p-3 text-Generic-Black rounded-2xl flex flex-col bg-white cursor-pointer"
    >
      <div className="flex gap-4">
        <Image
          src={image || "/images/default-event.png"}
          width={88}
          height={88}
          alt={title}
          sizes="88px"
          className="aspect-square rounded-lg object-cover"
        />
        <div className="flex flex-col justify-between flex-1">
          <h3 className="text-base font-medium text-[#141414]">{title}</h3>

          <div className="flex items-center gap-2">
            <Image
              src={primaryInstructor?.imageUrl || "/images/teacher-default.png"}
              width={24}
              height={24}
              sizes="24px"
              alt={primaryInstructor?.displayName || "Instructor"}
              className="aspect-square rounded-sm object-cover"
            />
            <span className="text-sm text-[#141414]">
              {primaryInstructor?.displayName ||
                primaryInstructor?.username ||
                "نامشخص"}
            </span>
          </div>
          <p className="text-xs text-[#434343] pl-0 hidden lg:block">
            {startedDateTime
              ? convertTimestamp(startedDateTime)
              : "تاریخ نامشخص"}
          </p>
        </div>
      </div>
      <p className="text-xs text-[#434343] pl-0 mt-3 lg:hidden">
        {startedDateTime ? convertTimestamp(startedDateTime) : "تاریخ نامشخص"}
      </p>
    </Link>
  );
}
