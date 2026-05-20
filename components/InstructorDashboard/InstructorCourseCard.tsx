import Image from "next/image";

import Setting from "../icons/Setting";
import HourGlass from "../icons/HourGlass";
import Categories from "../icons/Categories";
import Message from "../icons/Message";
import ProfileTwoUsers from "../icons/ProfileTwoUsers";
import ApproveIcon from "../icons/ApproveIcon";
import RejectIcon from "../icons/RejectIcon";
import CallIcon from "../icons/CallIcon";
import { useState, useRef, useEffect } from "react";
import CalenderSmallIcon from "../icons/calenderSmallIcon";

function useIsDesktop() {
  const [isDesktop, setIsDesktop] = useState(false);
  useEffect(() => {
    const check = () => setIsDesktop(window.innerWidth >= 1024);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);
  return isDesktop;
}
interface InstructorCourseCardProps {
  title?: string;
  status?: string;
  numberOfParticipants?: string;
  commentCount?: string;
  categoryID?: { title: string };
  rejectReason?: string;
  rejectCount?: string;
  imageUrl?: string;
  setShowSetting: (show: boolean, id: string) => void;
  id: string;
  type?: "course" | "event";
  eventStartDate?: string;
  options: {
    id: string;
    label: string;
    icon?: React.ReactNode;
    desktopIcon?: React.ReactNode;
    onClick: (id: string) => void;
  }[];
}

export default function InstructorCourseCard({
  title,
  status,
  numberOfParticipants,
  commentCount,
  categoryID,
  rejectReason,
  rejectCount: _rejectCount,
  imageUrl,
  setShowSetting,
  id,
  type = "course",
  eventStartDate,
  options,
}: InstructorCourseCardProps) {
  const [showDesktopSetting, setShowDesktopSetting] = useState(false);
  const [imageError, setImageError] = useState(false);
  const isDesktop = useIsDesktop();
  const settingButtonRef = useRef<HTMLButtonElement>(null);
  const isRejected = status === "reject";
  const hasRejectReason = Boolean(rejectReason?.trim());
  const [position, setPosition] = useState<{
    top: number;
    left: number;
  } | null>(null);

  const settingContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        settingContainerRef.current &&
        !settingContainerRef.current.contains(event.target as Node)
      ) {
        setShowDesktopSetting(false);
      }
    };

    if (showDesktopSetting) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [showDesktopSetting]);

  const handleOpenSetting = () => {
    if (settingButtonRef.current) {
      const button = settingButtonRef.current;

      const buttonTop = button.offsetTop;
      const buttonLeft = button.offsetLeft;

      const buttonHeight = button.offsetHeight;

      setPosition({
        top: buttonTop + buttonHeight + 8,
        left: buttonLeft,
      });

      setShowDesktopSetting(true);
    }
  };

  return (
    <div className="xl:max-w-[290px] flex-shrink-0 w-full border border-Neutral-6 rounded-xl">
      <div className="flex lg:flex-col justify-between p-3 lg:px-4 lg:pt-4 lg:pb-2 bg-white rounded-t-xl">
        <div className="hidden lg:flex justify-between text-xs">
          <div className=" flex gap-1 items-center">
            {(() => {
              switch (status) {
                case "pending":
                  return (
                    <>
                      <HourGlass />
                      <p className="text-Sunset-Orange-6">در حال بررسی</p>
                    </>
                  );
                case "draft":
                  return (
                    <>
                      <HourGlass color="black" />
                      <p>پیش‌نویس</p>
                    </>
                  );
                case "approve":
                  return (
                    <>
                      <ApproveIcon />
                      <p className="text-lime-600">تایید شده</p>
                    </>
                  );
                case "hidden":
                  return (
                    <>
                      <HourGlass color="gray" />
                      <p className="text-gray-500">عدم نمایش</p>
                    </>
                  );
                case "reject":
                  return (
                    <>
                      <RejectIcon />
                      <p className="text-red-500">در انتظار ویرایش</p>
                    </>
                  );
                default:
                  return null;
              }
            })()}
          </div>
          <button
            ref={settingButtonRef}
            className="hidden lg:flex items-start cursor-pointer"
            onClick={handleOpenSetting}
          >
            <Setting />
          </button>

          {showDesktopSetting && position && (
            <div
              ref={settingContainerRef}
              className="w-fit flex flex-col gap-4 py-3 pl-3 pr-2 absolute bg-white border border-black rounded-lg shadow-lg z-10 "
              style={{
                top: position.top,
                left: position.left,
                position: "absolute",
              }}
            >
              {options.map((option) => (
                <button
                  key={option.id}
                  onClick={() => {
                    option.onClick(id);
                    setShowDesktopSetting(false);
                  }}
                  className="w-full text-Generic-Black text-xs p-2 flex items-center gap-2 justify-start text-right cursor-pointer font-medium"
                >
                  <span className="lg:hidden">{option.icon}</span>
                  <span className="hidden lg:block">{option.desktopIcon}</span>
                  <span className="">{option.label}</span>
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="flex lg:flex-col gap-2 items-center lg:pt-4  ">
          <Image
            src={
              imageError
                ? "/images/default-course-image.png"
                : imageUrl || "/images/default-course-image.png"
            }
            alt=""
            width={isDesktop ? 258 : 48}
            height={isDesktop ? 146 : 44}
            className="rounded-sm w-12 h-11 sm:w-12 sm:h-11 lg:w-full lg:h-[146px] xl:max-w-[258px] object-cover"
            onError={() => setImageError(true)}
          />
          <h6 className="text-neutral-900 text-sm  font-medium leading-snug line-clamp-2 max-w-[200px] lg:max-w-[258px] lg:h-11 lg:flex lg:justify-start lg:self-start">
            {title}
          </h6>
        </div>

        <button
          className="lg:hidden flex items-start cursor-pointer"
          onClick={() => setShowSetting(true, id)}
        >
          <Setting />
        </button>
      </div>
      <div className={`m-3 rounded-xl px-3 ${isRejected ? "" : ""}`}>
        <div className={`${isRejected ? "" : "invisible"} flex flex-col gap-4`}>
          {hasRejectReason ? (
            <p className="text-Dust-Red-5 font-normal text-xs">
              {rejectReason}
            </p>
          ) : null}
          <div className="flex gap-1 justify-between font-normal text-xs text-Dust-Red-5 ">
            <div className="flex gap-1 items-center ">
              <p>رویداد شما رد شد ، با پشتیبانی تماس بگیرید</p>
            </div>
          </div>
        </div>
      </div>
      <div className="flex justify-between p-3 text-xs font-normal leading-3 bg-Neutral-2 rounded-b-xl">
        <div className="lg:hidden flex gap-1 items-center">
          {(() => {
            switch (status) {
              case "pending":
                return (
                  <>
                    <HourGlass />
                    <p className="text-Sunset-Orange-6">در حال بررسی</p>
                  </>
                );
              case "draft":
                return (
                  <>
                    <HourGlass color="black" />
                    <p>پیش‌نویس</p>
                  </>
                );
              case "approve":
                return (
                  <>
                    <ApproveIcon />
                    <p className="text-lime-600">تایید شده</p>
                  </>
                );
              case "hidden":
                return (
                  <>
                    <HourGlass color="gray" />
                    <p className="text-gray-500">عدم نمایش</p>
                  </>
                );
              case "reject":
                return (
                  <>
                    <RejectIcon />
                    <p className="text-red-500">در انتظار ویرایش</p>
                  </>
                );
              default:
                return null;
            }
          })()}
        </div>
        <div className=" flex gap-1 items-center">
          <Categories />
          <p className="truncate max-w-36">{categoryID?.title}</p>
        </div>
        {type !== "event" && (
          <div className="flex gap-1 items-center">
            <ProfileTwoUsers />
            <p>{numberOfParticipants}</p>
          </div>
        )}
        <div className="flex gap-1 items-center">
          {type === "event" ? (
            <>
              <CalenderSmallIcon />
              <p>{eventStartDate}</p>
            </>
          ) : (
            <>
              <Message />
              <p>{commentCount}</p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
