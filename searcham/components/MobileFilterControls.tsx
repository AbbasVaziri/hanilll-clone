import React from "react";
import Sort from "@/components/icons/Sort";
import Filters from "@/components/icons/Filters";
import FiltersFill from "@/components/icons/FiltersFill";
import FilterBadge from "./FilterBadge";

interface MobileFilterControlsProps {
  activeFiltersCount: number;
  toggleSortPanel: () => void;
  setShowFilters: (show: boolean) => void;
  selectedCategories: string[];
  selectedInstructors: string[];
  selectedPrice: string | null;
  selectedPrerequisite: string | null;
  categories: any[];
  availableInstructors: any[];
  onRemoveCategory: (catId: string) => void;
  onRemoveInstructor: (instId: string) => void;
  onRemovePrice: () => void;
  onRemovePrerequisite: () => void;
  tab?: string;
}

const MobileFilterControls: React.FC<MobileFilterControlsProps> = ({
  activeFiltersCount,
  toggleSortPanel,
  setShowFilters,
  selectedCategories,
  selectedInstructors,
  selectedPrice,
  selectedPrerequisite,
  categories,
  availableInstructors,
  onRemoveCategory,
  onRemoveInstructor,
  onRemovePrice,
  onRemovePrerequisite,
  tab,
}) => {
  if (activeFiltersCount === 0) {
    return (
      <div className="flex justify-between items-center px-4  bg-white rounded-t-lg">
        <button
          onClick={toggleSortPanel}
          className="flex items-center gap-2 px-2 py-1 border border-black rounded-full hover:bg-gray-50 text-base cursor-pointer"
        >
          <Sort />
          <span>مرتب سازی</span>
        </button>

        {tab === "course" && (
          <button
            onClick={() => setShowFilters(true)}
            className="flex items-center gap-2 px-2 py-1 border border-black rounded-full hover:bg-gray-50 text-base cursor-pointer"
          >
            {activeFiltersCount > 0 ? <FiltersFill /> : <Filters />}
            <span>فیلترها</span>
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="overflow-x-auto hide-scrollbar px-4 py-4 bg-white rounded-t-lg">
      <div className="flex items-center gap-2 whitespace-nowrap">
        <button
          onClick={toggleSortPanel}
          className="flex-shrink-0 flex items-center gap-2 px-3 py-2 border border-black rounded-full hover:bg-gray-50 text-xs cursor-pointer"
        >
          <Sort />
          <span className="text-sm font-medium">مرتب سازی</span>
        </button>

        <button
          onClick={() => setShowFilters(true)}
          className="flex-shrink-0 flex items-center px-3 py-2 border border-Primary-6 bg-teal-50 text-teal-700 rounded-full hover:bg-teal-100 text-xs cursor-pointer"
        >
          {activeFiltersCount > 0 ? <FiltersFill /> : <Filters />}
          <span className="text-sm font-medium">فیلترها</span>
          <span className="text-Primary-6 mr-1">{`(${activeFiltersCount})`}</span>
        </button>

        {selectedCategories.map((catId) => {
          const category = categories.find((cat) => cat._id === catId);
          if (!category) return null;
          return (
            <FilterBadge
              key={`cat-${catId}`}
              label={category.title}
              onRemove={() => onRemoveCategory(catId)}
            />
          );
        })}

        {selectedInstructors.map((instId) => {
          const instructor = availableInstructors.find(
            (inst) => inst._id === instId,
          );
          if (!instructor) return null;
          const label =
            instructor.displayName || instructor.expertise || "استاد";
          return (
            <FilterBadge
              key={`inst-${instId}`}
              label={label}
              onRemove={() => onRemoveInstructor(instId)}
            />
          );
        })}

        {selectedPrice && (
          <FilterBadge
            label={selectedPrice === "free" ? "رایگان" : "غیر رایگان"}
            onRemove={onRemovePrice}
          />
        )}

        {selectedPrerequisite && (
          <FilterBadge
            label={`پیش نیاز: ${selectedPrerequisite === "has" ? "دارد" : "ندارد"}`}
            onRemove={onRemovePrerequisite}
          />
        )}
      </div>
    </div>
  );
};

export default MobileFilterControls;
