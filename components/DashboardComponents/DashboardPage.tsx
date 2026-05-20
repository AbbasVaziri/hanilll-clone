"use client";
import InstructorDashboardDesktop from "@/components/pages/Dashboard/InstructorDashboardDesktop";
import InstructorMenu from "@/components/pages/Dashboard/InstructorMenu";
import LoadingComponents from "@/components/Utils/Loading";
import ApiClient from "@/service/ApiService";
import { setInfoCount } from "@/store/notifCount";
import { UserData, UserInfo } from "@/types/Auth";
import { Enrollment, EnrollmentsData } from "@/types/Enrollments";
import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { useMetadata } from "@/providers/MetadataProvider";
import { useParams, useSearchParams } from "next/navigation";

const apiClient = new ApiClient();

const DashbosrdPage = ({}) => {
  const [user, setUser] = useState<UserInfo>();
  const [Courses, setCourses] = useState<Enrollment[]>();
  const { setMetadata, resetMetadata } = useMetadata();
  const params = useParams();
  const searchParams = useSearchParams();

  const dispatch = useDispatch();

  useEffect(() => {
    const dashboardType = params.dashboard as string;
    const tab = searchParams.get("tab");
    let title = "داشبورد";
    let description = "مدیریت پنل کاربری";

    if (dashboardType === "instructor") {
      title = "پیشخوان تدریس | هانیل";
    } else if (dashboardType === "student") {
      title = "پیشخوان یادگیری | هانیل";
    }

    switch (tab) {
      case "edit-instructor":
        title = " ویرایش پروفایل تدریس | هانیل";
        description = "ویرایش اطلاعات مربی";
        break;
      case "edit-student":
        title = " ویرایش پروفایل یادگیری | هانیل";
        description = "ویرایش اطلاعات کاربری";
        break;
      case "messages":
        title = "اعلان ها | هانیل";
        description = "";
        break;
      case "course-statistics":
        title = "آمار دوره‌ها | هانیل";
        description = "";
        break;
      case "financial-report":
        title = "گزارش مالی | هانیل";
        description = "";
        break;
      case "bookmarks":
        title = "نشان شده ها | هانیل";
        description = "";
        break;
      case "studentlist":
        title = "لیست فراگیران | هانیل";
        description = "";
        break;
      case "studentlistEvent":
        title = "لیست فراگیران رویداد | هانیل";
        description = "";
        break;
      case "events-statistics":
        title = "هانیل | آمار رویداد‌ها";
        description = "";
        break;
      case "my-courses":
        if (dashboardType === "instructor") {
          title = "دوره‌های ایجاد شده | هانیل";
          description = "لیست دوره‌های ایجاد شده توسط شما";
        } else if (dashboardType === "student") {
          title = "دوره‌های من | هانیل";
          description = "لیست دوره‌هایی که در آن‌ها ثبت‌نام کرده‌اید";
        }
        break;
      case "my-events":
        if (dashboardType === "student") {
          title = "رویداد‌های من | هانیل";
          description = "لیست رویدادهایی که در آن‌ها ثبت‌نام کرده‌اید";
        } else if (dashboardType === "instructor") {
          title = "رویدادهای ایجاد شده | هانیل";
          description = "لیست رویدادهای ایجاد شده توسط شما";
        }
        break;
    }

    setMetadata(title, description);

    return () => {
      resetMetadata();
    };
  }, [params.dashboard, searchParams, setMetadata, resetMetadata]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const result = await apiClient.get<UserData>(`auth/me`);
        setUser(result?.data?.data?.user);
        dispatch(setInfoCount(result?.data?.data?.user.unreadMessages));
      } catch (error) {
        console.error("Error fetching course:", error);
      }
    };
    fetchData();
  }, []);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const result = await apiClient.get<EnrollmentsData>(
          `enrollments?open[courseID.instructorID]&userID=${user?._id}&progress[lt]=100`,
        );
        setCourses(result?.data?.data?.enrollments);
      } catch (error) {
        console.error("Error fetching course:", error);
      }
    };
    if (user) {
      fetchData();
    }
  }, [user]);

  if (!user) return <LoadingComponents />;
  return (
    <div className="bg-background">
      <main className="max-w-[1440px] 2xl:px-16 2xl:mx-auto pb-14 flex gap-x-5 relative flex-row lg:py-6 lg:mx-[72px] min-h-[100dvh]">
        <div className="lg:block hidden">
          <InstructorMenu user={user} />
        </div>
        <InstructorDashboardDesktop user={user} courses={Courses ?? []} />
      </main>
      {/* <div className="block lg:hidden">
          <InstructorDashboard user={user} courses={Courses ?? []} />
        </div> */}
    </div>
  );
};

export default DashbosrdPage;
