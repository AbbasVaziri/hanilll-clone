"use client";
import EditIcon from "@/components/icons/EditIcon";
import ButtonForm from "@/components/reusableComponents/Button";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { NextPage } from "next";
import Image from "next/image";
import Link from "next/link";
import { useState, useEffect } from "react";
import MenuStudent from "./MenuStudent";
import MenuInstructor from "./MenuInstructor";
import { UserInfo } from "@/types/Auth";
import { useParams, useRouter } from "next/navigation";
import LoadingComponents from "@/components/Utils/Loading";
import { useAuthSlice } from "@/components/hooks/useAuthSlice";
import ApiClient from "@/service/ApiService";

interface Props {
  user: UserInfo;
}

const InstructorMenu: NextPage<Props> = ({ user }) => {
  const params = useParams();
  const [position, setPosition] = useState(params?.dashboard ?? "student");
  const router = useRouter();

  const [isRefreshing, setIsRefreshing] = useState(false);
  const [localUser, setLocalUser] = useState<UserInfo | null>(null);
  const { user: reduxUser, refreshUserProfile } = useAuthSlice();
  const apiClient = new ApiClient();

  const refreshUserData = async () => {
    try {
      setIsRefreshing(true);
      const response = await apiClient.get<any>("auth/me");
      const responseData = response?.data;

      if (responseData && responseData.status === "success") {
        setLocalUser(responseData.data.user);
      }
    } catch (error) {
      console.error("Error refreshing user data:", error);
    } finally {
      setIsRefreshing(false);
    }
  };

  useEffect(() => {
    if (!user?.isInstructor) {
      setPosition("student");
    }
  }, [user?.isInstructor]);

  useEffect(() => {
    if (user) {
      setLocalUser(user);
    }
  }, [user]);

  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const fromEdit = urlParams.get("fromEdit");
    const fromStudentEdit = urlParams.get("fromStudentEdit");

    if (fromEdit === "true") {
      refreshUserData();
      const newUrl = new URL(window.location.href);
      newUrl.searchParams.delete("fromEdit");
      window.history.replaceState({}, "", newUrl.toString());
    }

    if (fromStudentEdit === "true") {
      refreshUserData();
      const newUrl = new URL(window.location.href);
      newUrl.searchParams.delete("fromStudentEdit");
      window.history.replaceState({}, "", newUrl.toString());
    }
  }, [window.location.search]);

  useEffect(() => {
    if (position === "instructor") {
      const lastUpdate = localStorage.getItem("profile_last_update");

      if (lastUpdate) {
        const lastUpdateTime = parseInt(lastUpdate);
        const now = Date.now();
        const timeDiff = now - lastUpdateTime;

        if (timeDiff < 30000) {
          refreshUserData();
          localStorage.removeItem("profile_last_update");
        }
      }
    }
  }, [position]);

  useEffect(() => {
    if (position === "student") {
      const lastUpdate = localStorage.getItem("profile_last_update");

      if (lastUpdate) {
        const lastUpdateTime = parseInt(lastUpdate);
        const now = Date.now();
        const timeDiff = now - lastUpdateTime;

        if (timeDiff < 30000) {
          refreshUserData();
          localStorage.removeItem("profile_last_update");
        }
      }
    }
  }, [position]);

  useEffect(() => {
    const checkForUpdates = () => {
      const lastUpdate = localStorage.getItem("profile_last_update");
      if (lastUpdate) {
        const lastUpdateTime = parseInt(lastUpdate);
        const now = Date.now();
        const timeDiff = now - lastUpdateTime;

        if (timeDiff < 30000) {
          refreshUserData();
          localStorage.removeItem("profile_last_update");
        }
      }
    };

    const interval = setInterval(checkForUpdates, 3000);

    return () => {
      clearInterval(interval);
    };
  }, []);

  const handelPositionChange = (position: string) => {
    setPosition(position);
    router.push(`/dashboard/${position}`);
  };

  const currentUser = reduxUser || localUser || user;

  return (
    <div className=" flex flex-col gap-y-6">
      <div className="bg-white rounded-2xl pt-4 px-4 w-[306px]">
        {currentUser?.isInstructor && (
          <Tabs
            defaultValue={position as string}
            className="max-w-[300px] bg-background p-0 rounded-[8px]"
          >
            <TabsList className="grid w-full grid-cols-2 bg-transparent p-0 mb-[14px]">
              <TabsTrigger
                onClick={() => handelPositionChange("student")}
                value="student"
                className="data-[state=active]:bg-Primary-6 data-[state=active]:text-white py-4 px-5 text-xs bg-background cursor-pointer rounded-[8px]"
              >
                پیشخوان یادگیری
              </TabsTrigger>
              <TabsTrigger
                onClick={() => handelPositionChange("instructor")}
                value="instructor"
                className="data-[state=active]:bg-Primary-6 data-[state=active]:text-white py-4 px-5 text-xs bg-background cursor-pointer rounded-[8px]"
              >
                پیشخوان تدریس
              </TabsTrigger>
            </TabsList>
          </Tabs>
        )}
        {position === "instructor" && (
          <div className="py-6 mx-auto flex flex-col items-center">
            <div className="relative w-28 h-28 mb-4">
              <div className="w-28 h-28 rounded-full overflow-hidden border-4 border-teal-100">
                {isRefreshing ? (
                  <div className="w-full h-full flex items-center justify-center bg-gray-100">
                    <div className="w-6 h-6 border-2 border-teal-500 border-t-transparent rounded-full animate-spin"></div>
                  </div>
                ) : (
                  <Image
                    src={
                      currentUser?.instructorID?.imageUrl ??
                      "/images/teacher-default.png"
                    }
                    alt={currentUser?.instructorID?.displayName ?? "instructor"}
                    width={112}
                    height={112}
                    className="object-cover h-full w-full"
                  />
                )}
              </div>
            </div>
            <h2 className="text-sm font-medium mb-4">
              {isRefreshing
                ? "در حال بروزرسانی..."
                : currentUser?.instructorID?.displayName}
            </h2>
            <p className="text-gray-600 mb-8 text-sm">
              {isRefreshing ? "..." : currentUser?.instructorID?.expertise}
            </p>
            <ButtonForm type="border">
              <Link
                href={"/dashboard/instructor?tab=edit-instructor"}
                className="flex gap-2 items-center text-xs"
              >
                <EditIcon />
                ویرایش پروفایل
              </Link>
            </ButtonForm>
          </div>
        )}
        {position === "student" && (
          <div className=" py-6 mx-auto flex flex-col items-center">
            <div className="relative w-28 h-28 mb-3">
              <div className="w-28 h-28 rounded-full overflow-hidden border-4 border-teal-100">
                {isRefreshing ? (
                  <div className="w-full h-full flex items-center justify-center bg-gray-100">
                    <div className="w-6 h-6 border-2 border-teal-500 border-t-transparent rounded-full animate-spin"></div>
                  </div>
                ) : (
                  <Image
                    src={currentUser?.imageUrl ?? ""}
                    alt={currentUser?.name ?? "student"}
                    width={112}
                    height={112}
                    className="object-cover h-full w-full"
                  />
                )}
              </div>
            </div>
            <h2 className="text-sm text-center font-medium mb-8">
              {isRefreshing ? "در حال بروزرسانی..." : currentUser?.displayName}
            </h2>
            <ButtonForm type="border">
              <Link
                href={"/dashboard/student?tab=edit-student"}
                className="flex  gap-2 items-center text-xs"
              >
                <EditIcon />
                ویرایش پروفایل
              </Link>
            </ButtonForm>
          </div>
        )}
      </div>
      <div className="bg-white rounded-2xl w-[306px]">
        {position === "instructor" && <MenuInstructor />}
        {position === "student" && <MenuStudent />}
      </div>
    </div>
  );
};

export default InstructorMenu;
