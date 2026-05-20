import SaveFillIcon from "@/components/icons/SaveFillIcon";
import { NextPage } from "next";
import Image from "next/image";
import Link from "next/link";

interface Props {
  image: string;
  displayName: string;
  username: string;
  expertise: string;
  link: string;
  isBookmark: (bookmarkId: string) => void;
  bookmarkId: string;
}

const InstructorCard = ({
  image,
  username,
  displayName,
  expertise,
  link,
  isBookmark,
  bookmarkId,
}: Props) => {
  return (
    <div className="my-6 p-3 border border-Neutral-4 rounded-lg">
      <div className="flex items-start justify-between">
        <div onClick={() => isBookmark(bookmarkId)} className="cursor-pointer">
          <SaveFillIcon />
        </div>
        <Link href={link} className="flex  items-center gap-2">
          <div className="flex flex-col justify-between gap-4 ">
            <div className="text-right">{displayName}</div>
            <div className="text-xs ml-auto text-right w-fit">{expertise}</div>
          </div>
          <div>
            <Image
              width={56}
              height={56}
              src={image}
              alt={username}
              className="rounded-full object-cover aspect-square"
            />
          </div>
        </Link>
      </div>
    </div>
  );
};

export default InstructorCard;
