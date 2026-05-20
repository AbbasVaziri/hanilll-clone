"use client";

import LayoutSidBarCart from "./LayoutSidBarCart";
import { Event } from "@/types/event";
import InstructorEventCart from "./SingleEvent/InstructorEventCart";
import SupportCart from "./SingleEvent/SupportCart";
import PhoneIcon from "../icons/PhoneIcon";
import ContentsCart from "./SingleEvent/ContentsCart";
import TelegramIcon from "../icons/TelegramIcon";
import EtaIcon from "../icons/EtaIcon";
import WhatsappIcon from "../icons/WhatsappIcon";
import CompanionsCart from "./SingleEvent/CompanionsCart";
import ShareEvent from "./SingleEvent/ShareEvent";
import LoginLinkCart from "./SingleEvent/LoginLinkCart";
import OnlineEventCart from "./SingleEvent/OnlineEventCart";
import InPersonCart from "./SingleEvent/InPersonCart";
import Image from "next/image";
import useRelatedContents from "@/components/hooks/useRelatedContents";

const SideBar = ({ event }: { event?: Event }) => {
  const { relatedContents } = useRelatedContents(event?._id);
  if (!event) return null;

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
  const displayedContents = relatedContents.slice(0, 4);

  return (
    <div className="w-4/12 flex flex-col gap-6">
      <LoginLinkCart
        title={event?.title ?? ""}
        link={event?.nextSessionLink}
        isEnrolled={event?.isEnrolled}
      />
      <LayoutSidBarCart
        title="مربی رویداد"
        isShow={!!event?.instructors?.length}
      >
        <div className="space-y-3">
          {event?.instructors?.map((instructor) => (
            <InstructorEventCart
              key={instructor.instructorID._id}
              link={`/instructors/${instructor.instructorID._id}`}
              imageUrl={instructor.instructorID.imageUrl}
              creator={instructor.instructorID.displayName}
              position={instructor.instructorID.expertise}
            />
          ))}
        </div>
      </LayoutSidBarCart>

      <CompanionsCart eventID={event._id} />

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
              value={item.value}
              isExist={item.isExist}
              icon={item.icon}
            />
          ))}
        </div>
      </LayoutSidBarCart>
      <LayoutSidBarCart title="اشتراک‌گذاری رویداد">
        <ShareEvent
          event={{
            title: event.title,
            holdingType: event.holdingType,
            startTime: event.startTime,
            finishTime: event.finishTime,
          }}
        />
      </LayoutSidBarCart>
      <LayoutSidBarCart
        title="مطالب‌ مرتبط"
        isShow={displayedContents.length > 0}
      >
        <div className="flex flex-col gap-6">
          {displayedContents.map((content) => (
            <ContentsCart
              key={content._id ?? content.title}
              title={content.title ?? ""}
              imageUrl={content.imageUrl ?? content.coverImage}
              link={content.link}
            />
          ))}
        </div>
      </LayoutSidBarCart>
    </div>
  );
};

export default SideBar;
