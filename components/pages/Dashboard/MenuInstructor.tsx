import AccordionArrow from "@/components/icons/AccordionArrow";
import CourseIcon3 from "@/components/icons/CourseIcon3";
import CoursesIcon from "@/components/icons/Courses";
import CourseUser from "@/components/icons/CourseUser";
import DashboardIcon from "@/components/icons/DashboardIcon";
import EditProfile2 from "@/components/icons/EditProfile2";
import EventIcon3 from "@/components/icons/EventIcon3";
import CalenderIcon from "@/components/icons/Events/CalenderIcon";
import Logout from "@/components/icons/Logout";
import PersonsIcon from "@/components/icons/PersonsIcon";
import PlusIcon from "@/components/icons/PlusIcon";
import ReportIcon from "@/components/icons/ReportIcon";
import StatisticIcon from "@/components/icons/StatisticIcon";
import CreateEventModal from "@/components/reusableComponents/CreateEventModal/CreateEventModal";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { removeAuthToken } from "@/utils/cookies";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";

const MenuInstructor = () => {
  const [openAccordion, setOpenAccordion] = useState("");
  const [isCreateEventModalOpen, setIsCreateEventModalOpen] = useState(false);

  const router = useRouter();
  const params = useSearchParams();
  const tab = params.get("tab");
  const handleLogout = () => {
    removeAuthToken();
    router.push("/");
  };
  const handleLinkClick = () => {
    setOpenAccordion("");
  };
  return (
    <>
      <div className="flex flex-col">
        <Link
          href={"/dashboard/instructor"}
          onClick={handleLinkClick}
          className={`flex py-4 gap-x-2 items-center flex-row px-4 text-sm hover:text-Primary-7 hover:bg-Primary-1 first:rounded-t-2xl ${tab === null && "bg-Primary-1 text-Primary-7"}`}
        >
          <div>
            <DashboardIcon />
          </div>
          <div>پیشخوان تدریس</div>
        </Link>
        <Link
          href={"?tab=edit-instructor"}
          onClick={handleLinkClick}
          className={`flex py-4 gap-x-2 items-center flex-row px-4 text-sm hover:text-Primary-7 hover:bg-Primary-1 ${tab === "edit-instructor" && "bg-Primary-1 text-Primary-7"}`}
        >
          <div>
            <EditProfile2 />
          </div>
          <div>ویرایش پروفایل تدریس</div>
        </Link>
        <Accordion
          type="single"
          collapsible
          value={openAccordion}
          onValueChange={setOpenAccordion}
          className="w-full"
        >
          <AccordionItem
            value="item-1"
            className="border-none data-[state=open]:bg-Primary-1"
          >
            <AccordionTrigger className="group text-right flex items-center px-4 hover:no-underline cursor-pointer hover:bg-Primary-1 rounded-none hover:text-Primary-7">
              <div className="flex gap-x-2 items-center">
                <CoursesIcon />
                <div className=" font-normal">دوره ها</div>
              </div>
              <div>
                <AccordionArrow className="group-data-[state=open]:rotate-180 transition-transform duration-200" />
              </div>
            </AccordionTrigger>
            <AccordionContent className="text-right px-4 flex flex-col gap-y-3">
              <Link
                href={"/course/createcourse"}
                className={`flex gap-x-2 items-center cursor-pointer hover:text-Primary-7 text-sm ${tab === "createcourse" && "text-Primary-7"}`}
              >
                <PlusIcon />
                <div>ایجاد دوره جدید</div>
              </Link>
              <Link
                href={"/dashboard/instructor?tab=my-courses"}
                className={`flex gap-x-2 items-center cursor-pointer hover:text-Primary-7 text-sm ${tab === "my-courses" && "text-Primary-7"}`}
              >
                <CourseIcon3
                  color={tab === "my-courses" ? "#0FA3B3" : "#121212"}
                />
                <div>دوره‌های ایجاد شده</div>
              </Link>
              <Link
                href={"/dashboard/instructor?tab=studentlist"}
                className={`flex gap-x-2 items-center cursor-pointer hover:text-Primary-7 text-sm ${tab === "studentlist" && "text-Primary-7"}`}
              >
                <PersonsIcon
                  color={tab === "studentlist" ? "#0FA3B3" : "#121212"}
                />
                <div>لیست فراگیران</div>
              </Link>
              <Link
                href={"/dashboard/instructor?tab=course-statistics"}
                className={`flex gap-x-2 items-center cursor-pointer hover:text-Primary-7 text-sm ${tab === "course-statistics" && "text-Primary-7"}`}
              >
                <StatisticIcon
                  color={tab === "course-statistics" ? "#0FA3B3" : "#121212"}
                />
                <div>آمار دوره‌ها</div>
              </Link>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
        <Accordion type="single" collapsible className="w-full">
          <AccordionItem
            value="item-1"
            className="border-none data-[state=open]:bg-Primary-1"
          >
            <AccordionTrigger className="text-right flex group items-center px-4 hover:no-underline cursor-pointer hover:bg-Primary-1 rounded-none hover:text-Primary-7">
              <div className="flex gap-x-2 items-center ">
                <EventIcon3 />
                <div className=" font-normal">رویدادها</div>
              </div>
              <div>
                <AccordionArrow className="group-data-[state=open]:rotate-180 transition-transform duration-200" />
              </div>
            </AccordionTrigger>
            <AccordionContent className="text-right px-4 flex flex-col gap-3">
              <div
                onClick={() => setIsCreateEventModalOpen(true)}
                className={`flex gap-x-2 items-center cursor-pointer hover:text-Primary-7 text-sm`}
              >
                <PlusIcon />
                <div>ایجاد رویداد جدید</div>
              </div>
              <Link href={"/dashboard/instructor?tab=my-events  "}>
                <div
                  className={`flex gap-x-2 items-center cursor-pointer hover:text-Primary-7 text-sm ${tab === "my-events" && "text-Primary-7"}`}
                >
                  <CalenderIcon
                    color={tab === "my-events" ? "#0FA3B3" : "#121212"}
                  />
                  <div>رویدادهای ایجاد شده</div>
                </div>
              </Link>
            </AccordionContent>

            <AccordionContent className="text-right px-4">
              <Link
                href={"/dashboard/instructor?tab=studentlistEvent"}
                className={`flex gap-x-2 items-center cursor-pointer hover:text-Primary-7 text-sm ${tab === "studentlistEvent" && "text-Primary-7"}`}
              >
                <PersonsIcon
                  color={tab === "studentlist" ? "#0FA3B3" : "#121212"}
                />
                <div>لیست فراگیران</div>
              </Link>
            </AccordionContent>
            <AccordionContent className="text-right px-4">
              <Link
                href={"/dashboard/instructor?tab=events-statistics"}
                className={`flex gap-x-2 items-center cursor-pointer hover:text-Primary-7 text-sm ${tab === "course-statistics" && "text-Primary-7"}`}
              >
                <StatisticIcon />
                <div>آمار رویداد‌ها</div>
              </Link>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
        {/* <div className="flex py-4 gap-x-2 items-center flex-row px-4 text-sm hover:text-Primary-7 hover:bg-Primary-1">
        <div>
          <WalletIcon2 />
        </div>
        <div>کیف پول</div>
      </div> */}
        <Link
          href={"/dashboard/instructor?tab=financial-report"}
          onClick={handleLinkClick}
          className={`flex py-4 gap-x-2 items-center flex-row px-4 text-sm hover:text-Primary-7 hover:bg-Primary-1 ${tab === "financial-report" && "bg-Primary-1 text-Primary-7"}`}
        >
          <div>
            <ReportIcon />
          </div>
          <div>گزارش مالی</div>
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

      <CreateEventModal
        isOpen={isCreateEventModalOpen}
        onClose={() => setIsCreateEventModalOpen(false)}
      />
    </>
  );
};

export default MenuInstructor;
