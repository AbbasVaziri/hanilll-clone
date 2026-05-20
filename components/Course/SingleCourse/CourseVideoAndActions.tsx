import IntroductionVideo from "@/components/Course/SingleCourse/IntroductionVideo";
import ButtonForm from "@/components/reusableComponents/Button";
import BookmarkFillIcon from "@/components/icons/BookmarkFillIcon";
import BookmarkIcon from "@/components/icons/BookmarkIcon";
import VideoPlayIcon from "@/components/icons/VideoPlayIcon";
import CourseDocIcon from "@/components/icons/CourseDocIcon";
import CourseTimeIcon from "@/components/icons/CourseTimeIcon";
import { DataCourse } from "@/types/course";
import formatDuration from "@/components/helper/formatDuration";

interface Props {
  course: DataCourse;
  isEnrolled: boolean;
  isFreeCourse: boolean;
  isBookmarked: boolean;
  isLoading: boolean;
  onAddToCart: () => void;
  onBookmarkToggle: () => void;
  desktop?: boolean;
}

const CourseVideoAndActions = ({
  course,
  isEnrolled,
  isFreeCourse,
  isBookmarked,
  isLoading,
  onAddToCart,
  onBookmarkToggle,
  desktop,
}: Props) => {
  const renderPrice = () => (
    <>
      {course?.isFree ? (
        <div className="text-Primary-6 text-base m-2">رایگان</div>
      ) : (
        <div
          className={`mb-4 flex flex-col gap-2 ${desktop ? "items-start" : ""}`}
        >
          {!!course?.hasDiscount && (
            <div className="flex gap-2">
              {course?.discountType === "percent" && (
                <p className="p-1 rounded-lg text-white text-xs font-normal leading-[110%] bg-Primary-6 flex items-center">
                  {course?.discountValue ?? 0} %
                </p>
              )}
              <p className="text-Neutral-6 line-through">
                {course?.price
                  ?.toString()
                  .replace(/\B(?=(\d{3})+(?!\d))/g, ",")}
              </p>
            </div>
          )}
          {course?.discountedPrice === 0 ? (
            <div className="text-Primary-6 text-base">رایگان</div>
          ) : (
            <>
              <p className="text-Primary-6 flex gap-1">
                <span>
                  {course?.discountedPrice
                    ?.toFixed(0)
                    .toString()
                    .replace(/\B(?=(\d{3})+(?!\d))/g, ",")}
                </span>{" "}
                تومان
              </p>
            </>
          )}
        </div>
      )}
    </>
  );

  if (desktop) {
    return (
      <div className="p-4 rounded-4xl bg-white w-1/3 xl:w-[516px] flex flex-col sticky top-25">
        <IntroductionVideo url={course?.video} poster={course?.imageUrl} />
        {/* Course includes section for desktop */}
        <div className="mt-4 mb-8 flex flex-col gap-3">
          <div className="text-Generic-Black text-center gap-2 flex text-sm font-normal leading-[110%] items-center flex-row">
            <VideoPlayIcon />
            <p>{formatDuration(course?.totalDuration) + " آموزش ویدئویی"}</p>
          </div>
          <div className="text-Generic-Black text-center gap-2 flex text-sm font-normal leading-[110%] items-center flex-row">
            <CourseDocIcon />
            <p>همراه با {course?.totalAttachments ?? 0} فایل متنی</p>
          </div>
          <div className="text-Generic-Black text-center gap-2 flex text-sm font-normal leading-[110%] items-center flex-row">
            <CourseTimeIcon />
            <p>دسترسی دائمی به دوره</p>
          </div>
        </div>
        <div className="flex gap-2 justify-between items-center">
          <button
            onClick={onBookmarkToggle}
            disabled={isLoading}
            className="rounded-lg border p-3 cursor-pointer border-Primary-6"
            aria-label={
              isBookmarked ? "حذف از نشان‌شده‌ها" : "افزودن به نشان‌شده‌ها"
            }
          >
            {isBookmarked ? <BookmarkFillIcon /> : <BookmarkIcon />}
          </button>
          <ButtonForm
            onClick={onAddToCart}
            type="primary"
            text={
              isEnrolled || course?.hasFullAccess
                ? "شروع یادگیری"
                : isFreeCourse
                  ? "ثبت نام در دوره"
                  : "افزودن به سبد خرید"
            }
            className="w-10/12 lg:w-8/12 h-12"
          />
          {renderPrice()}
        </div>
      </div>
    );
  }

  return (
    <div className="p-4 rounded-t-4xl bg-white">
      <IntroductionVideo url={course?.video} poster={course?.imageUrl} />
      <div className="mt-4 text-right mb-8">
        <h1 className="text-2xl font-medium">{course?.title}</h1>
        <p className="text-sm font-normal leading-[160%] text-right overflow-hidden">
          {course?.description}
        </p>
      </div>
      <div className="flex justify-end">{renderPrice()}</div>
      <div className="flex gap-2 justify-between">
        <button
          onClick={onBookmarkToggle}
          disabled={isLoading}
          className="rounded-lg border p-3 cursor-pointer border-Primary-6"
          aria-label={
            isBookmarked ? "حذف از نشان‌شده‌ها" : "افزودن به نشان‌شده‌ها"
          }
        >
          {isBookmarked ? <BookmarkFillIcon /> : <BookmarkIcon />}
        </button>
        <ButtonForm
          onClick={onAddToCart}
          type="primary"
          text={
            isEnrolled || course?.hasFullAccess
              ? "شروع یادگیری"
              : isFreeCourse
                ? "ثبت نام در دوره"
                : "افزودن به سبد خرید"
          }
          className="w-10/12"
        />
      </div>
    </div>
  );
};

export default CourseVideoAndActions;
