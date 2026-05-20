"use client";
import { useEffect, useMemo, useState } from "react";
import { useParams, useRouter, usePathname } from "next/navigation";
import { useDispatch } from "react-redux";
import dynamic from "next/dynamic";
import ApiClient from "@/service/ApiService";
import { useToast } from "@/components/hooks/useToast";
import { getAuthToken } from "@/utils/cookies";
import { setCartCount } from "@/store/cartCount";
import { AppDispatch } from "@/store/store";
import { Course } from "@/types/course";
import LoadingComponents from "@/components/Utils/Loading";
import BreadcrumbCustom from "@/components/reusableComponents/BreadcrumbCustom";
import IntroductionIcon from "@/components/icons/IntroductionIcon";
import Season from "@/components/Course/Season";
import CourseHeader from "./CourseHeader";
import CourseVideoAndActions from "./CourseVideoAndActions";
import CourseDetails from "./CourseDetails";
import CourseCurriculum from "./CourseCurriculum";
import CourseInstructor from "./CourseInstructor";
import ShareCourse from "./ShareCourse";
import CourseFAQ from "./CourseFAQ";

const Comments = dynamic(() => import("@/components/Course/Comments"));
const CourseCarousel = dynamic(
  () => import("@/components/reusableComponents/ReusableSlider"),
);
const LogInModal = dynamic(() => import("../../Auth/LogInModal"));
const CartDrawer = dynamic(
  () => import("@/components/Course/SingleCourse/CartDrawer"),
);
const LoginForm = dynamic(() => import("../../Auth/LogInForm"));

const apiClient = new ApiClient();

