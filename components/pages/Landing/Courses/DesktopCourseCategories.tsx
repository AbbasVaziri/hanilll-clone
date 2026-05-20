import { Category } from "@/types/Categories";
import clsx from "clsx";

// temporary solution for static category icons
import AiIcon from "@/components/icons/CategoryIcons/AiIcon";
import Artistic from "@/components/icons/CategoryIcons/Artistic";
import Business from "@/components/icons/CategoryIcons/Business";
import ContentCreatorIcon from "@/components/icons/CategoryIcons/ContentCreatorIcon";
import LifeStyleIcon from "@/components/icons/CategoryIcons/LifeStyleIcon";
import MediaIcon from "@/components/icons/CategoryIcons/MediaIcon";
import PersonalImprovment from "@/components/icons/CategoryIcons/PersonalImprovment";
import SpecialTeenagesIcon from "@/components/icons/CategoryIcons/SpecialTeenagesIcon";
import React from "react";

export const CATEGORY_ICONS = {
  "6739f354b09accd61a05f4fa": AiIcon, // تکنولوژی و AI
  "673dc3c3b09accd61a0713a2": Artistic, // هنری
  "67471a4eb09accd61a097f2a": Business, // کسب و کار
  "673d94acb09accd61a06f5d9": ContentCreatorIcon, // طراحی و تولید محتوا
  "6739f582b09accd61a05f6b4": LifeStyleIcon, // سبک زندگی و خانواده
  "673b0df9b09accd61a064754": MediaIcon, // رسانه
  "6739f8dfb09accd61a05f904": PersonalImprovment, // رشد فردی
  "6758487eb09accd61a0e55fa": SpecialTeenagesIcon, // ویژه نوجوانان
} as const;
// temporary solution for static category icons

const MOBILE_SELECTED_SHADOW =
  "0 3px 1px rgba(0,0,0,0.04), 0 3px 2px rgba(0,0,0,0.12)";

export default function DesktopCourseCategories({
  categories,
  selectedCategory,
  setSelectedCategory,
  isFreeCoursesSection = false,
}: {
  categories: Category[] | undefined;
  selectedCategory: Category | "all";
  setSelectedCategory: (category: Category | "all") => void;
  isFreeCoursesSection?: boolean;
}) {
  const unselectedCategoryStyleDesktop =
    "text-Primary-6 border border-Primary-6 rounded-3xl px-3 py-1.5 text-sm font-medium leading-normal tracking-[0%]";
  const selectedCategoryStyleDesktop =
    "text-white bg-Primary-6 border border-Primary-6 rounded-3xl px-3 py-1.5 text-sm font-medium leading-normal tracking-[0%]";
  const unselectedCategoryStyleMobile =
    "text-Primary-6 border border-Primary-6 rounded-3xl px-3 py-1.5 text-sm font-medium leading-normal tracking-[0%]";
  const selectedCategoryStyleMobile =
    "text-white bg-Primary-6 border border-Primary-6 rounded-3xl px-3 py-1.5 text-sm font-medium leading-normal tracking-[0%]";
  const unselectedCategoryStyleMobileFreeCourses =
    "text-black border-0 rounded-2xl px-3 py-1.5 min-h-[36px] text-sm font-medium leading-normal tracking-[0%]";
  const selectedCategoryStyleMobileFreeCourses =
    "bg-white text-Primary-6 border-0 rounded-2xl px-3 py-1.5 min-h-[36px] text-sm font-medium leading-normal tracking-[0%]";

  const isAllSelected = selectedCategory === "all";
  const isCategorySelected = (category: Category) =>
    selectedCategory !== "all" && selectedCategory?._id === category._id;

  return (
    <>
      <div className="gap-2 items-center overflow-x-auto whitespace-nowrap hidden xl:flex">
        <div
          onClick={() => setSelectedCategory("all")}
          className={clsx(
            "cursor-pointer",
            isAllSelected
              ? selectedCategoryStyleDesktop
              : unselectedCategoryStyleDesktop,
          )}
        >
          همه
        </div>

        {categories?.map((category, _index) => (
          <React.Fragment key={category._id}>
            {/* {selectedCategory !== category &&
              index === 0 &&
              selectedCategory !== "all" && (
                <div className="h-4 w-[1px] bg-content-Disabled" />
              )} */}
            <div
              key={category._id}
              className={clsx(
                "cursor-pointer flex items-center gap-1",
                isCategorySelected(category)
                  ? selectedCategoryStyleDesktop
                  : unselectedCategoryStyleDesktop,
              )}
              onClick={() => setSelectedCategory(category)}
            >
              {/* temporary solution for static category icons */}
              {(() => {
                const Icon =
                  CATEGORY_ICONS[category._id as keyof typeof CATEGORY_ICONS];
                return Icon ? (
                  <span className="shrink-0 border-0 [&_svg]:border-0 [&_svg]:outline-none">
                    <Icon
                      color={
                        isCategorySelected(category)
                          ? "#ffffff"
                          : "var(--color-Primary-6)"
                      }
                    />
                  </span>
                ) : null;
              })()}
              {/* temporary solution for static category icons */}

              <span className="font-medium">{category.title}</span>
            </div>
            {/* {index !== categories.length - 1 &&
              selectedCategory !== category &&
              selectedCategory !== categories[index + 1] && (
                <div className="h-4 w-[1px] bg-content-Disabled" />
              )} */}
          </React.Fragment>
        ))}
      </div>
      <div className="gap-2 items-center overflow-x-auto hide-scrollbar whitespace-nowrap flex xl:hidden bg-white rounded-2xl px-1 py-1.5 min-h-[40px]">
        <div
          onClick={() => setSelectedCategory("all")}
          className={clsx(
            "cursor-pointer flex items-center min-h-[36px] px-3 rounded-2xl",
            isAllSelected
              ? isFreeCoursesSection
                ? selectedCategoryStyleMobileFreeCourses
                : selectedCategoryStyleMobile
              : isFreeCoursesSection
                ? unselectedCategoryStyleMobileFreeCourses
                : unselectedCategoryStyleMobile,
          )}
          style={
            isFreeCoursesSection && isAllSelected
              ? { boxShadow: MOBILE_SELECTED_SHADOW }
              : undefined
          }
        >
          همه
        </div>

        {categories?.map((category, index) => {
          const isSelected = isCategorySelected(category);
          const isNextSelected =
            index < (categories?.length ?? 0) - 1 &&
            isCategorySelected(categories[index + 1]);
          return (
            <React.Fragment key={category._id}>
              {!isSelected && index === 0 && !isAllSelected && (
                <div className="h-3 w-[1px] bg-content-Disabled self-center" />
              )}
              <div
                className={clsx(
                  "cursor-pointer flex items-center min-h-[36px] gap-0 rounded-2xl px-3",
                  isSelected
                    ? isFreeCoursesSection
                      ? selectedCategoryStyleMobileFreeCourses
                      : selectedCategoryStyleMobile
                    : isFreeCoursesSection
                      ? unselectedCategoryStyleMobileFreeCourses
                      : unselectedCategoryStyleMobile,
                )}
                style={
                  isFreeCoursesSection && isSelected
                    ? { boxShadow: MOBILE_SELECTED_SHADOW }
                    : undefined
                }
                onClick={() => setSelectedCategory(category)}
              >
                <span className="font-medium">{category.title}</span>
              </div>
              {index !== categories.length - 1 &&
                !isSelected &&
                !isNextSelected && (
                  <div className="h-3 min-w-[1px] w-[1px] bg-content-Disabled" />
                )}
            </React.Fragment>
          );
        })}
      </div>
    </>
  );
}
