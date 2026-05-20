import React from "react";
import Filters from "@/components/icons/Filters";
import Sort from "@/components/icons/Sort";

interface Props {
  selectedCategories: string[];
  categories: { id: string; label: string }[];
  onShowSort: () => void;
  onShowFilters: () => void;
  onCategoryRemove: (id: string) => void;
}

export default function MobileFilterBar({
  selectedCategories,
  categories,
  onShowSort,
  onShowFilters,
  onCategoryRemove,
}: Props) {
  return (
    <div
      className={`flex items-end lg:hidden overflow-x-auto hide-scrollbar pt-6 pb-4 max-w-full ${
        selectedCategories.length === 0 ? "justify-between" : "gap-2"
      }`}
    >
      <button
        className="flex items-center border border-black rounded-full p-[10px] text-sm font-normal shrink-0"
        onClick={onShowSort}
      >
        <Sort />
        <p className="px-[5px] font-semibold">مرتب‌سازی</p>
      </button>

      <button
        className={`flex items-center rounded-full py-[10px] px-4 text-sm font-normal shrink-0
          ${
            selectedCategories.length > 0
              ? "bg-Primary-1 border border-Primary-6 text-Primary-6"
              : "bg-white border border-black text-black"
          }
        `}
        onClick={onShowFilters}
      >
        <Filters
          color={selectedCategories.length > 0 ? "#0FA3B3" : "#121212"}
        />
        <div className="flex items-center gap-1">
          <span className="px-[5px] font-semibold">فیلترها</span>
          {selectedCategories.length > 0 && (
            <span className="text-xs font-semibold text-Primary-6">
              ({selectedCategories.length})
            </span>
          )}
        </div>
      </button>

      {selectedCategories.map((id) => {
        const category = categories.find((cat) => cat.id === id);
        if (!category) return null;
        return (
          <button
            key={id}
            onClick={() => onCategoryRemove(id)}
            className="flex items-center gap-2 border border-Primary-6 text-Primary-6 bg-white rounded-full px-4 py-[10px] whitespace-nowrap shrink-0"
          >
            <span className="text-sm">{category.label}</span>
            <span>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
              >
                <path
                  d="M9.99996 18.3334C14.5833 18.3334 18.3333 14.5834 18.3333 10C18.3333 5.41669 14.5833 1.66669 9.99996 1.66669C5.41663 1.66669 1.66663 5.41669 1.66663 10C1.66663 14.5834 5.41663 18.3334 9.99996 18.3334Z"
                  stroke="#0FA3B3"
                  strokeLinejoin="round"
                />
                <path
                  d="M7.64172 12.3583L12.3584 7.64166"
                  stroke="#0FA3B3"
                  strokeLinejoin="round"
                />
                <path
                  d="M12.3584 12.3583L7.64172 7.64166"
                  stroke="#0FA3B3"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
          </button>
        );
      })}
    </div>
  );
}
