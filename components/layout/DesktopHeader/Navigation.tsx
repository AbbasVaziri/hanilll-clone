import { useState } from "react";
import { usePathname } from "next/navigation";
import { useSelector } from "react-redux";
import { RootState } from "@/store/store";
import Link from "next/link";
import CategoryIcon from "@/components/icons/CategoryIcon";
import ButtonCenter from "@/components/icons/ButtonCenter";
import VectorIcon from "@/components/icons/VectorIcon";
import CPUIcon from "@/components/icons/CPUIcon";
import GlobalIcon from "@/components/icons/GlobalIcon";
import StatusUpIcon from "@/components/icons/StatusUpIcon";
import CoffeeIcon from "@/components/icons/CoffeeIcon";
import EditIcon from "@/components/icons/EditIcon";
import PenToolIcon from "@/components/icons/PenToolIcon";
import DiagramIcon from "@/components/icons/DiagramIcon";
import EmojiHappyIcon from "@/components/icons/EmojiHappyIcon";

interface NavigationSectionProps {
  isCategoriesOpen: boolean;
  setIsCategoriesOpen: (value: boolean) => void;
  setIsUserMenuOpen: (value: boolean) => void;
}
const NavigationSection = ({
  isCategoriesOpen,
  setIsCategoriesOpen,
  setIsUserMenuOpen,
}: NavigationSectionProps) => {
  const pathname = usePathname();
  const { categories } = useSelector((state: RootState) => state.category);
  const [hoveredCategory, setHoveredCategory] = useState<string | null>(null);

  const navLinks = [
    { label: "دسته‌بندی‌ها", isButton: true },
    { label: "دوره‌ها", href: "/course" },
    { label: "رویدادها", href: "/events" },
    { label: "مجله", href: "https://hanil.life/blog" },
  ];

  const getCategoryIcon = (
    title: string,
    color: "blue" | "black",
    size: 16 | 24 = 16,
  ) => {
    switch (title) {
      case "تکنولوژی و AI":
        return <CPUIcon color={color} size={size} />;
      case "رسانه":
        return <GlobalIcon color={color} size={size} />;
      case "رشد فردی":
        return <StatusUpIcon color={color} size={size} />;
      case "سبک زندگی و خانواده":
        return <CoffeeIcon color={color} size={size} />;
      case "طراحی و تولید محتوا":
        return <EditIcon color={color} size={size} />;
      case "کسب و کار":
        return <DiagramIcon color={color} size={size} />;
      case "هنری":
        return <PenToolIcon color={color} size={size} />;
      case "ویژه نوجوانان":
        return <EmojiHappyIcon color={color} size={size} />;
      default:
        return null;
    }
  };

  const toggleCategoriesModal = () => {
    setIsCategoriesOpen(!isCategoriesOpen);
    setIsUserMenuOpen(false);
  };

  return (
    <nav className="w-[293px] mx-2 gap-8 flex items-center justify-between text-sm font-medium relative">
      {navLinks.map((item) =>
        item.isButton ? (
          <button
            key={item.label}
            onClick={(e) => {
              e.stopPropagation();
              toggleCategoriesModal();
            }}
            className="flex items-center gap-1 cursor-pointer"
          >
            <CategoryIcon />
            {item.label}
          </button>
        ) : (
          <Link
            key={item.href}
            href={item.href!}
            onClick={(e) => e.stopPropagation()}
            className={`transition-colors ${
              pathname.startsWith(item.href!) ? "text-Primary" : ""
            }`}
          >
            {item.label}
          </Link>
        ),
      )}

      {/* CATEGORY MODAL */}
      {isCategoriesOpen && (
        <>
          <div
            className={`fixed top-[89px] left-0 right-0 bottom-0 filter drop-shadow-[0_-10px_70px_rgba(0,0,0,0.15)] z-40 bg-backdrop transition-opacity duration-300 ease-in-out ${
              isCategoriesOpen ? "opacity-100 visible" : "opacity-0 invisible"
            }`}
            onClick={() => setIsCategoriesOpen(false)}
          />

          <div
            className={`w-64 absolute top-12 bg-white rounded-lg shadow-[0px_0px_8px_0px_#00000040] z-50 -right-4 transition-all duration-300 ease-in-out transform ${
              isCategoriesOpen
                ? "opacity-100 scale-100 translate-y-0 visible"
                : "opacity-0 scale-95 translate-y-2 invisible"
            }`}
          >
            <ButtonCenter className="absolute -top-2 right-10 translate-x-1/2 z-10" />

            <ul className="flex flex-col text-sm text-gray-800">
              {categories.map((cat, index) => {
                const slug = cat.title.replace(/\s+/g, "-");
                const isLastItem = index === categories.length - 1;

                return (
                  <Link
                    key={cat._id}
                    href={`/course/categories/${slug}`}
                    className={`h-14 flex items-center justify-between p-5 hover:bg-Primary-1 hover:text-Primary-6 z-20 ${
                      isLastItem ? "rounded-b-lg" : ""
                    }`}
                    onClick={() => setIsCategoriesOpen(false)}
                    onMouseEnter={() => setHoveredCategory(cat._id)}
                    onMouseLeave={() => setHoveredCategory(null)}
                  >
                    <div className="flex items-center gap-2">
                      {getCategoryIcon(
                        cat.title,
                        hoveredCategory === cat._id ? "blue" : "black",
                        24,
                      )}
                      <span>{cat.title}</span>
                    </div>
                    <VectorIcon
                      color={hoveredCategory === cat._id ? "blue" : "black"}
                    />
                  </Link>
                );
              })}
            </ul>
          </div>
        </>
      )}
    </nav>
  );
};

export default NavigationSection;
