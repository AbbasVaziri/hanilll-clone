"use client";

import MyCourse from "@/components/DashboardComponents/MyCourse";
import ArrowRight from "@/components/icons/ArrowRight";
import SearchNormal from "@/components/icons/SearchNormal";
import Pagination from "@/components/reusableComponents/Pagination";
import ApiClient from "@/service/ApiService";
import clsx from "clsx";
import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { UserInfo } from "@/types/Auth";
import { Enrollment } from "@/types/Enrollments";
import NoItems from "@/components/icons/NoItems";
import { convertTimestamp } from "@/utils/date";
import LoadingComponents from "@/components/Utils/Loading";

interface Props {
  user: UserInfo;
  type?: "course" | "event";
}

export default function Student({ user, type = "course" }: Props) {
  const router = useRouter();
  const [showCompletedCourses, setShowCompletedCourses] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const [finishedEnrollments, setFinishedEnrollments] = useState<Enrollment[]>(
    [],
  );
  const [finishedEnrollmentsTotal, setFinishedEnrollmentsTotal] =
    useState<number>();

  const [inProgressEnrollments, setInProgressEnrollments] = useState<
    Enrollment[]
  >([]);
  const [inProgressEnrollmentsTotal, setInProgressEnrollmentsTotal] =
    useState<number>();

  const [currentPageFinished, setCurrentPageFinished] = useState(1);
  const [currentPageInProgress, setCurrentPageInProgress] = useState(1);
  const itemsPerPage = 7;
  const [searchTerm, setSearchTerm] = useState<string>("");
  const apiClient = new ApiClient();

  // Dynamic text based on type
  const pageTitle = type === "course" ? "دوره‌های من" : "رویداد‌های من";
  const searchPlaceholder = type === "course" ? "جستجو دوره" : "جستجو رویداد";
  const completedTabLabel =
    type === "course" ? "دوره‌های تکمیل شده" : "رویداد‌های منقضی شده";
  const activeTabLabel =
    type === "course" ? "دوره‌های در حال مطالعه" : "رویداد‌های فعال";
  const emptyMessage =
    type === "course"
      ? "دوره‌ای برای مطالعه ندارید."
      : "هنوز در هیچ رویدادی ثبت‌نام نکرده‌اید.";

  // const toggleShowCompletedCourses = () => {
  //   setShowCompletedCourses((prev) => !prev);
  // };

  useEffect(() => {
    (async () => {
      if (!user?._id) return;

      setIsLoading(true);
      try {
        if (type === "course") {
          // Finished courses
          const resFinished = await apiClient.get(
            `/enrollments?open[courseID.instructorID]&userID=${user?._id}&page=${currentPageFinished}&limit=${itemsPerPage}&progress=100`,
          );
          const finishedEnrollments =
            (resFinished as any)?.data?.data?.enrollments || [];
          setFinishedEnrollments(finishedEnrollments);
          setFinishedEnrollmentsTotal((resFinished as any)?.data?.total);

          // in progress courses
          const resInProgress = await apiClient.get(
            `/enrollments?open[courseID.instructorID]&userID=${user?._id}&page=${currentPageInProgress}&limit=${itemsPerPage}&progress[lt]=100`,
          );
          const inProgressEnrollments =
            (resInProgress as any)?.data?.data?.enrollments || [];
          setInProgressEnrollments(inProgressEnrollments);
          setInProgressEnrollmentsTotal((resInProgress as any)?.data?.total);
        } else if (type === "event") {
          const resExpired = await apiClient.get(
            `/event-enrolls?open[eventID]=title,slug,imageURL,startTime,finishTime,status&open[eventID.instructors.instructorID]=username,displayName,imageUrl&userID=${user?._id}&page=${currentPageFinished}&limit=${itemsPerPage}&eventID.status=expired`,
          );
          const expiredEvents =
            (resExpired as any)?.data?.data?.eventEnrolls || [];
          setFinishedEnrollments(expiredEvents);
          setFinishedEnrollmentsTotal((resExpired as any)?.data?.total || 0);

          const resActive = await apiClient.get(
            `/event-enrolls?open[eventID]=title,slug,imageURL,startTime,finishTime,status&open[eventID.instructors.instructorID]=username,displayName,imageUrl&userID=${user?._id}&page=${currentPageInProgress}&limit=${itemsPerPage}&eventID.status=active`,
          );
          const activeEvents =
            (resActive as any)?.data?.data?.eventEnrolls || [];
          setInProgressEnrollments(activeEvents);
          setInProgressEnrollmentsTotal((resActive as any)?.data?.total || 0);
        }
      } catch {
        setFinishedEnrollments([]);
        setInProgressEnrollments([]);
        setFinishedEnrollmentsTotal(0);
        setInProgressEnrollmentsTotal(0);
      } finally {
        setIsLoading(false);
      }
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentPageInProgress, currentPageFinished, type, user?._id]);

  const filteredFinishedCourses = finishedEnrollments.filter((item) => {
    if (type === "course") {
      return item?.courseID?.title
        ?.toLowerCase()
        ?.includes(searchTerm.toLowerCase());
    } else {
      return (item as any)?.eventID?.title
        ?.toLowerCase()
        ?.includes(searchTerm.toLowerCase());
    }
  });

  const filteredInProgressCourses = inProgressEnrollments.filter((item) => {
    if (type === "course") {
      return item?.courseID?.title
        ?.toLowerCase()
        ?.includes(searchTerm.toLowerCase());
    } else {
      return (item as any)?.eventID?.title
        ?.toLowerCase()
        ?.includes(searchTerm.toLowerCase());
    }
  });

  const handlePageChangeFinished = (pageNumber: number) => {
    setCurrentPageFinished(pageNumber);
  };
  const handlePageChangeInProgress = (pageNumber: number) => {
    setCurrentPageInProgress(pageNumber);
  };

  const handleNavigateToDashboard = () => {
    router.push("/dashboard/student");
  };

  return (
    <>
      <div className="px-4">
        <div className="flex justify-start items-center gap-2 pt-4 lg:hidden">
          <button onClick={handleNavigateToDashboard}>
            <ArrowRight />
          </button>
          <p className="text-sm font-medium">{pageTitle}</p>
        </div>

        <div className="mt-4 lg:hidden">
          <div className="relative">
            <input
              type="search"
              placeholder={searchPlaceholder}
              className="w-full border border-border-Primary rounded-lg outline-none pr-10 pl-2 py-2 [&::-webkit-search-cancel-button]:appearance-none [&::-webkit-search-cancel-button]:h-5 [&::-webkit-search-cancel-button]:w-5 [&::-webkit-search-cancel-button]:bg-[url('data:image/svg+xml;charset=utf-8,%3Csvg%20fill=%22none%22%20stroke=%22%23666%22%20viewBox=%220%200%2024%2024%22%20xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cpath%20d=%22M6%206l12%2012M6%2018L18%206%22%20strokeLinecap=%22round%22%20strokeWidth=%222%22/%3E%3C/svg%3E')] [&::-webkit-search-cancel-button]:bg-contain cursor-pointer bg-white placeholder-content-Disabled text-sm font-normal"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <div className="absolute right-4 top-2 w-4 h-4">
              <SearchNormal />
            </div>
          </div>
        </div>
      </div>
      <div className="mt-3 lg:mt-0 bg-white rounded-t-4xl lg:rounded-2xl px-4 pt-6 lg:p-8 min-h-[86dvh]">
        <div className="lg:flex justify-between">
          <div className="bg-Neutral-4 text-xs overflow-hidden rounded-lg flex justify-between cursor-pointer font-normal  lg:w-[343px] lg:h-10 ">
            <button
              className={clsx("p-4 lg:p-3 w-full", {
                "bg-Primary-6 text-white rounded-lg ": !showCompletedCourses,
                "text-content-Secondary cursor-pointer": showCompletedCourses,
              })}
              onClick={() => setShowCompletedCourses(false)}
            >
              {activeTabLabel}
            </button>
            <button
              className={clsx("p-4 lg:p-3 w-full ", {
                "bg-Primary-6 text-white rounded-lg": showCompletedCourses,
                "text-content-Secondary cursor-pointer": !showCompletedCourses,
              })}
              onClick={() => setShowCompletedCourses(true)}
            >
              {completedTabLabel}
            </button>
          </div>
          <div className="mt-4 lg:mt-0 hidden lg:block lg:w-[343px]">
            <div className="relative w-full">
              <input
                type="search"
                placeholder={searchPlaceholder}
                className="w-full border border-border-Primary rounded-lg outline-none pr-10 pl-2 py-2 [&::-webkit-search-cancel-button]:appearance-none [&::-webkit-search-cancel-button]:h-5 [&::-webkit-search-cancel-button]:w-5 [&::-webkit-search-cancel-button]:bg-[url('data:image/svg+xml;charset=utf-8,%3Csvg%20fill=%22none%22%20stroke=%22%23666%22%20viewBox=%220%200%2024%2024%22%20xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cpath%20d=%22M6%206l12%2012M6%2018L18%206%22%20strokeLinecap=%22round%22%20strokeWidth=%222%22/%3E%3C/svg%3E')] [&::-webkit-search-cancel-button]:bg-contain cursor-pointer bg-white placeholder-content-Disabled text-sm font-normal"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <div className="absolute right-4 top-2 w-4 h-4">
                <SearchNormal />
              </div>
            </div>
          </div>
        </div>
        <section className="my-6 lg:my-10 flex flex-col gap-6 pb-4">
          {isLoading ? (
            <div className="flex justify-center items-center py-20">
              <LoadingComponents />
            </div>
          ) : showCompletedCourses ? (
            filteredFinishedCourses.length > 0 ? (
              <>
                {filteredFinishedCourses.map((item) => {
                  if (type === "course") {
                    return (
                      <MyCourse
                        key={item._id}
                        type="course"
                        id={item?.courseID.slug}
                        title={item?.courseID?.title}
                        image={
                          item?.courseID?.imageUrl || "/images/courseTest.png"
                        }
                        instructor={item?.courseID?.instructorID}
                        progress={item?.progress}
                        isDone={item?.progress === 100}
                      />
                    );
                  } else {
                    const eventItem = item as any;
                    const currentTimestamp = Math.floor(Date.now() / 1000);
                    const isExpired =
                      eventItem?.eventID?.finishTime < currentTimestamp ||
                      eventItem?.eventID?.status === "expired";
                    return (
                      <MyCourse
                        key={eventItem._id}
                        type="event"
                        id={eventItem?.eventID?.slug || eventItem?.eventID?._id}
                        title={eventItem?.eventID?.title}
                        image={
                          eventItem?.eventID?.imageURL ||
                          "/images/courseTest.png"
                        }
                        instructor={
                          eventItem?.eventID?.instructors?.[0]?.instructorID ||
                          {}
                        }
                        eventDate={
                          eventItem?.eventID?.startTime
                            ? convertTimestamp(eventItem.eventID.startTime)
                            : undefined
                        }
                        isExpired={isExpired}
                      />
                    );
                  }
                })}
                {(finishedEnrollmentsTotal || 0) > itemsPerPage && (
                  <section className="pb-4" dir="rtl">
                    <Pagination
                      totalItems={finishedEnrollmentsTotal || 0}
                      itemsPerPage={itemsPerPage}
                      currentPage={currentPageFinished}
                      onPageChange={handlePageChangeFinished}
                    />
                  </section>
                )}
              </>
            ) : (
              <div className="flex flex-col justify-center items-center lg:p-[125px] py-10">
                <NoItems />
                <p className="font-medium lg:text-2xl text-lg">
                  {emptyMessage}
                </p>
              </div>
            )
          ) : filteredInProgressCourses.length > 0 ? (
            <>
              {filteredInProgressCourses?.map((item) => {
                if (type === "course") {
                  return (
                    <MyCourse
                      key={item._id}
                      type="course"
                      id={item?.courseID?.slug}
                      title={item?.courseID?.title}
                      image={
                        item?.courseID?.imageUrl || "/images/courseTest.png"
                      }
                      instructor={item?.courseID?.instructorID}
                      progress={item?.progress}
                      isDone={false}
                    />
                  );
                } else {
                  const eventItem = item as any;
                  return (
                    <MyCourse
                      key={eventItem._id}
                      type="event"
                      id={eventItem?.eventID?.slug || eventItem?.eventID?._id}
                      title={eventItem?.eventID?.title}
                      image={
                        eventItem?.eventID?.imageURL || "/images/courseTest.png"
                      }
                      instructor={
                        eventItem?.eventID?.instructors?.[0]?.instructorID || {}
                      }
                      eventDate={
                        eventItem?.eventID?.startTime
                          ? convertTimestamp(eventItem.eventID.startTime)
                          : undefined
                      }
                      isExpired={false}
                    />
                  );
                }
              })}
              {(inProgressEnrollmentsTotal || 0) > itemsPerPage && (
                <section className="pb-4">
                  <Pagination
                    totalItems={inProgressEnrollmentsTotal || 0}
                    itemsPerPage={itemsPerPage}
                    currentPage={currentPageInProgress}
                    onPageChange={handlePageChangeInProgress}
                  />
                </section>
              )}
            </>
          ) : (
            <div className="flex flex-col justify-center items-center lg:p-[125px] py-10">
              <NoItems />
              <p className="font-medium lg:text-2xl text-lg">{emptyMessage}</p>
            </div>
          )}
        </section>
      </div>
    </>
  );
}
