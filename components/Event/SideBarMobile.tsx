"use client";

import { useEffect } from "react";
import { Event } from "@/types/event";
import LayoutSidBarCart from "./LayoutSidBarCart";
import InstructorEventCart from "./SingleEvent/InstructorEventCart";
import SupportCart from "./SingleEvent/SupportCart";
import ShareEventMobile from "./SingleEvent/ShareEventMobile";
import EtaIcon from "../icons/EtaIcon";
import WhatsappIcon from "../icons/WhatsappIcon";
import TelegramIcon from "../icons/TelegramIcon";
import CompanionsCart from "./SingleEvent/CompanionsCart";
import SliderContents from "./SingleEvent/SliderContents";
import OnlineEventCart from "./SingleEvent/OnlineEventCart";
import InPersonCart from "./SingleEvent/InPersonCart";
import PhoneIcon from "../icons/PhoneIcon";
import Image from "next/image";

export default function SideBarMobile({
  event,
  onSectionVisibilityChange,
}: {
  event: Event;
  onSectionVisibilityChange?: (sectionId: string, isVisible: boolean) => void;
}) {
  const supportList = [
    {
      title: "شماره تماس",
      value: event?.support?.phoneNumber,
      isExist: !!event?.support?.phoneNumber,
      icon: <PhoneIcon />,
    },
    {
      title: "تلگرام",
      value: event?.support?.telegram,
      isExist: !!event?.support?.telegram,
      icon: <TelegramIcon />,
    },
    {
      title: "واتس اپ",
      value: event?.support?.whatsapp,
      isExist: !!event?.support?.whatsapp,
      icon: <WhatsappIcon />,
    },
    {
      title: "بله",
      value: event?.support?.bale,
      isExist: !!event?.support?.bale,
      icon: (
        <Image
          src="/images/bale-color.png"
          alt="بله"
          className="w-[16px] h-[16px]"
          width={16}
          height={16}
        />
      ),
    },
    {
      title: "ایتا",
      value: event?.support?.eita,
      isExist: !!event?.support?.eita,
      icon: <EtaIcon />,
    },
  ];

  useEffect(() => {
    onSectionVisibilityChange?.("instructor", !!event?.instructors?.length);
  }, [event?.instructors?.length, onSectionVisibilityChange]);

  useEffect(() => {
    onSectionVisibilityChange?.("share", true);
  }, [onSectionVisibilityChange]);

  return (
    <div className="rounded-t-4xl flex flex-col gap-10 bg-surface-Primary">
      <div id="instructor">
        <LayoutSidBarCart
          title="مربی رویداد"
          isShow={!!event?.instructors?.length}
        >
          {event?.instructors?.map((instructor, index) => (
            <InstructorEventCart
              key={index}
              link={`/instructors/${instructor.instructorID._id}`}
              imageUrl={instructor.instructorID.imageUrl}
              creator={instructor.instructorID.displayName}
              position={instructor.instructorID.expertise}
            />
          ))}
        </LayoutSidBarCart>
      </div>
      <div id="companions">
        <CompanionsCart
          eventID={event._id}
          onVisibilityChange={(isVisible) =>
            onSectionVisibilityChange?.("companions", isVisible)
          }
        />
      </div>
      <LayoutSidBarCart title="محل برگزاری">
        <div className="flex flex-col gap-6">
          {event?.holdingType === "combined" && (
            <>
              <OnlineEventCart title={event?.hostingPlatform} />
              <InPersonCart address={event?.address} />
            </>
          )}
          {event?.holdingType === "online" && (
            <>
              <OnlineEventCart title={event?.hostingPlatform} />
            </>
          )}
          {event?.holdingType === "inPerson" && (
            <>
              <InPersonCart address={event?.address} />
            </>
          )}
        </div>
      </LayoutSidBarCart>
      <LayoutSidBarCart
        title="پشتیبانی"
        isShow={
          supportList.some((item) => item.isExist) &&
          (event?.showContactInfo || event?.isEnrolled)
        }
      >
        <div className="flex flex-col gap-2">
          {supportList.map((item, index) => (
            <SupportCart
              key={index}
              title={item.title}
              isExist={item.isExist}
              value={item.value}
              icon={item.icon}
            />
          ))}
        </div>
      </LayoutSidBarCart>
      <div id="share">
        <ShareEventMobile
          event={{
            title: event.title,
            holdingType: event.holdingType,
            startTime: event.startTime,
            finishTime: event.finishTime,
          }}
        />
      </div>
      <LayoutSidBarCart
        title="مطالب‌ مرتبط"
        className=" bg-surface-Primary rounded-t-4xl -mt-16"
      >
        <SliderContents eventId={event._id} />
      </LayoutSidBarCart>
    </div>
  );
}
