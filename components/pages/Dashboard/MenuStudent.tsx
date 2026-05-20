import ArchiveIcon from "@/components/icons/ArchiveIcon";
import Bookmark from "@/components/icons/Bookmark";
import CourseIcon from "@/components/icons/CourseIcon";
import DashboardIcon from "@/components/icons/DashboardIcon";
import EditProfile2 from "@/components/icons/EditProfile2";
import EventIcon from "@/components/icons/EventIcon";
import InviteIcon from "@/components/icons/InviteIcon";
import Logout from "@/components/icons/Logout";
import MessageIcon from "@/components/icons/MessageIcon";
import NotificationBring from "@/components/icons/NotificationBring";
import ReportIcon from "@/components/icons/ReportIcon";
import WalletIcon2 from "@/components/icons/WalletIcon2";
import { removeAuthToken } from "@/utils/cookies";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useSelector } from "react-redux";

const MenuStudent = () => {
  const notifCount = useSelector((state: any) => state.notifCount.value);

  const router = useRouter();
  const params = useSearchParams();
  const tab = params.get("tab");
  const handleLogout = () => {
    removeAuthToken();
    router.push("/");
  };
  return (
    <div className="flex flex-col">
      <Link
        href={"/dashboard/student"}
        className={`flex py-4 gap-x-2 items-center flex-row px-4 text-sm hover:text-Primary-7 hover:bg-Primary-1 first:rounded-t-2xl ${tab === null && "text-Primary-7 bg-Primary-1"}`}
      >
        <div>
          <DashboardIcon />
        </div>
        <div>پیشخوان یادگیری</div>
      </Link>
      <Link
        href={"/dashboard/student?tab=edit-student"}
        className={`flex py-4 gap-x-2 items-center flex-row px-4 text-sm hover:text-Primary-7 hover:bg-Primary-1 ${tab === "edit-student" && "text-Primary-7 bg-Primary-1"}`}
      >
        <div>
          <EditProfile2 />
        </div>
        <div>
          <div>ویرایش پروفایل یادگیری</div>
        </div>
      </Link>
      <Link
        href={"/dashboard/student?tab=my-courses"}
        className={`flex py-4 gap-x-2 items-center flex-row px-4 text-sm hover:text-Primary-7 hover:bg-Primary-1 ${tab === "my-courses" && "text-Primary-7 bg-Primary-1"}`}
      >
        <div>
          <CourseIcon />
        </div>
        <div>
          <div>دوره‌های من</div>
        </div>
      </Link>
      <Link
        href={"/dashboard/student?tab=my-events"}
        className={`flex py-4 gap-x-2 items-center flex-row px-4 text-sm hover:text-Primary-7 hover:bg-Primary-1 ${tab === "my-events" && "text-Primary-7 bg-Primary-1"}`}
      >
        <div>
          <EventIcon />
        </div>
        <div>رویداد‌های من</div>
      </Link>
      <Link
        href={"/dashboard/student?tab=bookmarks"}
        className={`flex py-4 gap-x-2 items-center flex-row px-4 text-sm hover:text-Primary-7 hover:bg-Primary-1 ${tab === "bookmarks" && "text-Primary-7 bg-Primary-1"}`}
      >
        <div>
          <ArchiveIcon />
        </div>
        <div>نشان شده‌ها</div>
      </Link>
      {/* <div className="flex py-4 gap-x-2 items-center flex-row px-4 text-sm hover:text-Primary-7 hover:bg-Primary-1">
        <div>
          <WalletIcon2 />
        </div>
        <div>کیف پول</div>
      </div> */}
      <Link
        href={"/dashboard/student?tab=messages"}
        className={`flex py-4 gap-x-2 items-center flex-row px-4 text-sm hover:text-Primary-7 hover:bg-Primary-1 ${tab === "messages" && "text-Primary-7 bg-Primary-1"}`}
      >
        <div>
          <NotificationBring />
        </div>
        <div className=" flex items-center flex-row justify-between w-full">
          <p>اعلان‌ها</p>
          {notifCount !== 0 && (
            <div className="flex w-6 h-6 flex-col text-white justify-center items-center gap-2 text-xs [background:var(--Primary-6,#0FA3B3)] px-0.5 py-0 rounded-xl left-6 bottom-3.5">
              {notifCount}
            </div>
          )}
        </div>
      </Link>
      {/* <div className="flex py-4 gap-x-2 items-center flex-row px-4 text-sm hover:text-Primary-7 hover:bg-Primary-1">
        <div>
          <MessageIcon />
        </div>
        <div className=" flex items-center flex-row justify-between w-full">
          <p>تیکت‌ها</p>
          <div className="flex w-6 h-6 flex-col text-white justify-center items-center gap-2 text-xs [background:var(--Primary-6,#0FA3B3)] px-0.5 py-0 rounded-xl left-6 bottom-3.5">
            5
          </div>
        </div>
      </div> */}
      <Link
        href={"/identification-code"}
        className={`flex py-4 gap-x-2 items-center flex-row px-4 text-sm hover:text-Primary-7 hover:bg-Primary-1`}
      >
        <div>
          <InviteIcon />
        </div>
        <div>دعوت از دوستان</div>
      </Link>

      <div
        onClick={handleLogout}
        className="flex py-4 gap-x-2 items-center flex-row px-4 cursor-pointer text-sm mt-12 text-Dust-Red-5"
      >
        <div>
          <Logout />
        </div>
        <div>خروج از حساب کاربری</div>
      </div>
    </div>
  );
};

export default MenuStudent;
