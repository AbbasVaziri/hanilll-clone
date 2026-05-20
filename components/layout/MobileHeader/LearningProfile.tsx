import Link from "next/link";
import Counter from "@/components/icons/Counter";
import UserIcon from "@/components/icons/UserIcon";
import CourseIcon from "@/components/icons/CourseIcon";
import EventIcon from "@/components/icons/EventIcon";
import BookMarkedIcon from "@/components/icons/BookmarkIcon";
import NotificationBring from "@/components/icons/NotificationBring";
import Vector from "@/components/icons/Vector";
import InviteIcon from "@/components/icons/InviteIcon";

interface LearningProfileAccordionProps {
  pathname: string;
  tab: string | null;
  onClose: () => void;
  isOpen: boolean;
  setIsOpen: (value: boolean | ((prev: boolean) => boolean)) => void;
}

const LearningProfile = ({
  pathname,
  tab,
  onClose,
  isOpen,
  setIsOpen,
}: LearningProfileAccordionProps) => {
  const learningProfileMenu = [
    {
      label: "پیشخوان یادگیری",
      icon: (
        <Counter
          color={
            pathname === "/dashboard/student" && !tab ? "#0FA3B3" : "#121212"
          }
        />
      ),
      path: "/dashboard/student",
    },
    {
      label: "ویرایش پروفایل یادگیری",
      icon: <UserIcon color={tab === "edit-student" ? "#0FA3B3" : "#121212"} />,
      path: "/dashboard/student?tab=edit-student",
    },
    {
      label: "دوره‌های من",
      icon: (
        <CourseIcon
          active={pathname === "/dashboard/student" && tab === "my-courses"}
        />
      ),
      path: "/dashboard/student?tab=my-courses",
    },
    {
      label: "رویدادهای من",
      icon: (
        <EventIcon
          active={pathname === "/dashboard/student" && tab === "my-events"}
        />
      ),
      path: "/dashboard/student?tab=my-events",
    },
    {
      label: "نشان شده‌ها",
      icon: (
        <BookMarkedIcon
          color={
            pathname === "/dashboard/student" && tab === "bookmarks"
              ? "blue"
              : "black"
          }
        />
      ),
      path: "/dashboard/student?tab=bookmarks",
    },
    {
      label: "اعلان‌ها",
      icon: (
        <NotificationBring
          color={
            pathname === "/dashboard/student" && tab === "messages"
              ? "#0FA3B3"
              : "#121212"
          }
        />
      ),
      path: "/dashboard/student?tab=messages",
    },
    {
      label: "دعوت از دوستان",
      icon: (
        <InviteIcon
          color={pathname === "/identification-code" ? "#0FA3B3" : "#121212"}
        />
      ),
      path: "/identification-code",
    },
  ];

  const isItemActive = (path: string) => {
    if (path.includes("?tab=")) {
      const [pathPart, queryPart] = path.split("?");
      const tabValue = queryPart.replace("tab=", "");
      return pathname === pathPart && tab === tabValue;
    }

    if (path === "/dashboard/student" && !path.includes("?tab=")) {
      return pathname === "/dashboard/student" && !tab;
    }

    return pathname === path.split("?")[0];
  };

  return (
    <>
      {/* Header */}
      <div
        className="flex items-center justify-between w-full p-4 text-lg text-surface-ContrastPrimary font-normal"
        onClick={() => setIsOpen((prev) => !prev)}
      >
        <span className="flex items-center gap-2">
          <span className="inline-block w-1 h-6 rounded bg-Primary-6"></span>
          <span>پروفایل یادگیری</span>
        </span>
        <Vector direction={isOpen ? "up" : "bottom"} />
      </div>

      {/* Content */}
      {isOpen && (
        <div className="flex flex-col gap-2">
          {learningProfileMenu.map(({ label, icon, path }, idx) => {
            const isActive = isItemActive(path);
            return (
              <Link
                href={path}
                key={idx}
                onClick={onClose}
                className={`flex items-center gap-2 w-full p-4 text-sm ${
                  isActive && "bg-Primary-1 text-Primary-6"
                }`}
              >
                {icon}
                <span>{label}</span>
              </Link>
            );
          })}
        </div>
      )}
    </>
  );
};

export default LearningProfile;
