import React from "react";
import Close from "@/components/icons/Close";

interface Props {
  isOpen: boolean;
  onClose: () => void;
  categories: { id: string; label: string }[];
  selectedCategories: string[];
  onCategoryChange: (id: string) => void;
  onResetFilters: () => void;
}

export default function MobileFiltersModal({
  isOpen,
  onClose,
  categories,
  selectedCategories,
  onCategoryChange,
  onResetFilters,
}: Props) {
  if (!isOpen) return null;

  const handleResetAndClose = () => {
    onResetFilters();
    onClose();
  };

  return (
    <>
      <div
        className="fixed inset-0 bg-black z-10 transition-opacity duration-300 opacity-50"
        onClick={onClose}
      />
      <div className="fixed bottom-0 left-0 right-0 bg-white text-xs rounded-t-2xl shadow-lg z-60 transition-transform duration-300">
        <div className="">
          <div className="flex justify-between items-center">
            <h3 className="text-lg font-medium py-6 px-4">فیلترها</h3>
            <button onClick={onClose} className="px-4 ">
              <Close />
            </button>
          </div>
          <div className="border-b border-gray-200 mb-4"></div>
          <h3 className="font-semibold text-base mb-2 px-4">دسته‌بندی‌ها</h3>
          <div className="mb-4 h-[266px] overflow-y-auto hide-scrollbar">
            {categories.map((cat) => (
              <div
                key={cat.id}
                className="flex items-center py-3 px-4 rounded"
                onClick={() => onCategoryChange(cat.id)}
              >
                <input
                  type="checkbox"
                  checked={selectedCategories.includes(cat.id)}
                  onChange={() => onCategoryChange(cat.id)}
                  className="accent-Primary-6 w-4 h-4 rounded border border-Neutral-6 bg-white ml-2"
                  onClick={(e) => e.stopPropagation()}
                />
                <span>{cat.label}</span>
              </div>
            ))}
          </div>
          <div className="flex font-semibold gap-4 px-6 py-2 border border-t-1fixed">
            <button
              className="flex-1 bg-Primary-6 text-white rounded-lg py-[15px]"
              onClick={onClose}
            >
              مشاهده نتایج
            </button>
            <button
              className="flex-1 border border-Primary-6 text-Primary-6 rounded-lg py-[15px] "
              onClick={handleResetAndClose}
            >
              بازنشانی
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
