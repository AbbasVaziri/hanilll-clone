import React from "react";
import Image from "next/image";
import Link from "next/link";
import { InstructorClass } from "@/types/Instructor";

type CoachCardProps = Pick<
  InstructorClass,
  | "_id"
  | "imageUrl"
  | "displayName"
  | "username"
  | "expertise"
  | "numberOfCourses"
  | "totalLearners"
  | "numberOfEvents"
>;

function isPersian(text: string) {
  return /[\u0600-\u06FF]/.test(text);
}

const CoachCard: React.FC<CoachCardProps> = ({
  _id,
  imageUrl,
  displayName,
  username,
  expertise,
  numberOfCourses,
  totalLearners,
  numberOfEvents,
}) => {
  return (
    <div className="xil:w-[300px] w-full rounded-lg border border-Neutral-500 flex flex-col justify-between">
      <Link
        className="flex rounded-lg p-2 gap-2 flex-1"
        href={`/instructors/${username}`}
      >
        <Image
          src={imageUrl}
          alt={username}
          width={128}
          height={128}
          className="rounded-md object-cover w-28 h-28 xl:w-32 xl:h-32"
        />
        <div className="lg:w-[148px] flex flex-col justify-between lg:py-1 py-2">
          <span className="font-semibold flex items-center line-clamp-1  max-w-[120px] lg:max-w-[140px]">
            {displayName}
          </span>
          <div className="flex flex-col lg:gap-3 gap-2">
            <span className="text-sm truncate overflow-hidden text-ellipsis max-w-[120px] lg:max-w-[140px]">
              {username}
            </span>
            <div className="relative group w-fit">
              <p
                className="w-fit max-w-[120px] rounded-full bg-background text-xs py-2 px-4 text-Generic-Black text-center font-medium overflow-hidden whitespace-nowrap text-ellipsis cursor-pointer"
                dir={isPersian(expertise) ? "rtl" : "ltr"}
              >
                {expertise}
              </p>
              <span
                className="absolute z-10 left-1/2 -translate-x-1/2 bottom-full mb-2 hidden group-hover:flex bg-Generic-Black text-white text-xs rounded-lg px-3 py-2 whitespace-pre-line max-w-xs shadow-lg"
                dir={isPersian(expertise) ? "rtl" : "ltr"}
              >
                {expertise}
              </span>
            </div>
          </div>
        </div>
      </Link>
      <div className="flex bg-background rounded-b-lg h-[33px]">
        <div className="flex justify-center items-center border-l  w-full gap-2">
          <span className="font-bold text-sm">{numberOfCourses}</span>
          <span className="text-gray-secondary text-xs">دوره</span>
        </div>
        <div className="flex justify-center items-center border-l w-full gap-2">
          <span className="font-bold text-sm">{numberOfEvents ?? 0}</span>
          <span className="text-gray-secondary text-xs">رویداد</span>
        </div>
        <div className="flex justify-center items-center  w-full gap-2">
          <span className="font-bold text-sm">{totalLearners}</span>
          <span className="text-gray-secondary text-xs">فراگیر</span>
        </div>
      </div>
    </div>
  );
};

export default CoachCard;
