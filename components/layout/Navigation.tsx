"use client";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useSelector, useDispatch } from "react-redux";
import { RootState, AppDispatch } from "@/store/store";
import { fetchCategories } from "@/store/categorySlice";
import { useAuthSlice } from "@/components/hooks/useAuthSlice";
import HomeIcon from "../icons/HomeIcon";
import CategoryIcon from "../icons/CategoryIcon";
import CourseIcon from "../icons/CourseIcon";
import EventIcon from "../icons/EventIcon";
import ProfileIcon from "../icons/ProfileIcon";
import CPUIcon from "../icons/CPUIcon";
import GlobalIcon from "../icons/GlobalIcon";
import StatusUpIcon from "../icons/StatusUpIcon";
import CoffeeIcon from "../icons/CoffeeIcon";
import EditIcon from "../icons/EditIcon";
import PenToolIcon from "../icons/PenToolIcon";
import DiagramIcon from "../icons/DiagramIcon";
import EmojiHappyIcon from "../icons/EmojiHappyIcon";
import Image from "next/image";

const getCategoryIcon = (title: string) => {
  switch (title) {
    case "تکنولوژی و AI":
      return <CPUIcon />;
    case "رسانه":
      return <GlobalIcon />;
    case "رشد فردی":
      return <StatusUpIcon />;
    case "سبک زندگی و خانواده":
      return <CoffeeIcon />;
    case "طراحی و تولید محتوا":
      return <EditIcon />;
    case "کسب و کار":
      return <DiagramIcon />;
    case "هنری":
      return <PenToolIcon />;
    case "ویژه نوجوانان":
      return <EmojiHappyIcon />;
    default:
      return null;
  }
};

const BottomNavigation = () => {
  const pathname = usePathname();
  const [isCategoryModalOpen, setIsCategoryModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<"course" | "event">("course");
  const { categories } = useSelector((state: RootState) => state.category);
  const dispatch = useDispatch<AppDispatch>();
  const { user } = useAuthSlice();

  useEffect(() => {
    const fetchCategoriesData = async () => {
      try {
        dispatch(fetchCategories());
      } catch (error) {
        console.error("خطا در گرفتن دسته‌بندی‌ها:", error);
      }
    };
    fetchCategoriesData();
  }, [dispatch]);

  const tabs = [
    {
      label: "خانه",
      icon: (active: boolean) => <HomeIcon active={active} />,
      path: "/",
    },
    {
      label: "دسته‌بندی‌ها",
      icon: (active: boolean) => <CategoryIcon active={active} />,
      onClick: () => setIsCategoryModalOpen((prev) => !prev),
    },
    {
      label: "دوره‌ها",
      icon: (active: boolean) => <CourseIcon active={active} />,
      path: "/course",
    },
    {
      label: "رویدادها",
      icon: (active: boolean) => <EventIcon active={active} />,
      path: "/events",
    },
    {
      label: "هانیل من",
      icon: (active: boolean) => {
        if (user) {
          return (
            <div
              className={`w-6 h-6 rounded-full overflow-hidden  ${active ? "border-1 border-Primary-6" : ""}`}
            >
              <Image
                src={
                  !!user?.instructorID?.imageUrl
                    ? user.instructorID.imageUrl
                    : user.imageUrl || "/images/default-avatar.svg"
                }
                alt={"user"}
                width={24}
                height={24}
                className="object-cover h-full w-full"
              />
            </div>
          );
        } else {
          return <ProfileIcon active={active} />;
        }
      },
      path: "/dashboard/student",
    },
  ];

  const handleCategoryModal = () => {
    setIsCategoryModalOpen(false);
  };

  return (
    <>
      <nav className="fixed bottom-0 right-0 left-0 border-t border-gray-200 z-31 bg-white lg:hidden">
        <div className="flex  py-3 text-center text-[10px]">
          {tabs.map((tab, index) => {
            const isActive = isCategoryModalOpen
              ? tab.label === "دسته‌بندی‌ها"
              : tab.path
                ? pathname === tab.path
                : false;

            if (tab.path) {
              return (
                <Link
                  href={tab.path}
                  key={index}
                  onClick={() => setIsCategoryModalOpen(false)}
                  className="flex flex-col items-center gap-1 w-full"
                >
                  <div className="w-6 h-6">{tab.icon(isActive)}</div>
                  <span
                    className={`text-[10px] leading-[110%] ${
                      isActive
                        ? "text-Primary-7 font-semibold"
                        : "text-Generic-Black font-normal"
                    }`}
                  >
                    {tab.label}
                  </span>
                </Link>
              );
            }

            return (
              <button
                key={index}
                onClick={tab.onClick}
                className="flex flex-col items-center gap-1 w-full"
              >
                <div className="w-6 h-6">{tab.icon(isActive)}</div>
                <span
                  className={`text-[10px] leading-[110%] ${
                    isActive
                      ? "text-Primary-7 font-semibold"
                      : "text-Generic-Black font-normal"
                  }`}
                >
                  {tab.label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>

      {isCategoryModalOpen && (
        <div
          className="fixed inset-0 z-30 bg-backdrop lg:hidden"
          onClick={() => setIsCategoryModalOpen(false)}
        />
      )}

      {/* modal */}
      <div
        className={`fixed bottom-16 left-0 w-full max-h-[calc(100dvh-128px)] bg-white z-30 lg:hidden transition-transform duration-500 rounded-t-2xl overflow-hidden ${
          isCategoryModalOpen ? "translate-y-0" : "translate-y-full"
        }`}
      >
        <div className="p-4 h-full flex flex-col">
          {/* Toggle Tabs */}
          <button
            className={`w-full py-2 mb-4 flex justify-center items-center gap-1 rounded-lg flex-shrink-0 ${
              activeTab === "course"
                ? "bg-Primary-6 text-white"
                : "bg-Neutral-4 text-Neutral-7"
            }`}
            onClick={() => setActiveTab("course")}
          >
            <CourseIcon
              color={activeTab === "course" ? "white" : "gray"}
              active={false}
            />
            دوره
          </button>

          {/* title */}
          <h2 className="text-4 text-right font-semibold mb-3 pb-2 md:pb-4 md:pt-3 flex-shrink-0">
            دسته‌بندی‌ها
          </h2>

          {/* dynamic category list */}
          <div className="pr-1 overflow-y-auto hide-scrollbar max-h-[calc(100vh-300px)]">
            <ul className="flex flex-col text-sm text-gray-800">
              {categories.map((cat) => {
                const slug = cat.title.replace(/\s+/g, "-");
                const icon = getCategoryIcon(cat.title);

                return (
                  <Link
                    key={cat._id}
                    href={`/course/categories/${slug}`}
                    className="h-[53px] flex items-center justify-between p-3 rounded-lg"
                    onClick={handleCategoryModal}
                  >
                    <div className="flex items-center gap-2">
                      {icon && (
                        <div className="w-8 h-8 border border-black rounded-lg flex items-center justify-center">
                          {icon}
                        </div>
                      )}
                      <span>{cat.title}</span>
                    </div>
                  </Link>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </>
  );
};

export default BottomNavigation;
