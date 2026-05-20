import Image from "next/image";
import React, { useState } from "react";
import TeacherIcon from "../../icons/TeacherIcon";
import Link from "next/link";

interface Props {
  title: string;
  creator: string;
  imageUrl: string;
  link: string;
}

const CardCourse = ({ title, creator, imageUrl, link = "#" }: Props) => {
  const [imageError, setImageError] = useState(false);
  return (
    <div className="p-2 rounded-lg flex border border-Neutral-400 bg-white gap-2">
      <Link href={`${link}`} className="flex md:flex-row w-full gap-2">
        <Image
          src={imageError ? "/images/default-course-image.png" : imageUrl}
          alt="course"
          width={105}
          height={60}
          className="rounded w-[84px] h-[48px] lg:w-[105px] lg:h-[60px] object-cover"
          onError={() => setImageError(true)}
        />
        <div className="flex flex-col gap-2 justify-center">
          <p className="line-clamp-1 text-xs font-medium leading-[160%]">
            {title}
          </p>
          <div className="flex gap-2 items-center md:flex-row">
            <TeacherIcon />
            <p className="text-Neutral-700 text-xs font-normal leading-[110%]">
              {creator}
            </p>
          </div>
        </div>
      </Link>
    </div>
  );
};

export default CardCourse;
