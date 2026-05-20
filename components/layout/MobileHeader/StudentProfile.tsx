import Link from "next/link";
import Counter from "@/components/icons/Counter";
import UserIcon from "@/components/icons/UserIcon";
import CourseIcon from "@/components/icons/CourseIcon";
import BookMarkedIcon from "@/components/icons/BookmarkIcon";
import NotificationBring from "@/components/icons/NotificationBring";
import Logout from "@/components/icons/Logout";
import EventIcon from "@/components/icons/EventIcon";
import InviteIcon from "@/components/icons/InviteIcon";

interface StudentProfileMenuProps {
  pathname: string;
  tab: string | null;
  onClose: () => void;
  onLogout: () => void;
}

const StudentProfile = ({
  pathname,
  tab,
  onClose,
  onLogout,
}: StudentProfileMenuProps) => {
  const studentProfileMenu = [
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
      <hr className="my-2 mx-3 border-black" />
      <div className="w-full flex flex-col justify-end gap-1">
        {studentProfileMenu.map(({ label, icon, path }, idx) => {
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

        {/* Logout Button */}
        <button
          onClick={onLogout}
          className="flex items-center gap-2 w-full p-4 text-sm text-surface-negative"
        >
          <Logout />
          <span>خروج از حساب کاربری</span>
        </button>
      </div>
    </>
  );
};

export default StudentProfile;
