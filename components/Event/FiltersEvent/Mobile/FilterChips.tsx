"use client";

import { Category } from "@/types/Categories";
import { TIME_OPTIONS } from "../Desktop/constants";
import ClosePrimary from "@/components/icons/ClosePrimary";

interface FilterChipsProps {
  categories: Category[];
  selectedCategories: string[];
  selectedCities: string[];
  selectedPrice: string | null;
  selectedHoldingType: string | null;
  selectedTime: string | null;
  selectedHasGift: string | null;

  removeCategory: (id: string) => void;
  removeCity: (id: string) => void;
  removePrice: () => void;
  removeHoldingType: () => void;
  removeTime: () => void;
  removeHasGift: () => void;
}

export default function FilterChips({
  categories,
  selectedCategories,
  selectedCities,
  selectedPrice,
  selectedHoldingType,
  selectedTime,
  selectedHasGift,
  removeCategory,
  removeCity,
  removePrice,
  removeHoldingType,
  removeTime,
  removeHasGift,
}: FilterChipsProps) {
  const getCategoryTitle = (id: string) => {
    return categories.find((c) => c._id === id)?.title || "دسته‌بندی";
  };

  return (
    <>
      {/* Category chips */}
      {selectedCategories.map((catId) => {
        const cat = categories.find((c) => c._id === catId);
        return (
          <Chip key={`cat-${catId}`} onRemove={() => removeCategory(catId)}>
            {cat ? cat.title : "دسته‌بندی"}
          </Chip>
        );
      })}

      {/* City chips */}
      {selectedCities.map((cityId) => (
        <Chip key={`city-${cityId}`} onRemove={() => removeCity(cityId)}>
          {cityId}
        </Chip>
      ))}

      {/* Price chip */}
      {selectedPrice && (
        <Chip onRemove={removePrice}>
          {selectedPrice !== "1000000"
            ? selectedPrice === "0"
              ? "رایگان"
              : "تا 999,000 تومان"
            : "بیش از 1,000,000 تومان"}
        </Chip>
      )}

      {/* Holding type chip */}
      {selectedHoldingType && selectedHoldingType !== "all" && (
        <Chip onRemove={removeHoldingType}>
          {selectedHoldingType === "online" ? "آنلاین" : "حضوری"}
        </Chip>
      )}

      {/* Time chip */}
      {selectedTime && selectedTime !== "all" && (
        <Chip onRemove={removeTime}>
          {TIME_OPTIONS.find((t) => t.id === selectedTime)?.label ||
            selectedTime}
        </Chip>
      )}

      {/* Gift chip */}
      {selectedHasGift === "true" && (
        <Chip onRemove={removeHasGift}>دوره هدیه دارد</Chip>
      )}
    </>
  );
}

/* ------------------------------------------
   Reusable Single Chip Component
------------------------------------------- */
function Chip({
  children,
  onRemove,
}: {
  children: React.ReactNode;
  onRemove: () => void;
}) {
  return (
    <button
      className="flex-shrink-0 flex items-center gap-1 px-3 py-2 bg-white text-Primary-6 border border-Primary-6 rounded-full text-xs cursor-pointer"
      onClick={onRemove}
    >
      <span>{children}</span>
      <ClosePrimary />
    </button>
  );
}
