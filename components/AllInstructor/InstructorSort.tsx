"use client";
import React, { useState } from "react";
import Sort from "../icons/Sort";

const sortOptions = [
  { id: "popular", label: "محبوب‌ترین" },
  { id: "newest", label: "جدیدترین" },
  { id: "oldest", label: "قدیمی‌ترین" },
];

interface InstructorSortProps {
  onChange?: (sortId: string) => void;
}

const InstructorSort: React.FC<InstructorSortProps> = ({ onChange }) => {
  const [selected, setSelected] = useState("popular");

  const handleSort = (id: string) => {
    setSelected(id);
    onChange?.(id);
  };

  return (
    <div className="hidden lg:flex items-center gap-2 border border-Neutral-6 p-2 rounded-lg w-full xl:w-fit">
      <Sort />
      <span className="font-medium text-sm">مرتب سازی بر اساس:</span>
      <div className="flex gap-1">
        {sortOptions.map((option) => (
          <button
            key={option.id}
            className={`px-4 py-2  text-sm rounded-full cursor-pointer transition-colors bg-transparent
              ${
                selected === option.id
                  ? "text-Primary-6 font-semibold "
                  : "text-Generic-Black font-medium hover:text-Primary-6 hover:font-semibold"
              }
            `}
            onClick={() => handleSort(option.id)}
          >
            {option.label}
          </button>
        ))}
      </div>
    </div>
  );
};

export default InstructorSort;
