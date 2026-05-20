import React from "react";
import ClosePrimary from "@/components/icons/ClosePrimary";

interface FilterBadgeProps {
  label: string;
  onRemove: () => void;
}

const FilterBadge: React.FC<FilterBadgeProps> = ({ label, onRemove }) => {
  return (
    <button
      className="flex-shrink-0 flex items-center gap-1 px-3 py-2 bg-white text-Primary-6 border border-Primary-6 rounded-full text-sm cursor-pointer"
      onClick={onRemove}
    >
      <span>{label}</span>
      <ClosePrimary />
    </button>
  );
};

export default FilterBadge;
