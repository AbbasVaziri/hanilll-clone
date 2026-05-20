import React, { useState } from "react";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Course } from "@/types/course";
import TeacherIcon from "../icons/Course/Teacher";
import Categories from "../icons/Categories";
import Star from "../icons/Course/Star";
import Link from "next/link";
import Image from "next/image";

interface CourseCardProps {
  course: Course;
}

const CourseCard: React.FC<CourseCardProps> = ({ course }) => {
  const [imageError, setImageError] = useState(false);
  // Safety check for required course properties
  if (!course || !course._id || !course.slug) {
    return null;
  }

  const hasDiscount = course?.hasDiscount && course?.discountValue > 0;
  const originalPrice = course.price || "رایگان";
  const discountedPrice = hasDiscount ? course.discountedPrice : originalPrice;

  const isFree = originalPrice === "رایگان";

  const formatPrice = (price: number | string): string => {
    if (typeof price !== "number") return price;

    const [integerPart, decimalPart] = price.toString().split(".");

    let formattedInteger = "";
    for (let i = 0; i < integerPart.length; i++) {
      if (i > 0 && (integerPart.length - i) % 3 === 0) {
        formattedInteger += ",";
      }
      formattedInteger += integerPart[i];
    }

    return decimalPart
      ? `${formattedInteger}.${decimalPart}`
      : formattedInteger;
  };

  return (
    <Link
      className="block w-full h-full font-normal cursor-pointer"
      href={`/course/${course.slug}`}
      role="button"
      tabIndex={0}
    >
      <Card className="flex h-[370px] flex-col gap-2 overflow-hidden rounded-2xl border border-[#F5F5F5] shadow-none">
        <div className="relative h-[190px]   flex-shrink-0 p-3">
          <div className="relative w-full h-full">
            {course.imageUrl && course.imageUrl.trim() !== "" && !imageError ? (
              <Image
                src={course.imageUrl}
                alt={course.title}
                className="w-full h-full object-cover rounded-lg"
                fill
                onError={() => {
                  setImageError(true);
                }}
              />
            ) : (
              <Image
                src="/images/default-course-image.png"
                alt={course.title}
                className="w-full h-full object-cover rounded-lg"
                fill
              />
            )}
          </div>
        </div>

        <div className="flex flex-row items-center justify-between px-4  flex-shrink-0">
          <div className="flex items-center gap-2">
            <Badge className="bg-Primary-2 text-Primary-8 text-[10px] leading-normal">
              {course?.category || "دوره"}
            </Badge>
          </div>

          <div className="flex items-center gap-1 text-[10px] leading-normal">
            <Star />
            <span className="text-gray-700">
              {course.avgRate || "۴.۶"}{" "}
              <span className="text-gray-400">
                ({course.commentCount || "0"} نظر)
              </span>
            </span>
          </div>
        </div>

        <CardContent className="px-4">
          <h2 className="mb-3 text-base line-clamp-2 font-normal min-h-12">
            {course.title}
          </h2>

          <div className="space-y-2 text-xs">
            <div className="flex items-center gap-2">
              <TeacherIcon />
              <span className="truncate">
                {course.instructorID?.displayName}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Categories color="#8C8C8C" />
              <span className="truncate">
                {course.categoryID?.title || " بدون دسته بندی"}
              </span>
            </div>
          </div>
        </CardContent>

        <CardFooter className="flex flex-row justify-between items-center w-full justify-end flex-shrink-0 px-4">
          <div className="flex flex-col items-start ">
            {isFree ? (
              <div className="text-Primary-6 text-base">رایگان</div>
            ) : (
              <>
                {hasDiscount && discountedPrice !== originalPrice && (
                  <div className="flex items-center gap-2 mb-1">
                    <span className="line-through text-Neutral-6 text-[15px]">
                      {typeof originalPrice === "number"
                        ? formatPrice(originalPrice)
                        : originalPrice}
                    </span>
                    {course.discountType === "percent" && (
                      <span className="bg-Primary-6 text-white px-1.5 py-0.5 rounded-md text-xs">
                        {course.discountValue}٪
                      </span>
                    )}
                  </div>
                )}
                {discountedPrice === 0 ? (
                  <div className="text-Primary-6 text-base">رایگان</div>
                ) : (
                  <>
                    <div className="flex items-center  text-base">
                      <span>
                        {typeof discountedPrice === "number"
                          ? formatPrice(discountedPrice)
                          : discountedPrice}
                      </span>
                      <span className=" font-normal text-[10px] leading-normal text-gray-600">
                        تومان
                      </span>
                    </div>
                  </>
                )}
              </>
            )}
          </div>
        </CardFooter>
      </Card>
    </Link>
  );
};

export default CourseCard;
