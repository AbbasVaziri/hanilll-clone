import SaveFillIcon from "@/components/icons/SaveFillIcon";
import Image from "next/image";
import Link from "next/link";

interface Props {
  image: string;
  title: string;
  author: string;
  authorImage: string;
  link: string;
  bookmarkId: string;
  isBookmark: (bookmarkId: string) => void;
  type?: "course" | "event";
}
const SaveCard = ({
  image,
  title,
  author,
  authorImage,
  link,
  isBookmark,
  bookmarkId,
  type = "course",
}: Props) => {
  const href = type === "event" ? `/${link}` : `/course/${link}`;
  return (
    <div className=" my-6 p-3 border border-Neutral-4 rounded-lg">
      <div className="flex  items-start justify-between">
        <div onClick={() => isBookmark(bookmarkId)} className="cursor-pointer">
          <SaveFillIcon />
        </div>
        <Link href={href} className="flex items-center gap-2">
          <div className="flex flex-col justify-between gap-3 max-w-8/12">
            <div className="text-right">{title}</div>
            <div className="flex items-center gap-2 justify-end">
              <div>{author}</div>
              <div>
                <Image
                  src={authorImage || "/images/teacher-default.png"}
                  width={24}
                  height={24}
                  alt="instructor"
                  className="rounded-sm object-cover aspect-square w-6 h-6"
                />
              </div>
            </div>
          </div>
          <div>
            <Image
              width={80}
              height={80}
              src={image}
              alt={title}
              className="rounded-lg object-cover aspect-square"
            />
          </div>
        </Link>
      </div>
    </div>
  );
};

export default SaveCard;
