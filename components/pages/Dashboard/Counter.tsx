"use client";
import MyCourse from "@/components/DashboardComponents/MyCourse";
import CommentsIcon from "@/components/icons/CommentsIcon";
import CourseIcon2 from "@/components/icons/CourseIcon2";
import EditIcon from "@/components/icons/EditIcon";
import EventIcon2 from "@/components/icons/EventIcon2";
import StudentsIcons from "@/components/icons/StudentsIcons";
import ButtonForm from "@/components/reusableComponents/Button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { UserInfo } from "@/types/Auth";
import { Enrollment } from "@/types/Enrollments";
import { getCookie } from "cookies-next";
import { NextPage } from "next";
import Image from "next/image";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import ArrowLeft2 from "@/components/icons/ArrowLeft2";
import LoadingComponents from "@/components/Utils/Loading";
import InfoIcon2 from "@/components/icons/InfoIcon2";
import CourseIcon4 from "@/components/icons/CourseIcon4";
import StudentIcon2 from "@/components/icons/StudentIcon2";
import CommentsIcon2 from "@/components/icons/CommentsIcon2";
import HourIcon from "@/components/icons/HourIcon";
import axios from "axios";
import MessagesList from "@/components/DashboardComponents/MessagesList";
import InstructorMessageList from "@/components/DashboardComponents/InstructorMessageList";
import { useAuthSlice } from "@/components/hooks/useAuthSlice";
import MyEvent from "@/components/DashboardComponents/myEvents/MyEvent";
import { EventEnrolls, EventEnrollsResponse } from "@/types/event";
import NoItems from "@/components/icons/NoItems";
import ApiClient from "@/service/ApiService";
import EventIcon1 from "@/components/icons/EventIcon1";

interface Props {
  user: UserInfo;
  courses: Enrollment[];
}

const apiClient = new ApiClient();

