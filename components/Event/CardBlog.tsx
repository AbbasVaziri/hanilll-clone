import Link from "next/link";
import React, { useState } from "react";
import { Card, CardContent, CardFooter } from "../ui/card";
import Image from "next/image";
import { Badge } from "../ui/badge";
import TeacherIcon from "../icons/TeacherIcon";
import Categories from "../icons/Categories";
import Star from "../icons/Star";
import Calender from "../icons/Calender";
import { BlogType } from "@/types/Blog";
import { convertToShamsi } from "@/utils/date";

interface Props {
  blog: BlogType;
}

const CardBlog = ({ blog }: Props) => {
  const [imageError, setImageError] = useState(false);

  return (
    <Link
      className="block w-full h-full font-normal cursor-pointer"
      href={blog.post_url}
      role="button"
      tabIndex={0}
    >
      <Card className=" overflow-hidden flex flex-col shadow-none rounded-2xl">
        <div className="relative h-[190px] lg:h-[170px] bg-gray-200 flex-shrink-0">
          {blog.image_url && !imageError ? (
            <Image
              src={blog.image_url}
              alt={blog.title}
              className="w-full h-full object-cover"
              fill
              onError={() => {
                setImageError(true);
              }}
            />
          ) : (
            <Image
              src="/images/default-course-image.png"
              alt={blog.title}
              className="w-full h-full object-cover"
              fill
            />
          )}
        </div>

        <div className="flex flex-row px-4 flex-shrink-0">
          <Badge className="bg-Primary-2 text-Primary-8">
            {blog?.category || "دوره"}
          </Badge>
        </div>

        <CardContent className="px-4 flex-grow pb-8">
          <h2 className="mb-8 text-base line-clamp-1 font-normal">
            {blog.title}
          </h2>

          <div className="space-y-2 text-xs">
            <div className="flex items-center gap-2">
              <TeacherIcon />
              <span className="truncate">{blog.author}</span>
            </div>
            <div className="flex items-center gap-2">
              <Categories />
              <span className="truncate">
                {blog?.category || " بدون دسته بندی"}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Calender width="16" height="16" />
              <span className="truncate">
                {blog?.date != null
                  ? convertToShamsi(
                      blog.date > 1e12
                        ? Math.floor(blog.date / 1000)
                        : blog.date,
                    )
                  : "بدون تاریخ"}
              </span>
            </div>
            {/* <div className="flex items-center gap-2">
              <Star />
              <span>
                {blog.avgRate || "۴.۶"}{" "}
                <span className="text-gray-400">
                  {" "}
                  ({blog.commentCount || "0"} نظر){" "}
                </span>
              </span>
            </div> */}
          </div>
        </CardContent>

        {/* <CardFooter className="flex flex-row justify-between items-center w-full justify-end flex-shrink-0 mt-auto px-4 pb-4">
          <div className="flex flex-col items-start">
            {isFree ? (
              <span className="text-Primary-6 text-base ">رایگان</span>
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
                <div className="flex items-center gap-1 text-base">
                  <span>
                    {typeof discountedPrice === "number"
                      ? formatPrice(discountedPrice)
                      : discountedPrice}
                  </span>
                  <span className="font-normal mr-1 text-gray-600 ">تومان</span>
                </div>
              </>
            )}
          </div>
        </CardFooter> */}
      </Card>
    </Link>
  );
};

export default CardBlog;
