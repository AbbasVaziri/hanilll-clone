"use client";

import Link from "next/link";
import LandingChevronLeftIcon from "@/components/icons/LandingChevronLeftIcon";
import SliderBlog from "@/components/Event/SliderBlog";
import { BlogType } from "@/types/Blog";

export default function HanilMagazineSection({ blogs }: { blogs: unknown[] }) {
  const items = (Array.isArray(blogs) ? blogs : []) as BlogType[];

  return (
    <div className="rounded-t-4xl bg-white">
      <div className="lg:max-w-[1440px] lg:mx-auto lg:px-18">
        <div className="xl:pt-10 pt-6">
          <div className="flex items-center justify-between px-4 lg:px-0">
            <h2 className="xl:text-2xl xl:font-bold text-lg font-medium">
              مجله هانیل
            </h2>
            <Link
              href="https://hanil.life/blog"
              target="_blank"
              rel="noopener noreferrer"
              className="items-center gap-2 flex"
            >
              <span className="text-Primary-6 text-xs xl:text-base">
                مشاهده همه
              </span>
              <LandingChevronLeftIcon />
            </Link>
          </div>

          <div className="lg:mt-5 mt-2 pb-6">
            <SliderBlog items={items} title="" />
          </div>
        </div>
      </div>
    </div>
  );
}
