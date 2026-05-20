import moment from "jalali-moment";
import Image from "next/image";
import InstructorIcon from "../icons/InstructorIcon";
import CategoryIcon2 from "../icons/CategoryIcon2";
import LocationIcon from "../icons/LocationIcon";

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

interface EventCard2Props {
  entityID: {
    entityType: string;
    entityID: string;
    _id: string;
    details: {
      _id: string;
      title: string;
      imageURL: string;
      startTime: number;
      description?: string;
      category?: {
        _id: string;
        title: string;
      };
      isOnline?: boolean;
      status?: string;
      city?: string;
      province?: string;
      companions?: any[];
      avgRate?: number;
      tags?: any[];
      sessions?: any[];
      userID?: {
        _id?: string;
        USERID?: number;
        phoneNumber?: string;
        income?: number;
        name?: string;
        [key: string]: any;
      };
      finishTime?: number;
      startDate?: number;
      [key: string]: any;
    };
    [key: string]: any;
  };
  className?: string;
}

export default function EventCard2({ entityID, className }: EventCard2Props) {
  if (!entityID || !entityID.details) return null;

  const event = entityID.details;
  const holdingType = event.isOnline ? "آنلاین" : "حضوری";

  // Determine status based on event status field
  const getEventStatus = () => {
    if (!event.status) return null;

    // Map status values
    if (event.status === "approve" || event.status === "active") {
      // For active events, show free or price (if available)
      // return (
      //   <div className="text-end pt-1 pb-3 px-4">
      //     <p className="font-semibold text-Primary-6">رایگان</p>
      //   </div>
      // );
    }

    if (event.status === "soldOut") {
      return (
        <div className="bg-surface-WarningLight w-full font-normal text-sm mt-2 py-2 px-4 text-Sunset-Orange-6">
          <p>ظرفیت بلیت‌های این رویداد تمام شده است.</p>
        </div>
      );
    }

    if (event.status === "expired") {
      return (
        <div className="bg-Neutral-6 w-full font-normal text-sm mt-2 py-2 px-4 text-content-grayDark">
          <p>این رویداد برگزار شده است.</p>
        </div>
      );
    }

    return null;
  };

  // Use entityID for external link
  const eventID = entityID.entityID || event._id;
  const eventLink = `https://events.hanil.life/?eventID=${eventID}`;

  return (
    <a
      href={eventLink}
      className={`min-w-[300px] border border-border-Secondary
         rounded-2xl overflow-hidden w-full flex flex-col  ${className} `}
    >
      <div>
        {/* <Image
          src={event.imageURL}
          alt="event"
          className="w-full object-cover h-[170px]"
          width={300}
          height={200}
        /> */}
        <img
          src={event.imageURL}
          alt="event"
          className="w-full object-cover h-[170px]"
          width={300}
          height={200}
        />
      </div>
      <div className="mt-3 px-4">
        <div className="flex gap-2 min-h-[19px]">
          {event.isOnline && (
            <p className="text-Primary-8 bg-Primary-2 px-2 py-0.5 rounded-sm font-normal text-[10px]">
              رویداد آنلاین
            </p>
          )}
        </div>
        <p className="text-xs font-normal mt-3">
          {event.startTime ? convertTimestamp(event.startTime) : ""}
        </p>
        <h2 className="font-semibold mt-2">{event.title}</h2>
        <div className="mt-12 font-medium text-xs text-content-grayDark flex flex-col gap-3 [&>*]:flex [&>*]:gap-2">
          {event.userID?.name && (
            <div>
              <InstructorIcon />
              <p>{event.userID.name}</p>
            </div>
          )}
          {event.category && (
            <div>
              <CategoryIcon2 />
              <p>{event.category.title || ""}</p>
            </div>
          )}
          <div>
            <LocationIcon />
            <p>{holdingType}</p>
          </div>
        </div>
      </div>
      <div className="mt-auto">{getEventStatus()}</div>
    </a>
  );
}
