import FailureIcon from "@/components/icons/FailureIcon";
import SuccessIcon from "@/components/icons/SuccessIcon";
import { Item } from "@/types/Shopping";
import Image from "next/image";
import Link from "next/link";

const OrderResult = ({
  isSuccess,
  items,
}: {
  isSuccess: boolean;
  items: Item[];
}) => (
  <div className="bg-white rounded-2xl lg:p-8 p-4 max-w-[1226px] mx-auto text-center h-[90svh] lg:h-auto">
    <div className="flex flex-col items-center mb-[75px]">
      {isSuccess ? <SuccessIcon /> : <FailureIcon />}
      <div
        className={`mt-4 lg:text-2xl text-lg font-medium ${isSuccess ? "text-green-600" : "text-red-500"}`}
      >
        {isSuccess
          ? "ثبت‌نام شما موفقیت آمیز بود."
          : "ثبت‌نام شما موفقیت آمیز نبود!"}
      </div>
      {!isSuccess && (
        <div className="text-gray-500 text-lg mt-2">
          پرداخت پول این خرید ناموفق به حساب شما عودت داده شده است.
          <br />
          طی ۲۴ ساعت به حساب شما باز خواهد گشت.
        </div>
      )}
    </div>
    <div className="mt-6">
      {items?.map((item, idx) => (
        <Link
          href={`/course/${item?.slug}`}
          key={idx}
          className="flex flex-col gap-6 lg:flex-row  items-center justify-between rounded-3xl border border-Neutral-6 p-6 mb-2 max-w-[1064px] mx-auto"
        >
          <div className="flex ml-auto items-center gap-8">
            <Image
              src={item?.imageUrl}
              alt={item?.title}
              width={88}
              height={88}
              className="rounded-lg object-cover lg:w-[88px] lg:h-[88px] w-14 h-14"
            />
            <div className="text-right flex flex-col lg:gap-6 gap-2">
              <div className=" lg:text-2xl text-lg font-medium">
                {item?.title}
              </div>
              <div className="lg:text-lg text-sm text-gray-500">
                {item?.instructor}
              </div>
            </div>
          </div>
          <div className="text-sm text-gray-700 flex items-center  justify-between w-full lg:block lg:w-auto">
            <div className="lg:text-lg text-sm text-right lg:mb-4">
              مبلغ پرداختی :
            </div>
            <div className="lg:text-2xl text-base font-medium">
              {item?.finalPrice?.toLocaleString()} تومان
            </div>
          </div>
        </Link>
      ))}
    </div>
  </div>
);

export default OrderResult;
