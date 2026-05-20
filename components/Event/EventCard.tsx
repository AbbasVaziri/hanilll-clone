import { Event } from "@/types/event";
import moment from "jalali-moment";
import separator from "../Utils/separator";
import Image from "next/image";
import InstructorIcon from "../icons/InstructorIcon";
import LocationIcon from "../icons/LocationIcon";
import CategoryIcon2 from "../icons/CategoryIcon2";
import Link from "next/link";

export function convertTimestamp(timestamp: number | undefined | null): string {
  if (!timestamp || timestamp <= 0) return "تاریخ نامعتبر";

  let timestampMs: number;
  if (timestamp.toString().length === 10) {
    timestampMs = timestamp * 1000;
  } else {
    timestampMs = timestamp;
  }

  // Validate timestamp is reasonable (between 1970 and 2100)
  const minTimestamp = 0; // Jan 1, 1970
  const maxTimestamp = 4102444800000; // Jan 1, 2100
  if (timestampMs < minTimestamp || timestampMs > maxTimestamp) {
    return "تاریخ نامعتبر";
  }

  try {
    const convertedDateAndTime = moment(timestampMs)
      .locale("fa")
      .format("dddd D MMMM YYYY ساعت HH:mm");
    return convertedDateAndTime;
  } catch (error) {
    console.error("Error converting timestamp:", error, timestamp);
    return "تاریخ نامعتبر";
  }
}

export default function EventCard({
  event,
  className,
}: {
  event: Event;
  className?: string;
}) {
  const holdingType = {
    online: "آنلاین",
    inPerson: event.address?.filter((object) => object.mainAddress === true)[0]
      ?.city,
    combined: "حضوری و آنلاین",
  };

  if (!event) return null;

  const eventStatus = {
    active: (
      <div className="text-end pt-1 pb-3 px-4">
        {event.minimumPrice === 0 ? (
          <p className="font-semibold text-Primary-6">رایگان</p>
        ) : (
          <p>
            <span className="font-semibold ml-1">
              {separator(event.minimumPrice)}
            </span>
            تومان
          </p>
        )}
      </div>
    ),
    soldOut: (
      <div className="bg-surface-WarningLight w-full font-normal text-sm mt-2 py-2 px-4 text-Sunset-Orange-6">
        <p>ظرفیت بلیت‌های این رویداد تمام شده است.</p>
      </div>
    ),
    expired: (
      <div className="bg-Neutral-6 w-full font-normal text-sm mt-2 py-2 px-4 text-content-grayDark">
        <p>این رویداد برگزار شده است.</p>
      </div>
    ),
  };

  return (
    <Link
      href={"/events/" + event.slug}
      className={`min-w-[300px] border border-border-Secondary
         rounded-2xl overflow-hidden w-full flex flex-col  ${className} `}
    >
      <div>
        <Image
          src={event.imageURL}
          alt="event"
          className="w-full object-cover h-[170px]"
          width={300}
          height={200}
        />
      </div>
      <div className="mt-3 px-4">
        <div className="flex gap-2 min-h-[19px]">
          {event.holdingType === "online" && (
            <p className="text-Primary-8 bg-Primary-2 px-2 py-0.5 rounded-sm font-normal text-[10px]">
              رویداد آنلاین
            </p>
          )}
          {event.hasGift && event.status === "active" && (
            <p className="text-Polar-Green-8 bg-content-OnPositiveSecondary px-2 py-0.5 rounded-sm font-normal text-[10px]">
              دوره هدیه
            </p>
          )}
        </div>
        <p className="text-xs font-normal mt-3">
          {event.startTime ? convertTimestamp(event.startTime) : "تاریخ نامشخص"}
        </p>
        <h2 className="font-semibold mt-2 line-clamp-1">{event.title}</h2>
        <div className="mt-12 font-medium text-xs text-content-grayDark flex flex-col gap-3 [&>*]:flex [&>*]:gap-2">
          <div>
            <InstructorIcon />
            {(event.instructors ?? [])
              .map((item) => item.instructorID?.displayName)
              .filter(Boolean)
              .join(", ") || ""}
          </div>
          <div>
            <CategoryIcon2 />
            <p>{event.categoryID?.title || ""}</p>
          </div>
          <div>
            <LocationIcon />
            <p>{holdingType[event.holdingType]}</p>
          </div>
        </div>
      </div>
      <div className="mt-auto">{eventStatus[event.status]}</div>
    </Link>
  );
}
