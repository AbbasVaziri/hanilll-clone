import React, { useState } from "react";
import { useSelector } from "react-redux";
import { RootState } from "@/store/store";
import { getAuthToken } from "@/utils/cookies";
import UserIcon from "@/components/icons/UserIcon";
import BagIcon from "@/components/icons/BagIcon";
import NotificationBring from "@/components/icons/NotificationBring";
import ProfileModal from "./ProfileModal";
import Image from "next/image";

interface IconsSectionProps {
  isAuthenticated: boolean;
  user: any;
  setIsLoginModalOpen: (value: boolean) => void;
  logout: () => void;
}

const IconsSection = ({
  isAuthenticated,
  user,
  setIsLoginModalOpen,
  logout,
}: IconsSectionProps) => {
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const notifCount = useSelector((state: RootState) => state.notifCount.value);
  const cartCount = useSelector((state: RootState) => state.cartCount.value);

  const topIcons = [
    {
      label: "اعلان‌ها",
      icon: <NotificationBring />,
      path: "/dashboard/student?tab=messages",
      type: "link",
    },
    { label: "پروفایل", icon: <UserIcon />, type: "button" },
    {
      label: "سبد خرید",
      icon: <BagIcon />,
      path: "/order",
      type: "link",
    },
  ];

  const toggleUserMenu = () => {
    const token = getAuthToken();
    if (!token) {
      setIsLoginModalOpen(true);
      return;
    }
    setIsUserMenuOpen((prev) => !prev);
  };

  const handleIconClick = (e: React.MouseEvent, item: any) => {
    e.stopPropagation();

    const token = getAuthToken();
    if (!token) {
      setIsLoginModalOpen(true);
      return;
    }

    if (item.label === "پروفایل") {
      toggleUserMenu();
    } else if (item.path) {
      window.location.href = item.path;
    }
  };

  const renderIcon = (item: any) => {
    let iconElement = item.icon;

    if (item.label === "پروفایل" && isAuthenticated && user) {
      if (user.instructorID?.imageUrl) {
        iconElement = (
          <div className="w-10 h-10 rounded-full overflow-hidden">
            <Image
              src={user.instructorID.imageUrl}
              alt={user.instructorID.username ?? "instructor"}
              width={40}
              height={40}
              className="object-cover h-full w-full"
            />
          </div>
        );
      } else if (user.imageUrl) {
        iconElement = (
          <div className="w-10 h-10 rounded-full overflow-hidden">
            <Image
              src={user.imageUrl}
              alt={user.name ?? "user"}
              width={40}
              height={40}
              className="object-cover h-full w-full"
            />
          </div>
        );
      }
    }

    if (item.label === "اعلان‌ها" && notifCount > 0) {
      iconElement = (
        <div className="relative">
          {iconElement}
          <span className="absolute -top-3 -right-4 w-5 h-5 bg-Primary-6 text-white text-xs flex items-center justify-center rounded-full">
            {notifCount > 99 ? "99+" : notifCount}
          </span>
        </div>
      );
    }

    if (item.label === "سبد خرید" && cartCount > 0) {
      iconElement = (
        <div className="relative">
          {iconElement}
          <span className="absolute -top-3 -right-4 w-5 h-5 bg-Primary-6 text-white text-xs flex items-center justify-center rounded-full">
            {cartCount > 99 ? "99+" : cartCount}
          </span>
        </div>
      );
    }

    return iconElement;
  };

  return (
    <div className="w-36 flex items-center justify-end gap-3 relative ml-2">
      {topIcons
        .filter((item) => {
          if (item.label === "اعلان‌ها") {
            return isAuthenticated;
          }
          return true;
        })
        .map((item, index) => {
          const isProtected =
            item.label === "پروفایل" ||
            item.label === "سبد خرید" ||
            item.label === "اعلان‌ها";

          return (
            <button
              key={index}
              aria-label={item.label}
              onClick={(e) =>
                isProtected ? handleIconClick(e, item) : undefined
              }
              className="flex w-10 h-10 justify-center items-center rounded-full bg-Neutral-3 cursor-pointer"
            >
              {renderIcon(item)}
            </button>
          );
        })}

      {/* PROFILE MODAL */}
      <ProfileModal
        isOpen={isUserMenuOpen}
        onClose={() => setIsUserMenuOpen(false)}
        isAuthenticated={isAuthenticated}
        logout={logout}
      />
    </div>
  );
};

export default IconsSection;
