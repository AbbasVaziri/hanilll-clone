import Image from "next/image";
import Link from "next/link";
import React from "react";

interface Props {
  link: string;
  imageUrl: string;
  creator: string;
  position: string;
}

const InstructorEventCart = ({ link, imageUrl, creator, position }: Props) => {
  return (
    <>
      <Link
        href={`${link}`}
        className="flex flex-row w-full gap-2 border lg:border-none p-2 border-border-Primary rounded-lg lg:p-0 lg:rounded-none"
      >
        <Image
          src={imageUrl}
          alt="course"
          width={56}
          height={56}
          className="rounded object-cover w-[56px] h-[56px]"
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
    </>
  );
};

export default InstructorEventCart;