const Page = () => {
  const params = useParams();
  const router = useRouter();
  const pathname = usePathname();
  const { success: successToast, error: errorToast } = useToast();
  const [course, setCourse] = useState<Course | null>(null);
  const [recentCourse, setRecentCourse] = useState<Course[]>([]);
  const [isBookmarked, setIsBookmarked] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isCartDrawerOpen, setIsCartDrawerOpen] = useState<boolean>(false);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [isEnrolled, setIsEnrolled] = useState<boolean>(false);
  const [isFreeCourse, setIsFreeCourse] = useState<boolean>(false);
  const dispatch = useDispatch<AppDispatch>();

  const [seasons, setSeasons] = useState([
    { title: "معرفی دوره", link: "introduction" },
    { title: "سرفصل‌ها", link: "parts" },
    { title: "پیش‌نیاز‌ها", link: "prerequisites" },
    { title: "مدرس", link: "teacher" },
    { title: "دیدگاه‌ها", link: "views" },
    { title: "سوالات متداول", link: "questions" },
  ]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const result = await apiClient.get<Course>(`courses/${params.id}`);
        setCourse(result?.data || null);
        setIsBookmarked(result?.data?.data?.course?.isBookmarked || false);
        setIsEnrolled(result?.data?.data.course?.isEnrolled ?? false);
        setIsFreeCourse(
          result?.data?.data.course?.isFree
            ? true
            : result?.data?.data.course?.discountedPrice === 0
              ? true
              : false,
        );
      } catch (error) {
        console.error("Error fetching course:", error);
      }
    };
    fetchData();
  }, [params.id]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const result = await apiClient.get<Course>(
          `courses?categoryID=${course?.data?.course?.categoryID?._id}&status=approve&open[categoryID]&open[instructorID]`,
        );
        const filterRecentCourse = result?.data?.data?.courses.filter(
          (item) => item?._id !== course?.data?.course?._id,
        );
        setRecentCourse(filterRecentCourse || []);
      } catch (error) {
        console.error("Error fetching related courses:", error);
      }
    };
    if (course?.data?.course?.categoryID?._id) {
      fetchData();
    }
  }, [course]);

  const navigateToLogin = () => {
    if (window.innerWidth < 1024) {
      router.push("/login?redirect=" + encodeURIComponent(pathname));
    } else {
      setIsLoginModalOpen(true);
    }
  };

  const handleBookmarkToggle = async () => {
    setIsLoading(true);
    try {
      await apiClient.post(
        "bookmarks",
        {
          courseID: course?.data?.course?._id,
        },
        {},
        false,
      );
      successToast(
        isBookmarked
          ? "دوره از نشان‌شده‌ها حذف شد"
          : "دوره به نشان‌شده‌ها اضافه شد",
        {
          duration: 3000,
        },
      );
      setIsBookmarked(!isBookmarked);
    } catch {
      if (!getAuthToken()) {
        navigateToLogin();
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleAddToCart = async () => {
    if (isEnrolled || course?.data?.course?.hasFullAccess) {
      if (!!course?.data?.seasons[0]?.episodes[0]) {
        router.push(
          `/course/${course?.data?.course?.slug}/${course?.data?.seasons[0]?.episodes[0]?._id}`,
        );
      } else {
        errorToast("این دوره سرفصلی ندارد");
      }
    } else {
      if (
        !isEnrolled &&
        (course?.data.course.isFree ||
          course?.data.course?.discountedPrice === 0) &&
        course?.data.course._id
      ) {
        try {
          await apiClient.post("/enrollments/free", {
            courseID: course?.data.course._id,
          });
          setIsCartDrawerOpen(true);
        } catch (error) {
          if (!getAuthToken()) {
            navigateToLogin();
          }
          return error;
        }
      } else {
        try {
          const result = await apiClient.post<
            any,
            {
              productType: string;
              productID: string | any;
            }
          >("shopping/cart", {
            productType: "course",
            productID: course?.data?.course?._id,
          });
          dispatch(setCartCount(result?.data?.data?.cart?.items?.length));
          if (!!result?.data) {
            setIsCartDrawerOpen(true);
          }
        } catch (error) {
          if (!getAuthToken()) {
            navigateToLogin();
          }
          return error;
          // errorToast(error instanceof Error ? error.message : String(error));
        }
      }
    }
  };

  const handleGoToCartOrCourse = () => {
    isFreeCourse
      ? !!course?.data?.seasons[0]?.episodes[0]
        ? router.push(
            `/course/${course?.data?.course?.slug}/${course?.data?.seasons[0]?.episodes[0]?._id}`,
          )
        : errorToast("این دوره سرفصلی ندارد")
      : router.push("/order");
  };

  const hasNoFAQ = useMemo(
    () => (course?.data?.course?.frequentlyAskedQuestions?.length ?? 0) === 0,
    [course],
  );
  const hasNoPrerequisites = useMemo(
    () =>
      !course?.data?.course?.prerequisiteText &&
      (course?.data?.course?.prerequisiteCourses?.length ?? 0) === 0,
    [course],
  );

  useEffect(() => {
    if (!course?.data?.course) return;
    const linksToRemove = new Set();
    if (hasNoFAQ) linksToRemove.add("questions");
    if (hasNoPrerequisites) linksToRemove.add("prerequisites");
    setSeasons((prevSeasons) =>
      prevSeasons.filter((season) => !linksToRemove.has(season.link)),
    );
  }, [hasNoFAQ, hasNoPrerequisites, course?.data?.course]);

  if (!course) return <LoadingComponents />;

  const courseData = course.data.course;
  const seasonsData = course.data.seasons;

  const routes = [
    { title: "خانه", link: "/" },
    { title: "دوره‌ها", link: "/course" },
    { title: courseData?.title ?? "", link: "#" },
  ];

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
      <div className="bg-background">
        <div className="mx-6 lg:mx-[72px] py-3 text-right max-w-[1368px] 2xl:mx-auto 2xl:px-9">
          <BreadcrumbCustom routes={routes} />
        </div>
        {/* Mobile View */}
        <div className="lg:hidden block">
          <CourseVideoAndActions
            course={courseData}
            isEnrolled={isEnrolled}
            isFreeCourse={isFreeCourse}
            isBookmarked={isBookmarked}
            isLoading={isLoading}
            onAddToCart={handleAddToCart}
            onBookmarkToggle={handleBookmarkToggle}
          />
          <CourseDetails course={courseData} />
          <div className="bg-white m-4 py-4 px-2 rounded-xl">
            <Season seasons={seasons} default="introduction" />
          </div>
          <CourseCurriculum
            hasNoPrerequisites={hasNoPrerequisites}
            course={courseData}
            seasons={seasonsData}
          />
          <CourseInstructor course={courseData} />
          <div id="views">
            <Comments
              courseID={courseData._id}
              userRateProp={courseData.userRate}
            />
          </div>
          <ShareCourse
            courseTitle={courseData.title}
            courseDescription={courseData.description}
          />
          {!hasNoFAQ && (
            <CourseFAQ questions={courseData.frequentlyAskedQuestions} />
          )}
          {recentCourse?.length > 0 && (
            <div className="bg-white rounded-t-4xl py-4 px-4">
              <CourseCarousel
                courses={recentCourse}
                title="دوره‌های مرتبط"
                titleIcon={<IntroductionIcon />}
              />
            </div>
          )}
        </div>
        {/* Desktop View */}
        <div className="hidden lg:flex flex-col justify-center items-center">
          <div className="flex flex-row items-start gap-x-6 mb-6 mx-[72px] w-full max-w-[1368px]">
            <div className="text-right w-2/3 xl:w-[792px]">
              <CourseHeader course={courseData} />
              <div className="bg-white my-4 py-4 px-9 rounded-xl flex justify-between sticky top-[100px] shadow-[0px_0px_20px_rgba(0,0,0,0.1)] z-10">
                <Season seasons={seasons} default="introductionD" />
              </div>
              <CourseCurriculum
                course={courseData}
                seasons={seasonsData}
                hasNoPrerequisites={hasNoPrerequisites}
                desktop
              />
              <CourseInstructor course={courseData} desktop />
              <div id="viewsD">
                <Comments
                  courseID={courseData._id}
                  userRateProp={courseData.userRate}
                  setIsLoginModalOpen={setIsLoginModalOpen}
                />
              </div>
              <ShareCourse
                courseTitle={courseData.title}
                courseDescription={courseData.description}
                desktop
              />
              {!hasNoFAQ && (
                <CourseFAQ
                  questions={courseData.frequentlyAskedQuestions}
                  desktop
                />
              )}
            </div>
            <CourseVideoAndActions
              course={courseData}
              isEnrolled={isEnrolled}
              isFreeCourse={isFreeCourse}
              isBookmarked={isBookmarked}
              isLoading={isLoading}
              onAddToCart={handleAddToCart}
              onBookmarkToggle={handleBookmarkToggle}
              desktop
            />
          </div>
          {recentCourse?.length > 0 && (
            <div className="w-full bg-white rounded-t-4xl px-[72px]">
              <CourseCarousel
                courses={recentCourse}
                title="دوره‌های مرتبط"
                titleIcon={<IntroductionIcon />}
              />
            </div>
          )}
        </div>
      </div>
      <CartDrawer
        isOpen={isCartDrawerOpen}
        onClose={() => {
          setIsCartDrawerOpen(false);
          window.location.reload();
        }}
        onGoToCart={handleGoToCartOrCourse}
        course={courseData}
        isCourseFree={isFreeCourse}
      />
    </>
  );
};

export default Page;
