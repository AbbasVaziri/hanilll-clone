import Image from "next/image";
import CheckIcon from "../icons/CheckIcon";
import Link from "next/link";

type MyCourseProps = {
  title: string;
  image: string;
  instructor: {
    displayName?: string;
    username?: string;
    imageUrl?: string;
  };
  id: string;
  type?: "course" | "event";
} & (
  | {
      type: "course";
      progress: number;
      isDone: boolean;
    }
  | {
      type: "event";
      eventDate?: string;
      isExpired?: boolean;
    }
);

export default function MyCourse(props: MyCourseProps) {
  const { title, image, instructor, id, type = "course" } = props;
  const href = type === "course" ? `/course/${id}` : `/events/${id}`;

  return (
    <Link
      href={href}
      className="p-3 text-Generic-Black border border-Neutral-6 rounded-2xl flex flex-col bg-white cursor-pointer"
    >
      <div className="flex gap-4">
        <Image
          src={image}
          width={88}
          height={88}
          alt=""
          sizes="88"
          className="object-cover aspect-square rounded-lg"
        />
        <div className="flex flex-col justify-between lg:py-[13px]">
          <h3 className="">{title}</h3>
          <div className="flex gap-2 items-center">
            <Image
              src={instructor?.imageUrl || "/images/teacher-default.png"}
              width={24}
              height={24}
              sizes="24"
              alt="instructor"
              className="rounded-sm object-cover aspect-square"
            />
            <p className="text-sm font-normal">
              {instructor?.displayName || instructor?.username || ""}
            </p>
          </div>
        </div>
      </div>

      {type === "course" && "progress" in props ? (
        <>
          {props.isDone ? (
            <div className="mt-4 h-8 bg-surface-PositiveLight flex gap-1.5 px-4 py-2 items-center justify-center w-fit border border-Polar-Green-7 rounded-lg text-Polar-Green-7 font-normal text-xs self-end lg:text-content-OnPositiveLightSecondary">
              <CheckIcon color="secondary" />
              <p>تکمیل شده</p>
            </div>
          ) : (
            <div className="mt-4">
              <div className="flex mb-2">
                <p className="text-xs mr-1">{props.progress}% پیشرفت</p>
              </div>
              <div className="w-full h-2 bg-Neutral-4 rounded-full overflow-hidden">
                <div
                  className="h-full bg-Primary-6 rounded-full transition-all duration-300"
                  style={{
                    width: `${props.progress}%`,
                    marginLeft: "auto",
                    marginRight: "0",
                  }}
                />
              </div>
            </div>
          )}
        </>
      ) : type === "event" && "eventDate" in props ? (
        <div className="flex items-center justify-between mt-4">
          {props.isExpired ? (
            <div className="bg-content-Disabled text-content-grayDark px-4 py-2 rounded-lg font-normal text-xs mr-auto">
              <p>برگزار شده</p>
            </div>
          ) : (
            props.eventDate && (
              <div className="text-xs text-content-grayDark mb-[10px] mt-1">
                <p>{props.eventDate}</p>
              </div>
            )
          )}
        </div>
      ) : null}
    </Link>
  );
}
