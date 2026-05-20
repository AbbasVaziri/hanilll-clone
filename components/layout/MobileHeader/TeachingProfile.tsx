import Link from "next/link";
import CreateIcon from "@/components/icons/CreateIcon";
import CreatedCourse from "@/components/icons/CreatedCourse";
import CourseUser from "@/components/icons/CourseUser";
import ChartIcon from "@/components/icons/ChartIcon";
import Vector from "@/components/icons/Vector";
import UserIcon from "@/components/icons/UserIcon";
import BookSquare from "@/components/icons/BookSquare";
import MoneyTime from "@/components/icons/MoneyTime";
import EventIcon from "@/components/icons/EventIcon";

interface TeachingProfileAccordionProps {
  pathname: string;
  tab: string | null;
  onClose: () => void;
  isOpen: boolean;
  setIsOpen: (value: boolean | ((prev: boolean) => boolean)) => void;
  isCoursesOpen: boolean;
  isEventsOpen: boolean;
  setIsCoursesOpen: (value: boolean | ((prev: boolean) => boolean)) => void;
  setIsEventsOpen: (value: boolean | ((prev: boolean) => boolean)) => void;
  onOpenCreateEventModal: () => void;
}
const TeachingProfile = ({
  pathname,
  tab,
  onClose,
  isOpen,
  setIsOpen,
  isCoursesOpen,
  setIsCoursesOpen,
  isEventsOpen,
  setIsEventsOpen,
  onOpenCreateEventModal,
}: TeachingProfileAccordionProps) => {
  const courseMenuItems = [
    {
      label: "ایجاد دوره جدید",
      icon: (
        <CreateIcon
          color={
            pathname.startsWith("/course/createcourse") ? "#0FA3B3" : "#121212"
          }
        />
      ),
      path: "/course/createcourse",
    },
    {
      label: "دوره‌های ایجاد شده",
      icon: (
        <CreatedCourse
          color={
            pathname === "/dashboard/instructor" && tab === "my-courses"
              ? "#0FA3B3"
              : "#121212"
          }
        />
      ),
      path: "/dashboard/instructor?tab=my-courses",
    },
    {
      label: "لیست فراگیران",
      icon: (
        <CourseUser
          color={
            pathname === "/dashboard/instructor" && tab === "studentlist"
              ? "#0FA3B3"
              : "#121212"
          }
        />
      ),
      path: "/dashboard/instructor?tab=studentlist",
    },
    {
      label: "آمار دوره‌ها",
      icon: (
        <ChartIcon
          color={
            pathname === "/dashboard/instructor" && tab === "course-statistics"
              ? "#0FA3B3"
              : "#121212"
          }
        />
      ),
      path: "/dashboard/instructor?tab=course-statistics",
    },
  ];
  const eventMenuItems = [
    {
      label: "ایجاد رویداد جدید",
      icon: (
        <CreateIcon
          color={
            pathname.startsWith("/events/createevent") ? "#0FA3B3" : "#121212"
          }
        />
      ),
      path: "/events/createevent",
      onClick: () => {
        onOpenCreateEventModal();
        onClose();
      },
    },
    {
      label: "رویدادهای ایجاد شده",
      icon: (
        <CreatedCourse
          color={
            pathname === "/dashboard/instructor" && tab === "my-events"
              ? "#0FA3B3"
              : "#121212"
          }
        />
      ),
      path: "/dashboard/instructor?tab=my-events",
    },
    {
      label: "لیست فراگیران",
      icon: (
        <CourseUser
          color={
            pathname === "/dashboard/instructor" && tab === "studentlistEvent"
              ? "#0FA3B3"
              : "#121212"
          }
        />
      ),
      path: "/dashboard/instructor?tab=studentlistEvent",
    },
    {
      label: "آمار رویدادها",
      icon: (
        <ChartIcon
          color={
            pathname === "/dashboard/instructor" && tab === "event-statistics"
              ? "#0FA3B3"
              : "#121212"
          }
        />
      ),
      path: "/dashboard/instructor?tab=event-statistics",
    },
  ];
  const isItemActive = (path: string) => {
    if (path.includes("?tab=")) {
      const [pathPart, queryPart] = path.split("?");
      const tabValue = queryPart.replace("tab=", "");
      return pathname === pathPart && tab === tabValue;
    }
    return pathname === path.split("?")[0];
  };
  const teachingProfileMenu = [
    {
      label: "ویرایش پروفایل تدریس",
      icon: (
        <UserIcon
          color={
            pathname === "/dashboard/instructor" && tab === "edit-instructor"
              ? "#0FA3B3"
              : "#121212"
          }
        />
      ),
      path: "/dashboard/instructor?tab=edit-instructor",
    },
    {
      label: "دوره‌ها",
      icon: (
        <BookSquare color={pathname.startsWith("/#") ? "#0FA3B3" : "#121212"} />
      ),
      isAccordion: true,
    },
    {
      label: "رویدادها",
      icon: <EventIcon />,
      isAccordion: true,
    },
    {
      label: "گزارش مالی",
      icon: (
        <MoneyTime
          color={
            pathname === "/dashboard/instructor" && tab === "financial-report"
              ? "#0FA3B3"
              : "#121212"
          }
        />
      ),
      path: "/dashboard/instructor?tab=financial-report",
    },
  ];
  return (
    <>
      {/* Accordion Header */}
      <button
        className="flex items-center justify-between w-full p-4 text-lg text-surface-ContrastPrimary font-normal"
        onClick={() => setIsOpen((prev) => !prev)}
      >
        <span className="flex items-center gap-2">
          <span className="inline-block w-1 h-6 rounded bg-Primary-6"></span>
          <span>پروفایل تدریس</span>
        </span>
        <Vector direction={isOpen ? "up" : "bottom"} />
      </button>

      {/* Accordion Content */}
      {isOpen && (
        <div className="flex flex-col">
          {teachingProfileMenu.map(
            ({ label, icon, path, isAccordion }, idx) => {
              if (isAccordion && label === "دوره‌ها") {
                return (
                  <div key={idx}>
                    <button
                      className="flex items-center justify-between w-full p-4 text-sm text-surface-ContrastPrimary"
                      onClick={() => setIsCoursesOpen((prev) => !prev)}
                    >
                      <span className="flex items-center gap-2">
                        {icon}
                        <span>{label}</span>
                      </span>
                      <Vector direction={isCoursesOpen ? "up" : "bottom"} />
                    </button>

                    {/* Course Sub-menu */}
                    {isCoursesOpen && (
                      <div className="flex flex-col">
                        {courseMenuItems.map(
                          ({ label, icon, path }, subIdx) => {
                            const isActive = isItemActive(path);
                            return (
                              <Link
                                href={path}
                                key={subIdx}
                                onClick={onClose}
                                className={`flex items-center gap-2 w-full py-2 px-6 text-sm ${
                                  isActive && "bg-Primary-1 text-Primary-6"
                                }`}
                              >
                                {icon}
                                <span>{label}</span>
                              </Link>
                            );
                          },
                        )}
                      </div>
                    )}
                  </div>
                );
              }
              if (isAccordion && label === "رویدادها") {
                return (
                  <div key={idx}>
                    <button
                      className="flex items-center justify-between w-full p-4 text-sm text-surface-ContrastPrimary"
                      onClick={() => setIsEventsOpen((prev) => !prev)}
                    >
                      <span className="flex items-center gap-2">
                        {icon}
                        <span>{label}</span>
                      </span>
                      <Vector direction={isEventsOpen ? "up" : "bottom"} />
                    </button>

                    {/* Event Sub-menu */}
                    {isEventsOpen && (
                      <div className="flex flex-col">
                        {eventMenuItems.map(
                          ({ label, icon, path, onClick }, subIdx) => {
                            const isActive = path ? isItemActive(path) : false;

                            if (onClick) {
                              return (
                                <button
                                  key={subIdx}
                                  onClick={onClick}
                                  className={`flex items-center gap-2 w-full py-2 px-6 text-sm text-right ${
                                    isActive && "bg-Primary-1 text-Primary-6"
                                  }`}
                                >
                                  {icon}
                                  <span>{label}</span>
                                </button>
                              );
                            }

                            return (
                              <Link
                                href={path!}
                                key={subIdx}
                                onClick={onClose}
                                className={`flex items-center gap-2 w-full py-2 px-6 text-sm ${
                                  isActive && "bg-Primary-1 text-Primary-6"
                                }`}
                              >
                                {icon}
                                <span>{label}</span>
                              </Link>
                            );
                          },
                        )}
                      </div>
                    )}
                  </div>
                );
              }

              if (path) {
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
              }

              return null;
            },
          )}
        </div>
      )}
    </>
  );
};
export default TeachingProfile;
