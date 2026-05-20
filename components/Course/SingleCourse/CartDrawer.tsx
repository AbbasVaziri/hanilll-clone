"use client";
import { NextPage } from "next";
import Close from "../../icons/Close";
import ButtonForm from "../../reusableComponents/Button";
import CourseShopCard from "./../CourseShopCard";
import { DataCourse } from "@/types/course";
import Success from "../../icons/Success";

interface Props {
  isOpen: boolean;
  onClose: () => void;
  onGoToCart: () => void;
  course: DataCourse;
  isCourseFree?: boolean;
}

const CartDrawer: NextPage<Props> = ({
  isOpen,
  onClose,
  onGoToCart,
  course,
  isCourseFree,
}) => {
  // اگر کشو باز نیست، چیزی رندر نکن
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* پس‌زمینه تیره */}
      <div
        className="fixed inset-0 bg-black opacity-40 bg-opacity-50 transition-opacity"
        onClick={onClose}
      />

      {/* در موبایل: drawer از پایین، در دسکتاپ: modal در وسط */}
      <div className="fixed inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-full lg:max-w-md lg:rounded-2xl pointer-events-auto transform transition-all duration-300 ease-in-out lg:relative lg:translate-y-0 lg:opacity-100 absolute bottom-0 translate-y-0 mb-16">
          <div className="bg-white rounded-t-2xl lg:rounded-2xl lg:py-4 shadow-lg lg:w-[410px] lg:h-[236px] h-[264px] flex flex-col justify-between">
            <div className="flex flex-col lg:gap-[20px] gap-[15px]">
              {/* هدر */}
              <div className="flex items-center justify-between border-b border-border-Secondary lg:border-0 py-[20px] px-4 lg:py-0">
                <div className="flex gap-2 flex-row items-center">
                  <div>
                    <Success />
                  </div>
                  <p className="text-Polar-Green-6 font-medium text-lg">
                    {isCourseFree
                      ? "شما با موفقیت در این دوره ثبت نام شدید"
                      : "این دوره به سبد خرید اضافه شد"}
                  </p>
                </div>
                <button
                  onClick={onClose}
                  className="rounded-full cursor-pointer"
                >
                  <Close />
                </button>
              </div>

              {/* محتوای کارت */}
              <div className="px-4">
                <CourseShopCard
                  creator={course?.instructorID?.displayName}
                  description={course?.title}
                  imageUrl={course?.imageUrl}
                  link="#"
                  className="!p-0"
                />
              </div>
            </div>

            {/* دکمه‌ها */}
            <div className="flex justify-between h-12 mb-4 lg:mb-0 px-4">
              <ButtonForm
                type="primary"
                text={isCourseFree ? "شروع یادگیری" : "رفتن به سبد خرید"}
                onClick={onGoToCart}
                className="w-252/341 lg:w-full font-medium !text-base"
              />
              <ButtonForm
                type="border"
                text="بستن"
                onClick={onClose}
                className="w-73/341 lg:hidden text-center !text-base"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartDrawer;
