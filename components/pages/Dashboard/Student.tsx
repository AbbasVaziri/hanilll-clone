import { UserInfo } from "@/types/Auth";
import { Enrollment } from "@/types/Enrollments";
import { Message, ApiMessage, ApiMessagesResponse } from "@/types/Message";
import { NextPage } from "next";
import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import EventIcon2 from "@/components/icons/EventIcon2";
import CourseIcon2 from "@/components/icons/CourseIcon2";
import CommentsIcon from "@/components/icons/CommentsIcon";
import ButtonForm from "@/components/reusableComponents/Button";
import EditIcon from "@/components/icons/EditIcon";
import StudentsIcons from "@/components/icons/StudentsIcons";
import StudentIcon2 from "@/components/icons/StudentIcon2";
import CommentsIcon2 from "@/components/icons/CommentsIcon2";
import CourseIcon4 from "@/components/icons/CourseIcon4";
import EventIcon1 from "@/components/icons/EventIcon1";
import MyCourse from "@/components/DashboardComponents/MyCourse";
import HourIcon from "@/components/icons/HourIcon";
import InfoIcon2 from "@/components/icons/InfoIcon2";
import MessagesIcon from "@/components/icons/MessagesIcon";
import Announcement from "@/components/DashboardComponents/Announcement";
import ApiClient from "@/service/ApiService";

interface Props {
  user: UserInfo;
  courses: Enrollment[];
}

const Student: NextPage<Props> = ({ user, courses }) => {
  const [messages, setMessages] = useState<ApiMessage[]>([]);
  const [loadingMessages, setLoadingMessages] = useState(true);

  const coursesWithStatus = courses.filter(
    (course) => course.status !== "completed",
  );

  useEffect(() => {
    const fetchMessages = async () => {
      try {
        setLoadingMessages(true);

        const apiClient = new ApiClient();
        const response = await apiClient.get<ApiMessagesResponse>(
          "/messages",
          {},
          {},
          false,
        );

        if (!response) {
          throw new Error("Failed to fetch messages");
        }

        const data: ApiMessagesResponse = response.data;

        if (data?.data?.messages) {
          // Filter for active messages only
          const activeMessages = data.data.messages.filter(
            (message: ApiMessage) => message.isActive === true,
          );

          setMessages(activeMessages);
        }
      } catch (error) {
        if (typeof window !== "undefined") {
          const cookies = document.cookie.split(";");
          const hasToken = cookies.some((cookie) =>
            cookie.trim().startsWith("auth_token="),
          );
        }
      } finally {
        setLoadingMessages(false);
      }
    };

    fetchMessages();
  }, []);

  return (
    <>
      {user?.phoneNumber && (
        <div className="bg-white p-4 rounded-2xl mb-6">
          <div className="flex items-start gap-2 flex-row-reverse">
            <div className="flex flex-col gap-y-4 w-full ">
              <p className="text-gray-800 flex items-center gap-2">
                <InfoIcon2 />
                {user?.name} عزیز، برای تکمیل پروفایلت روی دکمه زیر کلیک کن!
              </p>
              <ButtonForm type="primary" className="max-w-[137px]">
                <Link
                  href={"/dashboard/student?tab=edit-student"}
                  className="font-medium text-sm"
                >
                  تکمیل پروفایل
                </Link>
              </ButtonForm>
            </div>
          </div>
        </div>
      )}

      {/* Stats */}
      <div className="flex flex-row-reverse justify-between mb-6 bg-white rounded-2xl px-24 py-9">
        <div className="flex flex-row-reverse items-center gap-4">
          <div>
            <CourseIcon4 />
          </div>
          <div className="flex flex-col gap-y-[18px]">
            <p className="text-gray-500 text-base">دوره</p>
            <p className="font-semibold text-lg text-right">
              {user?.totalCourses}
            </p>
          </div>
        </div>
        <div className="flex flex-row-reverse items-center gap-4">
          <div>
            <EventIcon1 />
          </div>
          <div className="flex flex-col gap-y-[18px]">
            <p className="text-gray-500 text-base ">رویداد</p>
            <p className="font-semibold text-lg text-right">48 s</p>
          </div>
        </div>
        <div className="flex flex-row-reverse items-center gap-4">
          <div>
            <HourIcon />
          </div>
          <div className="flex flex-col gap-y-[18px]">
            <p className="text-gray-500 text-base">ساعت آموزش</p>
            <p className="font-semibold text-lg text-right">
              {user?.totalHours}
            </p>
          </div>
        </div>
        <div className="flex flex-row-reverse items-center gap-4">
          <div>
            <CommentsIcon2 />
          </div>
          <div className="flex flex-col gap-y-[18px]">
            <p className="text-gray-500 text-base">نظرات</p>
            <p className="font-semibold text-lg text-right">
              {user?.totalComments}
            </p>
          </div>
        </div>
      </div>
      {/* learning course */}
      <div className="mb-6">
        <div className="flex items-center flex-row-reverse justify-between border-b border-Neutral-6 pb-4 mb-4">
          <p className="text-base font-medium">دوره‌های در حال مطالعه</p>
          <p className="text-Primary-6 text-xs px-3">مشاهده همه</p>
        </div>
        <div className="flex flex-col gap-y-4">
          {coursesWithStatus.slice(0, 3).map((course) => (
            <div key={course.courseID?._id}>
              <MyCourse
                type="course"
                id={course.courseID?._id}
                image={course.courseID?.imageUrl ?? ""}
                instructor={course.courseID?.instructorID}
                isDone={course.status === "completed" ? true : false}
                progress={course?.progress ?? 0}
                title={course.courseID?.title ?? ""}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Announcements */}
      <div className="mb-6">
        <div className="flex items-center flex-row-reverse justify-between border-b border-Neutral-6 py-2 bg-white rounded-t-2xl">
          <div className="flex items-center gap-2 bg-white px-3 py-1 rounded-2xl">
            <p className="text-base font-medium ">اطلاعیه‌‌ها</p>
            <MessagesIcon />
          </div>
        </div>
        <div className="bg-white   overflow-hidden">
          {loadingMessages ? (
            <div className="p-4">
              <div className="animate-pulse">
                <div className="h-4 bg-gray-200 rounded mb-2"></div>
                <div className="h-3 bg-gray-200 rounded mb-2"></div>
                <div className="h-3 bg-gray-200 rounded w-1/2"></div>
              </div>
            </div>
          ) : messages.length > 0 ? (
            messages.map((message, index) => (
              <div
                key={message._id}
                className={index % 2 === 0 ? "bg-white" : "bg-gray-50"}
              >
                <div className="p-4 text-right">
                  <Announcement message={message} />
                </div>
                {index < messages.length - 1 && (
                  <div className="border-b border-Neutral-6"></div>
                )}
              </div>
            ))
          ) : (
            <div className="p-4 text-center">
              <p className="text-gray-500 text-sm">هیچ اطلاعیه‌ای موجود نیست</p>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default Student;
