import Image from "next/image";
import React from "react";
import AvatorInstructorIcon from "../icons/AvatorInstructorIcon";
import Link from "next/link";
import { useState } from "react";

interface Props {
  description: string;
  creator: string;
  imageUrl: string;
  link: string;
  className?: string;
}

const CourseShopCard = ({
  description,
  creator,
  imageUrl,
  link = "#",
  className,
}: Props) => {
  const [imageError, setImageError] = useState(false);
  return (
    <Link
      href={link}
      className={`p-2 rounded-lg flex flex-row gap-2 ${className}`}
    >
      <div className="flex flex-col justify-center shrink-0 w-[121px] h-[68px] overflow-hidden rounded-lg">
        <Image
          src={imageError ? "/images/default-course-image.png" : imageUrl}
          alt="course"
          width={121}
          height={68}
          className="w-full h-full object-cover"
          onError={() => setImageError(true)}
        />
      </div>
      <div className="flex flex-col justify-between lg:h-[76px] h-[68px]">
        <p className="line-clamp-2 font-normal leading-[160%] text-sm lg:text-base">
          {description}
        </p>
        <div className="flex gap-1 items-center flex-row">
          <AvatorInstructorIcon />
          <p className="text-Neutral-700 text-xs font-normal leading-[110%]">
            {creator}
          </p>
        </div>
      </div>
    </Link>
  );
};

export default CourseShopCard;
