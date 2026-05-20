import Link from "next/link";
import HomeIcon from "@/components/icons/HomeIcon";
import CourseIcon from "@/components/icons/CourseIcon";
import Profile2user from "@/components/icons/Profile2user";
import { icons } from "lucide-react";
import EventIcon from "@/components/icons/EventIcon";
import MagazineIcon from "@/components/icons/MagazineIcon";

interface MainMenuItemsProps {
  pathname: string;
  onClose: () => void;
}

const MainMenu = ({ pathname, onClose }: MainMenuItemsProps) => {
  const isMainCourseActive =
    pathname.startsWith("/course") &&
    !pathname.startsWith("/course/createcourse");

  const menuItems = [
    {
      label: "خانه",
      icon: <HomeIcon active={pathname === "/"} />,
      href: "/",
    },
    {
      label: "دوره‌ها",
      icon: <CourseIcon active={isMainCourseActive} />,
      href: "/course",
    },
    {
      label: "رویدادها",
      icon: <EventIcon active={pathname === "/events"} />,
      href: "/events",
    },
    {
      label: "مربیان",
      icon: (
        <Profile2user
          color={pathname.startsWith("/instructors") ? "#0FA3B3" : "#121212"}
        />
      ),
      href: "/instructors",
    },
    {
      label: "مجله",
      icon: (
        <MagazineIcon
          color={pathname === "https://hanil.life/blog" ? "#0FA3B3" : "#121212"}
        />
      ),
      href: "https://hanil.life/blog",
    },
  ];

  const isItemActive = (href: string) => {
    if (href === "/") {
      return pathname === "/";
    }

    if (href === "/course") {
      return (
        pathname.startsWith("/course") &&
        !pathname.startsWith("/course/createcourse")
      );
    }

    return pathname.startsWith(href);
  };

  return (
    <div className="w-full flex flex-col gap-1">
      {menuItems.map(({ label, icon, href }, idx) => {
        const isActive = isItemActive(href);
        return (
          <Link
            href={href}
            key={idx}
            onClick={onClose}
            className={`flex items-center gap-2 w-full px-4 py-4 ${
              isActive && "bg-Primary-1"
            }`}
          >
            {icon}
            <span
              className={`text-sm ${isActive ? "text-Primary-6" : "text-Generic-Black"}`}
            >
              {label}
            </span>
          </Link>
        );
      })}
    </div>
  );
};

export default MainMenu;
