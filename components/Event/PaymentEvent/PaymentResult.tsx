import FailureIcon from "@/components/icons/FailureIcon";
import SuccessIcon from "@/components/icons/SuccessIcon";
import Image from "next/image";
import Link from "next/link";
import { PaymentItem } from "./PaymentEvent";
import PaymentCartIcon from "@/components/icons/PaymentCartIcon";

const PaymentResult = ({
  isSuccess,
  item: {
    image = "",
    title = "",
    instructor = "",
    price = 0,
    id = "",
    giftCourses = [],
  },
}: {
  isSuccess: boolean;
  item: PaymentItem;
}) => (
  <div className="bg-white rounded-2xl lg:p-8 p-4 max-w-[1226px] mx-auto text-center h-[90svh] lg:h-auto">
    <div className="flex flex-col items-center lg:mb-[75px] mb-6">
      {isSuccess ? <SuccessIcon /> : <FailureIcon />}
      <div
        className={`mt-4 lg:text-2xl text-lg font-medium ${isSuccess ? "text-green-600" : "text-red-500"}`}
      >
        {isSuccess
          ? "ثبت‌نام شما موفقیت آمیز بود."
          : "ثبت‌نام شما موفقیت آمیز نبود!"}
      </div>
      {!isSuccess && (
        <div className="text-gray-500 lg:text-lg text-sm mt-2">
          پرداخت پول این خرید ناموفق به حساب شما عودت داده شده است.
          <br />
          طی ۲۴ ساعت به حساب شما باز خواهد گشت.
        </div>
      )}
    </div>
    <div className="mt-6">
      <Link
        href={`/events/${id}`}
        className="flex flex-col gap-6 lg:flex-row  items-center justify-between rounded-3xl border border-Neutral-6 p-6 mb-2 max-w-[1064px] mx-auto"
      >
        <div className="flex ml-auto items-center gap-8">
          <Image
            src={image}
            alt={title}
            width={88}
            height={88}
            className="rounded-2xl object-cover lg:w-[88px] lg:h-[88px] w-14 h-14"
          />
          <div className="text-right flex flex-col lg:gap-6 gap-2">
            <div className=" lg:text-2xl text-lg font-medium">{title}</div>
            <div className="lg:text-lg text-sm text-gray-500">{instructor}</div>
          </div>
        </div>
        <div className="text-sm text-gray-700 flex items-center  justify-between w-full lg:block lg:w-auto">
          <div className="lg:text-lg text-sm text-right lg:mb-4">
            مبلغ پرداختی :
          </div>
          <div className="lg:text-2xl text-base font-medium">
            {price?.toLocaleString()} تومان
          </div>
        </div>
      </Link>
      <div className="lg:max-w-[440px] w-full text-right lg:mx-[55px] mx-4 mt-8">
        {giftCourses?.length > 0 && (
          <div className="lg:text-lg text-sm">
            با خرید این رویداد دوره‌(های) زیر به پروفایل شما اضافه گردید:
          </div>
        )}
        <div className="flex flex-col gap-3 mt-3">
          {giftCourses?.map((course) => (
            <Link
              href={`/course/${course?._id}`}
              key={course?._id}
              className="lg:text-[16px] text-sm text-right bg-surface-AccentLight rounded-lg p-2 flex gap-2 items-center"
            >
              <PaymentCartIcon />
              {course?.title}
            </Link>
          ))}
        </div>
      </div>
    </div>
  </div>
);

export default PaymentResult;
