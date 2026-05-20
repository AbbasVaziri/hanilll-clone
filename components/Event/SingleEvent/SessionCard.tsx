"use client";

import { EventSession } from "@/types/event";
import moment from "jalali-moment";
import Image from "next/image";
import skyRoomIcon from "@/public/images/onlineStreamingServicesIcons/skyRoomIcon.png";
import TitleIcon from "@/components/icons/Events/TitleIcon";
import LocationIcon from "@/components/icons/LocationIcon";
import UpChevronIcon from "@/components/icons/Events/UpChevronIcon";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import BlueLocationIcon from "@/components/icons/Events/BlueLocationIcon";
import LinkForm from "@/components/reusableComponents/LinkForm";

interface SessionCardProps {
  session: EventSession;
  isEnrolled?: boolean;
}

const normalizeTimestamp = (timestamp?: number) => {
  if (typeof timestamp !== "number" || Number.isNaN(timestamp)) {
    return null;
  }
  const asString = timestamp.toString();
  if (asString.length === 10) return timestamp * 1000;
  if (asString.length === 13) return timestamp;
  if (timestamp > 0 && timestamp < 1e12) return timestamp * 1000;
  if (timestamp > 0) return timestamp;
  return null;
};

const formatTime = (timestamp?: number) => {
  const normalized = normalizeTimestamp(timestamp);
  if (!normalized) return "--:--";
  const date = new Date(normalized);
  if (Number.isNaN(date.getTime())) return "--:--";
  const hours = date.getHours().toString().padStart(2, "0");
  const minutes = date.getMinutes().toString().padStart(2, "0");
  return `${hours}:${minutes}`;
};

export default function SessionCard({
  session,
  isEnrolled = false,
}: SessionCardProps) {
  if (!session) return null;
  const sessionLat =
    typeof session.address?.lat === "number" ? session.address.lat : null;
  const sessionLng =
    typeof session.address?.long === "number" ? session.address.long : null;
  return (
    <div key={session._id} className="pt-4 pb-8 flex flex-col gap-4">
      <div className="flex gap-1 text-content-grayDark text-sm font-normal">
        <span>
          {(() => {
            const normalized = normalizeTimestamp(session.startTime);
            if (!normalized) return "نامشخص";
            const date = moment(normalized);
            return date.isValid()
              ? date.locale("fa").format("jD jMMMM")
              : "نامشخص";
          })()}
        </span>
        <span>-</span>
        <span>{formatTime(session.startTime)}</span>
        <span>تا</span>
        <span>{formatTime(session.endTime)}</span>
      </div>
      <div className="flex gap-1 items-center text-content-Primary">
        <TitleIcon />
        <p className="font-medium text-lg">{session.title}</p>
      </div>
      <p className="font-normal text-sm text-content-grayDark">
        {session.description}
      </p>
      {isEnrolled &&
        session.holdingType === "online" &&
        session.platformLink && (
          <div className="flex items-center p-2 bg-background gap-1 rounded-xl">
            <Image
              src={skyRoomIcon}
              alt={"skyRoom"}
              className="w-[20px] h-[20px]"
            />
            <p className="text-sm font-normal text-content-grayDark">
              پلتفرم {session.platformTitle}
            </p>
            <LinkForm
              type="border"
              className="mr-auto h-8 w-20 flex justify-center items-center !text-xs !font-medium !p-0"
              href={session.platformLink}
            >
              لینک جلسه
            </LinkForm>
          </div>
        )}
      {isEnrolled && session.holdingType === "inPerson" && (
        <Accordion
          type="single"
          className="p-2 bg-background rounded-xl"
          collapsible
        >
          <AccordionItem value="item-1">
            <AccordionTrigger className="group py-0 hover:no-underline">
              <div className="flex items-center w-full gap-1">
                <LocationIcon />
                <p className="text-sm font-normal text-content-grayDark">
                  {session.address?.locationTitle}
                </p>
                <div className="mr-auto transition-transform duration-300 ease-in-out rotate-180 group-data-[state=open]:rotate-0">
                  <UpChevronIcon />
                </div>
              </div>
            </AccordionTrigger>
            <AccordionContent
              className="overflow-hidden text-sm transition-all duration-300
                        data-[state=closed]:animate-accordion-up 
                        data-[state=open]:animate-accordion-down
                        pb-0"
            >
              <p className="font-normal text-sm mt-3">
                {session.address?.detail}
              </p>
              <LinkForm
                type="border"
                className="flex gap-1 !py-2 !px-2 items-center !text-xs !font-medium mt-4 justify-center lg:justify-self-start"
                href={
                  sessionLat !== null && sessionLng !== null
                    ? `https://nshn.ir/?lat=${encodeURIComponent(
                        String(sessionLat),
                      )}&lng=${encodeURIComponent(String(sessionLng))}`
                    : "#"
                }
              >
                <BlueLocationIcon />
                <p>مشاهده روی نقشه</p>
              </LinkForm>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      )}
    </div>
  );
}