const Counter: NextPage<Props> = ({ user, courses }) => {
  const params = useParams();
  const instructor = user?.instructorID;
  const [position, setPosition] = useState(params?.dashboard ?? "student");
  const [messagesCount, setMessagesCount] = useState(0);
  const [messages, setMessages] = useState<any[]>([]);
  const [myEvents, setMyEvents] = useState<EventEnrolls[]>([]);
  const { user: authSliceDataUser } = useAuthSlice();
  const router = useRouter();
  useEffect(() => {
    if (!user?.isInstructor) {
      setPosition("student");
    }
  }, [user?.isInstructor]);

  useEffect(() => {
    const fetchMessages = async () => {
      try {
        const token = getCookie("auth_token");
        if (!token) return;
        const apiUrl = process.env.NEXT_PUBLIC_API_URL;
        const res = await axios.get(`${apiUrl}messages`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        const allMessages = res.data?.data?.messages || [];
        const filtered = allMessages.filter((msg: any) => {
          if (msg.roles?.includes("users") && user?.role === "user")
            return true;
          if (
            msg.targetingType === "specific" &&
            msg.targetUsers?.includes(user?._id)
          )
            return true;
          if (msg.targetingType === "all") return true;
          return false;
        });
        setMessages(filtered);
        setMessagesCount(filtered.length);
      } catch (err) {
        setMessages([]);
        setMessagesCount(0);
      }
    };
    if (user?._id) fetchMessages();
  }, [user?._id, user?.role]);

  useEffect(() => {
    if (!user?._id) return;

    const fetchMyEvents = async () => {
      try {
        const response = await apiClient.get<EventEnrollsResponse>(
          `event-enrolls?open[eventID.instructors.instructorID]&userID=${user._id}&eventID.status=active`,
        );
        const eventEnrolls = response?.data?.data.eventEnrolls ?? [];
        setMyEvents(eventEnrolls);
      } catch (error) {
        console.error("Failed to fetch events:", error);
        setMyEvents([]);
      }
    };

    fetchMyEvents();
  }, [user?._id]);

  const handelPositionChange = (position: string) => {
    setPosition(position);

    router.push(`/dashboard/${position}`);
  };
  // const coursesWithStatus = courses.filter(
  //   (course) => course.status !== "completed",
  // );

  return (
    <div className="mx-4 mt-2">
      <Tabs
        defaultValue={position as string}
        className="max-w-[1440px] lg:mx-auto"
      >
        {user?.isInstructor && (
          <TabsList className="grid w-full grid-cols-2 bg-white py-0 mb-4 mt-2 lg:hidden">
            <TabsTrigger
              onClick={() => {
                handelPositionChange("instructor");
              }}
              value="instructor"
              className="data-[state=active]:bg-Primary-6 data-[state=active]:text-white py-2 px-4 text-xs"
            >
              پیشخوان تدریس
            </TabsTrigger>
            <TabsTrigger
              onClick={() => {
                handelPositionChange("student");
              }}
              value="student"
              className="data-[state=active]:bg-Primary-6 data-[state=active]:text-white py-2 px-4 text-xs"
            >
              پیشخوان یادگیری
            </TabsTrigger>
          </TabsList>
        )}
        <TabsContent value="instructor">
          {!!user?.isInstructor ? (
            <>
              {/* Notification Card */}
              {!user?.phoneNumber && (
                <div className="bg-white p-4 rounded-2xl mb-6">
                  <div className="flex items-start gap-2 flex-row">
                    <div className="flex flex-col gap-y-4 w-full">
                      <p className="text-Generic-Black text-right flex gap-2 flex-col">
                        <span className="flex flex-row-reverse justify-start gap-2">
                          <InfoIcon2 />
                          <span>توجه</span>
                        </span>
                        موبایل شما هنوز تأیید نشده است. (برای تایید موبایل خود،
                        روی دکمه زیر کلیک کنید.) کن
                      </p>
                      <ButtonForm type="primary" className="w-fit">
                        <Link
                          href={"/dashboard/instructor?tab=edit-instructor"}
                          className="font-medium text-base"
                        >
                          تأیید موبایل{" "}
                        </Link>
                      </ButtonForm>
                    </div>
                  </div>
                </div>
              )}
              {(!user?.name || !user?.lastName) && (
                <div className="bg-white p-4 rounded-2xl mb-6">
                  <div className="flex items-start gap-2 flex-row">
                    <div className="flex flex-col gap-y-4 w-full">
                      <div className="text-Generic-Black text-right flex gap-2 flex-row-reverse">
                        <InfoIcon2 />
                        <p dir="rtl" className="">
                          <span className="pl-1">{user?.name}</span>
                          عزیز، برای تکمیل پروفایلت روی دکمه زیر کلیک کن!
                        </p>
                      </div>
                      <ButtonForm type="primary" className="w-fit">
                        <Link
                          href={"/dashboard/instructor?tab=edit-instructor"}
                          className="font-medium text-base"
                        >
                          تکمیل پروفایل تدریس
                        </Link>
                      </ButtonForm>
                    </div>
                  </div>
                </div>
              )}

              {/* Instructor Profile */}
              <div className="bg-white py-6 mx-auto rounded-lg mb-6 flex flex-col items-center lg:hidden">
                <div className="relative w-24 h-24 mb-3">
                  <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-teal-100">
                    <Image
                      src={
                        authSliceDataUser?.instructorID?.imageUrl ??
                        "/images/teacher-default.png"
                      }
                      alt={instructor?.username ?? "instructor"}
                      width={96}
                      height={96}
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>
                <h2 className="text-lg font-semibold">
                  {instructor?.displayName}
                </h2>
                <p className="text-gray-600 mb-3 text-center">
                  {instructor?.expertise}
                </p>
                <ButtonForm type="border">
                  <Link
                    href={"/dashboard/instructor?tab=edit-instructor"}
                    className="flex gap-1 items-center text-xs"
                  >
                    ویرایش پروفایل
                    <EditIcon />
                  </Link>
                </ButtonForm>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-4 mb-6 bg-white rounded-2xl p-4 lg:hidden">
                {/* <div className="flex flex-row-reverse items-center gap-2">
                  <div className="bg-blue-100 p-2 rounded-full">
                    <EventIcon2 />
                  </div>
                  <div className="flex flex-col gap-y-[10px]">
                    <p className="text-gray-500 text-sm">رویداد</p>
                    <p className="font-semibold text-base text-right">48 s</p>
                  </div>
                </div> */}
                <div className="flex flex-row-reverse items-center gap-2">
                  <div className="bg-purple-100 p-2 rounded-full">
                    <CourseIcon2 />
                  </div>
                  <div className="flex flex-col gap-y-[10px]">
                    <p className="text-gray-500 text-sm">دوره</p>
                    <p className="font-semibold text-base text-right">
                      {instructor?.statistics?.coursesCreated}
                    </p>
                  </div>
                </div>
                <div className="flex flex-row-reverse items-center gap-2">
                  <div className="bg-pink-100 p-2 rounded-full">
                    <CommentsIcon />
                  </div>
                  <div className="flex flex-col gap-y-[10px]">
                    <p className="text-gray-500 text-sm">نظرات</p>
                    <p className="font-semibold text-base text-right">
                      {instructor?.statistics?.commentsReceived}
                    </p>
                  </div>
                </div>
                <div className="flex flex-row-reverse items-center gap-2">
                  <div className="bg-teal-100 p-2 rounded-full">
                    <StudentsIcons />
                  </div>
                  <div className="flex flex-col gap-y-[10px]">
                    <p className="text-gray-500 text-sm">فراگیران</p>
                    <p className="font-semibold text-base text-right">
                      {instructor?.statistics?.totalLearners}
                    </p>
                  </div>
                </div>
              </div>

              <div className="lg:flex flex-row-reverse justify-around gap-4 mb-6 bg-white rounded-2xl px-8 py-9 hidden">
                <div className="flex flex-row-reverse items-center gap-4">
                  <div>
                    <CourseIcon4 />
                  </div>
                  <div className="flex flex-col gap-y-[18px]">
                    <p className="text-gray-500 text-base">دوره</p>
                    <p className="font-semibold text-lg text-right">
                      {instructor?.statistics?.coursesCreated}
                    </p>
                  </div>
                </div>
                <div className="flex flex-row-reverse items-center gap-4">
                  <div>
                    <EventIcon1 />
                  </div>
                  <div className="flex flex-col gap-y-[18px]">
                    <p className="text-gray-500 text-base ">رویداد</p>
                    <p className="font-semibold text-lg text-right">
                      {user?.instructorID?.numberOfEvents}
                    </p>
                  </div>
                </div>
                <div className="flex flex-row-reverse items-center gap-4">
                  <div>
                    <StudentIcon2 />
                  </div>
                  <div className="flex flex-col gap-y-[18px]">
                    <p className="text-gray-500 text-base">فراگیران</p>
                    <p className="font-semibold text-lg text-right">
                      {instructor?.statistics?.totalLearners}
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
                      {instructor?.statistics?.commentsReceived}
                    </p>
                  </div>
                </div>
              </div>

              {/* Section Tabs - Redesigned with image */}

              <div className="flex justify-between mb-6 gap-4">
                <div className="bg-white rounded-2xl relative flex-1 overflow-hidden p-4">
                  <div className="flex items-center">
                    <div className="bg-Primary-2 text-Primary-7 p-2 rounded-tl-2xl rounded-br-2xl absolute top-0 left-0 flex gap-1 items-center flex-row-reverse text-xs">
                      <span className="text-xs">
                        {instructor?.numberOfEvents}
                      </span>
                      <span className="block text-xs">رویداد</span>
                    </div>
                    <div className="flex-1 flex-col flex items-end">
                      <EventIcon2 color="#0FA3B3" />
                      <Link
                        href={"/dashboard/instructor?tab=my-events"}
                        className="flex items-center gap-1 mt-2 w-full justify-between"
                      >
                        <ArrowLeft2 />
                        <span className="text-lg">رویدادها</span>
                      </Link>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-2xl relative flex-1 overflow-hidden p-4">
                  <div className="flex items-center">
                    <div className="bg-Primary-2 text-Primary-7  p-2 rounded-tl-2xl rounded-br-2xl absolute top-0 left-0 flex gap-1 items-center flex-row-reverse text-xs">
                      <span className="text-xs">
                        {instructor?.statistics?.coursesCreated}
                      </span>
                      <span className="block text-xs">دوره</span>
                    </div>
                    <div className="flex-1 flex flex-col items-end">
                      <CourseIcon2 color="#0FA3B3" />
                      <Link
                        href={"/dashboard/instructor?tab=my-courses"}
                        className="flex items-center gap-1 mt-2 w-full justify-between"
                      >
                        <ArrowLeft2 />
                        <span className="text-lg">دوره‌ها</span>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
              <InstructorMessageList user={user} />
            </>
          ) : (
            <LoadingComponents />
          )}
        </TabsContent>
        <TabsContent value="student">
          {!!user ? (
            <>
              {/* Notification Card */}
              {(!user?.name || !user?.phoneNumber || !user?.lastName) && (
                <div className="bg-white p-4 rounded-2xl mb-6">
                  <div className="flex items-start gap-2 flex-row-reverse">
                    <div className="flex flex-col gap-y-4 w-full">
                      <div className="text-Generic-Black text-right flex gap-2 flex-row-reverse">
                        <InfoIcon2 />
                        <p dir="rtl" className="">
                          <span className=" pl-1">{user?.name}</span>
                          عزیز، برای تکمیل پروفایلت روی دکمه زیر کلیک کن!
                        </p>
                      </div>
                      <ButtonForm type="primary" className="w-fit">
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
              {/* Student Profile */}
              <div className="bg-white py-6 mx-auto rounded-lg mb-6 flex flex-col items-center lg:hidden">
                <div className="relative w-24 h-24 mb-3">
                  <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-teal-100">
                    <Image
                      src={authSliceDataUser?.imageUrl ?? ""}
                      alt={user?.displayName ?? "instructor"}
                      width={96}
                      height={96}
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>
                <h2 className="text-lg font-semibold">{user?.displayName}</h2>
                <ButtonForm type="border">
                  <Link
                    href={"/dashboard/student?tab=edit-student"}
                    className="flex gap-1 items-center text-xs"
                  >
                    ویرایش پروفایل
                    <EditIcon />
                  </Link>
                </ButtonForm>
              </div>
              {/* Stats */}
              <div className="grid grid-cols-3 gap-4 mb-6 bg-white rounded-2xl p-4 lg:hidden">
                <div className="flex flex-row-reverse items-center gap-2">
                  <div className="bg-blue-100 p-2 rounded-full">
                    <EventIcon2 />
                  </div>
                  <div>
                    <p className="text-gray-500 text-sm">رویداد</p>
                    <p className="font-semibold text-base text-right">
                      {user?.totalEvents}
                    </p>
                  </div>
                </div>
                <div className="flex flex-row-reverse items-center gap-2">
                  <div className="bg-purple-100 p-2 rounded-full">
                    <CourseIcon2 />
                  </div>
                  <div>
                    <p className="text-gray-500 text-sm">دوره</p>
                    <p className="font-semibold text-base text-right">
                      {user?.totalCourses}
                    </p>
                  </div>
                </div>
                <div className="flex flex-row-reverse items-center gap-2">
                  <div className="bg-pink-100 p-2 rounded-full">
                    <CommentsIcon />
                  </div>
                  <div>
                    <p className="text-gray-500 text-sm">نظرات</p>
                    <p className="font-semibold text-base text-right">
                      {user?.totalComments}
                    </p>
                  </div>
                </div>
                <div className="flex flex-row-reverse items-center gap-2">
                  <div className="bg-teal-100 p-2 rounded-full">
                    <StudentsIcons />
                  </div>
                  <div>
                    <p className="text-gray-500 text-sm text-right">
                      ساعت آموزش
                    </p>
                    <p className="font-semibold text-base text-right">
                      {Math.round(user?.totalHours ?? 0)}
                    </p>
                  </div>
                </div>
              </div>
              <div className="lg:flex flex-row-reverse justify-between mb-6 bg-white rounded-2xl px-24 py-9 hidden">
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
                    <p className="font-semibold text-lg text-right">
                      {user?.totalEvents}
                    </p>
                  </div>
                </div>
                <div className="flex flex-row-reverse items-center gap-4">
                  <div>
                    <HourIcon />
                  </div>
                  <div className="flex flex-col gap-y-[18px]">
                    <p className="text-gray-500 text-base">ساعت آموزش</p>
                    <p className="font-semibold text-lg text-right">
                      {Math.round(user?.totalHours ?? 0)}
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
                {/* Messages Counter Desktop */}
              </div>
              <div className="mb-4">
                <MessagesList user={user} />
              </div>
              {courses?.length > 0 && (
                <div className="mb-8 lg:mb-0">
                  <div className="flex items-center flex-row-reverse justify-between border-b border-border-Secondary py-4 mb-4">
                    <p className="text-base font-medium">
                      دوره‌های در حال مطالعه
                    </p>
                    <Link
                      href={"/dashboard/student?tab=my-courses"}
                      className="text-Primary-6 text-xs px-3"
                    >
                      مشاهده همه
                    </Link>
                  </div>
                  <div className="flex flex-col gap-y-4" dir="rtl">
                    {courses?.slice(0, 3).map((course) => (
                      <div key={course.courseID?._id}>
                        <MyCourse
                          type="course"
                          id={course.courseID?.slug}
                          image={course.courseID?.imageUrl ?? ""}
                          instructor={course.courseID?.instructorID}
                          isDone={course?.progress === 100 ? true : false}
                          progress={course?.progress ?? 0}
                          title={course.courseID?.title ?? ""}
                        />
                      </div>
                    ))}
                  </div>
                </div>
              )}
              {myEvents?.length > 0 ? (
                <div className="mt-6 mb-6 lg:mb-0">
                  <div className="flex items-center flex-row-reverse justify-between border-b border-border-Secondary py-4 mb-4">
                    <p className="text-base font-medium">رویدادهای فعال</p>
                    <Link
                      href={"/dashboard/student?tab=my-events"}
                      className="text-Primary-6 text-xs px-3"
                    >
                      مشاهده همه
                    </Link>
                  </div>
                  <div className="flex flex-col gap-y-4" dir="rtl">
                    {myEvents?.slice(0, 3).map((event) => (
                      <div key={event._id}>
                        <MyEvent
                          id={event.eventID.slug}
                          image={event.eventID.imageURL ?? ""}
                          instructor={event.eventID.instructors}
                          title={event.eventID.title ?? ""}
                          startedDateTime={event.eventID.startTime ?? 0}
                        />
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <>
                  <div className="mt-6 mb-6 lg:mb-0">
                    <div className="flex items-center flex-row-reverse justify-between border-b border-border-Secondary py-4 mb-4">
                      <p className="text-base font-medium">رویدادهای فعال</p>
                    </div>
                    <div
                      className="flex justify-center flex-col items-center gap-2 mt-10 mb-6"
                      dir="rtl"
                    >
                      <div className="hidden lg:block">
                        <NoItems
                          Wsize={160}
                          Hsize={128}
                          fillColor="#f5f5f5"
                          fillSecondColor="#ffffff"
                        />
                      </div>
                      <div className="block lg:hidden">
                        <NoItems
                          Wsize={123}
                          Hsize={98}
                          fillColor="#f5f5f5"
                          fillSecondColor="#ffffff"
                        />
                      </div>{" "}
                      <span className="text-lg font-medium">
                        رویداد فعالی ندارید.
                      </span>
                    </div>
                  </div>
                </>
              )}
            </>
          ) : (
            <LoadingComponents />
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default Counter;
