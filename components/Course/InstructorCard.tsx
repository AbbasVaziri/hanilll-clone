import { NextPage } from "next";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

interface Props {
  position: string;
  creator: string;
  imageUrl: string;
  link: string;
}

const InstructorCard: NextPage<Props> = ({
  position,
  creator,
  imageUrl,
  link = "#",
}) => {
  const [imageError, setImageError] = useState(false);
  return (
    <div className="p-2 rounded-lg flex border border-Neutral-400 bg-white gap-2">
      <Link href={`${link}`} className="flex flex-row w-full gap-2">
        <Image
          src={imageError ? "/default-avatar.png" : imageUrl}
          alt="course"
          width={56}
          height={56}
          className="rounded object-cover w-[56px] h-[56px]"
          onError={() => setImageError(true)}
        />
        <div className="flex flex-col gap-2 justify-center">
          <p className="line-clamp-1 text-base font-medium leading-[160%] text-right">
            {creator}
          </p>
          <div className="flex gap-2 items-center">
            <p className="text-Neutral-700 text-xs font-normal leading-[110%]">
              {position}
            </p>
          </div>
        </div>
      </Link>
    </div>
  );
};

export default InstructorCard;
