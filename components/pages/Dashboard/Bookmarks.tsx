import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import SaveCard from "@/components/pages/SaveList/SaveCard";
import ApiClient from "@/service/ApiService";
import { NextPage } from "next";
import { useCallback, useEffect, useState } from "react";
import LoadingComponents from "@/components/Utils/Loading";
import Pagination from "@/components/reusableComponents/Pagination";
import InstructorCard from "../SaveList/InstructorCard";
import { BookmarkInstructorData, Data } from "@/types/MyBookmark";
import { useRouter } from "next/navigation";
import { useToast } from "@/components/hooks/useToast";
import ArrowRight from "@/components/icons/ArrowRight";

const Bookmarks: NextPage = ({}) => {
  const ApiService = new ApiClient();
  const { error: errorToast, success: successToast } = useToast();
  const [bookmarks, setBookmarks] = useState<any>();
  const [instructorBookmark, setInstructorBookmark] = useState<Data>();
  const [eventBookmark, setEventBookmark] = useState<any>();
  const [currentPage, setCurrentPage] = useState(1);
  const [currentInstructorPage, setCurrentInstructorPage] = useState(1);
  const [currentEventPage, setCurrentEventPage] = useState(1);
  const [totalItems, setTotalItems] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [totalInstructorItems, setTotalInstructorItems] = useState(0);
  const [totalInstructorPages, setTotalInstructorPages] = useState(0);
  const [totalEventItems, setTotalEventItems] = useState(0);
  const [totalEventPages, setTotalEventPages] = useState(0);
  const [updateBookmark, setUpdateBookmark] = useState(false);
  const itemsPerPage = 6;
  const router = useRouter();
  useEffect(() => {
    const fetchBookmarks = async () => {
      const response = await ApiService.get<any>(
        `bookmarks?open[userID]&courseID[exists]=true&open[courseID]&open[courseID.instructorID]&page=${currentPage}&limit=${itemsPerPage}&sort=-createdAt`,
      );
      const data = response?.data.data;
      setBookmarks(data);
      setTotalItems(response?.data.total);
      setTotalPages(response?.data.totalPages);
    };
    fetchBookmarks();
  }, [currentPage, updateBookmark]);
  useEffect(() => {
    const fetchBookmarks = async () => {
      const response = await ApiService.get<BookmarkInstructorData>(
        `bookmarks?instructorID[exists]=true&open[instructorID]&page=${currentInstructorPage}&limit=${itemsPerPage}&sort=-createdAt`,
      );
      const data = response?.data.data;
      setInstructorBookmark(data);
      setTotalInstructorItems(response?.data.total ?? 0);
      setTotalInstructorPages(response?.data.totalPages ?? 0);
    };
    fetchBookmarks();
  }, [currentInstructorPage, updateBookmark]);
  useEffect(() => {
    const fetchBookmarks = async () => {
      const response = await ApiService.get<any>(
        `bookmarks?open[userID]&eventID[exists]=true&open[eventID]&open[eventID.instructors.instructorID]&page=${currentEventPage}&limit=${itemsPerPage}&sort=-createdAt`,
      );
      const data = response?.data.data;
      setEventBookmark(data);
      setTotalEventItems(response?.data.total ?? 0);
      setTotalEventPages(response?.data.totalPages ?? 0);
    };
    fetchBookmarks();
  }, [currentEventPage, updateBookmark]);
  const handlePageChange = useCallback((page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);
  const handelInstructorPageChange = useCallback((page: number) => {
    setCurrentInstructorPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);
  const handelEventPageChange = useCallback((page: number) => {
    setCurrentEventPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);
  const handleInstructorBookmarkToggle = async (bookmarkId: string) => {
    try {
      const response: any = await ApiService.post(
        `bookmarks`,
        {
          instructorID: bookmarkId,
        },
        {},
        false,
      );
      if (!!response?.data?.data) {
        successToast("با موفقیت حذف شد");
        setUpdateBookmark(!updateBookmark);
      }
    } catch (error) {
      return error;
    }
  };
  const handleCourseBookmarkToggle = async (bookmarkId: string) => {
    try {
      const response: any = await ApiService.post(
        `bookmarks`,
        {
          courseID: bookmarkId,
        },
        {},
        false,
      );
      if (!!response?.data?.data) {
        successToast("با موفقیت حذف شد");
        setUpdateBookmark(!updateBookmark);
      }
    } catch (error) {
      errorToast(error as string);
    }
  };
  const handleEventBookmarkToggle = async (bookmarkId: string) => {
    try {
      const response: any = await ApiService.post(
        `bookmarks`,
        {
          eventID: bookmarkId,
        },
        {},
        false,
      );
      if (!!response?.data?.data) {
        successToast("با موفقیت حذف شد");
        setUpdateBookmark(!updateBookmark);
      }
    } catch (error) {
      errorToast(error as string);
    }
  };
  if (!bookmarks) return <LoadingComponents />;
  return (
    <>
      <section className="lg:bg-white lg:rounded-2xl">
        <div className="flex justify-start items-center gap-2 p-4 lg:hidden">
          <button onClick={() => router.push("/dashboard/student")}>
            <ArrowRight />
          </button>
          <p className="text-sm font-medium">نشان شده‌ها</p>
        </div>
        <div className="bg-white rounded-t-4xl lg:rounded-4xl pt-6 px-4 lg:p-8 min-h-[86dvh]">
          <Tabs defaultValue="course" className="bg-white">
            <TabsList className="flex w-full h-12 p-0 mr-4 bg-Neutral-4 lg:max-w-[245px] ml-auto">
              <TabsTrigger
                value="instructor"
                className="text-xs px-8 py-4 text-Neutral-7 data-[state=active]:bg-Primary-6 data-[state=active]:text-white"
              >
                مربی
              </TabsTrigger>
              <TabsTrigger
                value="event"
                className="text-xs px-8 py-4 text-Neutral-7 data-[state=active]:bg-Primary-6 data-[state=active]:text-white"
              >
                رویداد
              </TabsTrigger>
              <TabsTrigger
                value="course"
                className="text-xs px-8 py-4 text-Neutral-7 data-[state=active]:bg-Primary-6 data-[state=active]:text-white"
              >
                دوره
              </TabsTrigger>
            </TabsList>
            <TabsContent value="course" className="lg:w-[512px] lg:ml-auto">
              {bookmarks &&
                bookmarks?.bookmarks?.map((bookmark: any, index: any) => (
                  <SaveCard
                    link={bookmark.courseID?.slug ?? ""}
                    key={index}
                    image={bookmark.courseID?.imageUrl}
                    title={bookmark.courseID?.title}
                    author={bookmark?.courseID?.instructorID?.displayName}
                    authorImage={bookmark.courseID?.instructorID?.imageUrl}
                    isBookmark={handleCourseBookmarkToggle}
                    bookmarkId={bookmark.courseID?._id ?? ""}
                  />
                ))}
              <div
                className="ml-auto flex justify-start mt-10 pb-8 max-w-[512px]"
                dir="rtl"
              >
                {totalItems >= 6 && (
                  <Pagination
                    currentPage={currentPage}
                    onPageChange={handlePageChange}
                    totalItems={totalItems}
                    totalPages={totalPages}
                  />
                )}
              </div>
            </TabsContent>
            <TabsContent value="event" className="lg:w-[512px] lg:ml-auto">
              {eventBookmark &&
                eventBookmark?.bookmarks?.map((bookmark: any, index: any) => (
                  <SaveCard
                    link={`events/${bookmark.eventID?.slug ?? ""}`}
                    key={index}
                    image={bookmark.eventID?.imageURL}
                    title={bookmark.eventID?.title}
                    author={
                      bookmark?.eventID?.instructors?.[0]?.instructorID
                        ?.displayName || ""
                    }
                    authorImage={
                      bookmark.eventID?.instructors?.[0]?.instructorID
                        ?.imageUrl || ""
                    }
                    isBookmark={handleEventBookmarkToggle}
                    bookmarkId={bookmark.eventID?._id ?? ""}
                    type="event"
                  />
                ))}
              <div
                className="ml-auto flex justify-start mt-10 pb-8 max-w-[512px]"
                dir="rtl"
              >
                {totalEventItems >= 6 && (
                  <Pagination
                    currentPage={currentEventPage}
                    onPageChange={handelEventPageChange}
                    totalItems={totalEventItems}
                    totalPages={totalEventPages}
                  />
                )}
              </div>
            </TabsContent>
            <TabsContent value="instructor" className="lg:w-[512px] lg:ml-auto">
              {instructorBookmark &&
                instructorBookmark?.bookmarks?.map((bookmark, index) => (
                  <InstructorCard
                    link={`/instructors/${bookmark.instructorID?.username}`}
                    key={index}
                    image={bookmark.instructorID?.imageUrl}
                    username={bookmark.instructorID?.username}
                    displayName={bookmark.instructorID?.displayName}
                    expertise={bookmark?.instructorID?.expertise}
                    isBookmark={handleInstructorBookmarkToggle}
                    bookmarkId={bookmark.instructorID?._id}
                  />
                ))}
              <div
                className="ml-auto flex justify-start mt-10 pb-8 max-w-[512px]"
                dir="rtl"
              >
                {totalInstructorItems >= 6 && (
                  <Pagination
                    currentPage={currentInstructorPage}
                    onPageChange={handelInstructorPageChange}
                    totalItems={totalInstructorItems}
                    totalPages={totalInstructorPages}
                  />
                )}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>
    </>
  );
};

export default Bookmarks;
