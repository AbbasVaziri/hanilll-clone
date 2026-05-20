import React, { useState } from "react";
import Counter from "@/components/icons/Counter";
import EditProfile from "@/components/icons/EditProfile";
import CourseIcon from "@/components/icons/CourseIcon";
import BookmarkIcon from "@/components/icons/BookmarkIcon";
import Logout from "@/components/icons/Logout";
import ButtonCenter from "@/components/icons/ButtonCenter";
import EventIcon from "@/components/icons/EventIcon";

interface ProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  isAuthenticated: boolean;
  logout: () => void;
}

const ProfileModal = ({
  isOpen,
  onClose,
  isAuthenticated,
  logout,
}: ProfileModalProps) => {
  const [hoveredProfileItem, setHoveredProfileItem] = useState<string | null>(
    null,
  );

  const userProfileMenu = [
    { label: "پیشخوان", icon: <Counter />, path: "/dashboard" },
    {
      label: "ویرایش اطلاعات کاربری",
      icon: <EditProfile />,
      path: "/dashboard/student?tab=edit-student",
    },
    {
      label: "دوره‌های من",
      icon: <CourseIcon />,
      path: "/dashboard/student?tab=my-courses",
    },
    {
      label: "رویدادهای من",
      icon: <EventIcon />,
      path: "/dashboard/student?tab=my-events",
    },
    {
      label: "نشان شده‌ها",
      icon: <BookmarkIcon color="black" />,
      path: "/dashboard/student?tab=bookmarks",
    },
    { label: "خروج از حساب کاربری", icon: <Logout />, path: "#" },
  ];

  if (!isOpen || !isAuthenticated) return null;

  return (
    <>
      {/* Backdrop */}
      <div className="fixed inset-0 z-40 bg-transparent" onClick={onClose} />

      {/* User Menu */}
      <div className="absolute top-13 left-10 w-[219px] bg-white border rounded-lg shadow-[0px_0px_8px_0px_#00000040] z-50">
        <ButtonCenter className="filter drop-shadow-[0_-10px_70px_rgba(0,0,0,0.15)] absolute -top-2 left-5 z-10" />
        <ul className="flex flex-col w-full">
          {userProfileMenu.map((menuItem, index) => {
            const isLastItem = index === userProfileMenu.length - 1;
            const isLogoutItem = menuItem.label === "خروج از حساب کاربری";
            const isHovered = hoveredProfileItem === menuItem.label;

            return (
              <li
                key={index}
                onMouseEnter={() => setHoveredProfileItem(menuItem.label)}
                onMouseLeave={() => setHoveredProfileItem(null)}
                onClick={() => {
                  if (isLogoutItem) {
                    logout();
                    onClose();
                    if (typeof window !== "undefined") {
                      window.location.href = "/";
                    }
                  } else if (menuItem.path) {
                    window.location.href = menuItem.path;
                  }
                }}
                className={`h-14 w-[219px] flex items-center text-sm gap-2 px-4 cursor-pointer hover:bg-Primary-1 z-20 ${
                  isLogoutItem
                    ? "text-surface-negative hover:bg-content hover:text-surface-negative-light"
                    : "hover:text-Primary-6"
                } ${isLastItem ? "rounded-b-lg" : ""}`}
              >
                {React.cloneElement(menuItem.icon, {
                  active: false,
                  ...(isHovered && {
                    ...((menuItem.label === "نشان شده‌ها" ||
                      menuItem.label === "دوره‌های من") && {
                      color: "blue",
                    }),
                    ...((menuItem.label === "ویرایش اطلاعات کاربری" ||
                      menuItem.label === "پیشخوان") && {
                      color: "#0FA3B3",
                    }),
                    ...(menuItem.label === "خروج از حساب کاربری" && {
                      color: "#A8071A",
                    }),
                  }),
                })}
                <span>{menuItem.label}</span>
              </li>
            );
          })}
        </ul>
      </div>
    </>
  );
};

export default ProfileModal;
