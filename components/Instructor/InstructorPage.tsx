"use client";
import IntroductionVideo from "@/components/Course/SingleCourse/IntroductionVideo";
import { useToast } from "@/components/hooks/useToast";
import BookmarkW from "@/components/icons/BookmarkW";
import IntroductionIcon from "@/components/icons/IntroductionIcon";
import CourseCarousel from "@/components/reusableComponents/ReusableSlider";
import StarW from "@/components/icons/StarW";
import BreadcrumbCustom from "@/components/reusableComponents/BreadcrumbCustom";
import LoadingComponents from "@/components/Utils/Loading";
import ApiClient from "@/service/ApiService";
import { InstructorClass, InstructorData } from "@/types/Instructor";
import Image from "next/image";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import Comments from "@/components/Course/Comments";
import ShareButton from "@/components/reusableComponents/ShareButton";
import LogInModal from "../Auth/LogInModal";
import LoginForm from "../Auth/LogInForm";
import EventCrousel from "@/components/Event/EventCarousel";
import SliderBlog from "@/components/Event/SliderBlog";
import { BlogType } from "@/types/Blog";

const apiClient = new ApiClient();

const AUTHOR_POSTS_BASE =
  "https://hanil.life/blog/wp-json/custom/v1/author-posts";

const InsructorPage = ({}) => {
  const params = useParams();
  const instructorId = params.slug;
  const [instructor, setInstructor] = useState<InstructorClass>();
  const { success: successToast, error: errorToast } = useToast();
  const [isBookmarked, setIsBookmarked] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [authorPosts, setAuthorPosts] = useState<BlogType[]>([]);

  useEffect(() => {
    const fetch = async () => {
      try {
        const result = await apiClient.get<InstructorData>(
          `/instructors/${instructorId}`,
        );
        setInstructor(result?.data?.data?.instructor);
        setIsBookmarked(result?.data?.data?.instructor?.isBookmarked ?? false);
      } catch {
        // errorToast(error instanceof Error ? error.message : String(error));
      }
    };
    if (!instructor) {
      fetch();
    }
  }, [errorToast, instructor, instructorId]);

  useEffect(() => {
    const fetchAuthorPosts = async () => {
      if (!instructor?.username) return;
      try {
        const res = await fetch(
          `${AUTHOR_POSTS_BASE}/${encodeURIComponent(instructor.username)}`,
        );
        if (!res.ok) return;
        const data = await res.json();
        setAuthorPosts(Array.isArray(data) ? data : []);
      } catch {
        // ignore fetch errors
      }
    };
    fetchAuthorPosts();
  }, [instructor?.username]);

  const handleBookmarkToggle = async () => {
    setIsLoading(true);
    try {
      await apiClient.post(
        "/bookmarks",
        { instructorID: instructor?._id },
        {},
        false,
      );

      setIsBookmarked(!isBookmarked);
      successToast(
        isBookmarked
          ? "مربی از نشان‌شده‌ها حذف شد"
          : "مربی به نشان‌شده‌ها اضافه شد",
        {
          duration: 3000,
        },
      );
    } catch (error) {
      errorToast(error instanceof Error ? error.message : String(error));
    } finally {
      setIsLoading(false);
    }
  };

  const routes = [
    {
      title: "خانه",
      link: "/",
    },
    {
      title: "مربیان",
      link: "/instructors",
    },
    {
      title: instructor?.username ?? "",
      link: "#",
    },
  ];

  const filterByStatus = instructor?.courses?.filter(
    (course) => course.status === "approve",
  );

  if (!instructor) return <LoadingComponents />;
  return (
    <>
      <LogInModal
        open={isLoginModalOpen}
        onOpenChange={setIsLoginModalOpen}
        height="xl"
      >
        <LoginForm
          onSuccess={() => {
            setIsLoginModalOpen(false);
            window.location.reload();
          }}
          onClose={() => setIsLoginModalOpen(false)}
        />
      </LogInModal>
      <div dir="rtl" className="mx-auto bg-white">
        {/* details */}
        <section className="bg-Primary-7 text-white px-4 py-6  rounded-b-4xl lg:rounded-b-[48px] ">
          <div className="lg:px-18 max-w-[1440px] mx-auto">
            <div className="mb-6">
              <BreadcrumbCustom
                routes={routes}
                className="text-white text-xs"
              />
            </div>
            <div className="flex flex-col gap-6">
              <div className="flex flex-col gap-6 lg:flex-row lg:justify-between lg:pb-6 lg:border-b border-surface-Accent">
                <div className="flex gap-4">
                  <div className="w-24 h-24">
                    <Image
                      src={instructor?.imageUrl ?? ""}
                      alt={instructor?.username ?? ""}
                      width={96}
                      height={96}
                      className="rounded-full object-cover w-full h-full"
                    />
                  </div>
                  <div className="flex flex-col gap-4">
                    <div className="text-base font-medium">
                      {instructor?.displayName ?? ""}
                    </div>
                    <div className="text-sm">{instructor?.expertise}</div>
                    <div className="text-xs flex gap-1 items-center">
                      <StarW />
                      <p>{instructor?.avgRate}</p>
                    </div>
                  </div>
                </div>
                <div className="flex gap-[10px] items-center">
                  <div className="p-2 rounded-lg bg-surface-Accent flex gap-4">
                    <div className="flex gap-2 items-center">
                      <p className="font-semibold text-lg">
                        {instructor?.statistics?.coursesCreated}
                      </p>
                      <p className="text-xs">دوره</p>
                    </div>
                    <div className="rounded-full w-[2px] h-2 bg-Primary-8 opacity-50 my-auto"></div>
                    <div className="flex gap-2 items-center">
                      <p className="font-semibold text-lg">
                        {instructor?.numberOfEvents ?? 0}
                      </p>
                      <p className="text-xs">رویداد</p>
                    </div>
                    <div className="rounded-full w-[2px] h-2 bg-Primary-8 opacity-50 my-auto"></div>
                    <div className="flex gap-2 items-center">
                      <p className="font-semibold text-lg">
                        {instructor?.statistics?.totalLearners
                          ? instructor?.statistics?.totalLearners > 1000
                            ? instructor?.statistics?.totalLearners > 1000000 &&
                              `${instructor?.statistics?.totalLearners / 1000000} K`
                            : instructor?.statistics?.totalLearners
                          : 0}
                      </p>
                      <p className="text-xs">فراگیر</p>
                    </div>
                  </div>
                  <button
                    onClick={handleBookmarkToggle}
                    disabled={isLoading}
                    className="p-2 bg-surface-Accent rounded-lg cursor-pointer"
                  >
                    <BookmarkW fill={isBookmarked ? "#fff" : "none"} />
                  </button>
                  <div className="p-2 bg-surface-Accent rounded-lg cursor-pointer flex">
                    <ShareButton />
                  </div>
                </div>
              </div>
              <div className="flex flex-col gap-4 lg:gap-0 lg:flex-row lg:justify-between">
                <div className="flex flex-col gap-4 lg:max-w-1/2">
                  <div className="flex flex-col gap-4 text-sm">
                    <p className="font-semibold">درباره مربی</p>
                    <p>{instructor?.bio}</p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {instructor?.tagsID?.map((tag, index) => (
                      <div
                        key={index}
                        className="rounded-lg px-2 py-1 bg-white text-xs text-black"
                      >
                        {tag?.title}
                      </div>
                    ))}
                  </div>
                </div>
                <div className="w-[343px] h-[193px] flex items-center overflow-hidden">
                  <IntroductionVideo
                    url={instructor?.video ?? ""}
                    poster={instructor?.imageUrl ?? ""}
                  />
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="max-w-[1440px] mx-auto px-4 mt-[2px] lg:px-18">
          {instructor?.courses?.length > 0 && (
            <div className="">
              <CourseCarousel
                courses={filterByStatus ?? []}
                title="دوره‌های مربی"
                titleIcon={<IntroductionIcon />}
              />
            </div>
          )}
        </section>
        {instructor?._id && instructor?.numberOfEvents > 0 && (
          <section className="max-w-[1440px] mx-auto  mt-[2px] ">
            <div className="bg-white">
              <EventCrousel
                titleIcon={<IntroductionIcon />}
                instructorID={instructor?._id}
                title="رویدادهای مربی"
                titleDivider={false}
                titleClassName="text-lg font-medium"
                link="/events"
              />
            </div>
          </section>
        )}
        <section className="max-w-[1440px] mx-auto px-4 mt-[2px] lg:px-18">
          {/* <div>
          <div className="flex gap-2">
            {isIcon && <Vuesax />}
            <h6>دیدگاه و پرسش</h6>
          </div>
          <div className="pt-6">
            <div className="flex items-center gap-2 text-neutral-900">
              <Star />
              <div className=" text-xs font-medium leading-3">
                {avgRate} (میانگین دیدگاه‌های فراگیران)
              </div>
              <div className="text-sm font-normal">|</div>
              <div className="text-xs font-medium leading-3">
                {commentsCount} نظر
              </div>
            </div>
          </div>
        </div> */}
          <Comments
            instructorID={instructor?._id}
            userRateProp={instructor?.userRate}
            setIsLoginModalOpen={setIsLoginModalOpen}
          />
        </section>
        {authorPosts.length > 0 && (
          <section className="max-w-[1440px] mx-auto px-4 mt-6 lg:px-18">
            <div className="rounded-2xl bg-white py-6">
              <SliderBlog
                items={authorPosts}
                title="مقاله‌های مربی"
                titleIcon={<IntroductionIcon />}
              />
            </div>
          </section>
        )}
        {/* <section className="max-w-[1440px] mx-auto mt-[2px] lg:px-18 px-4">
          {instructor?.courses?.length > 0 && (
            <div className="">
              <CourseCarousel
                courses={filterByStatus ?? []}
                title="دوره‌های مربی"
                titleIcon={<IntroductionIcon />}
              />
            </div>
          )}
        </section> */}
        {/* <section className="max-w-[1440px] mx-auto mt-[2px] lg:px-18">
        <div>
          <Vuesax />
          <p>آکادمی‌های مربی</p>
        </div>
      </section> */}
      </div>
    </>
  );
};

export default InsructorPage;
