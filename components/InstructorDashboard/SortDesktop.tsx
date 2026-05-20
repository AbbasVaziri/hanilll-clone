import React from "react";
import Sort from "../icons/Sort";

interface SortOption {
  id: string;
  label: string;
}

interface SortDesktopProps {
  options: SortOption[];
  selectedOption: string;
  onOptionSelect: (optionId: string) => void;
}

const SortDesktop: React.FC<SortDesktopProps> = ({
  options,
  selectedOption,
  onOptionSelect,
}) => {
  return (
    <div className="flex items-center justify-center rounded-full border border-black pl-8 pr-3 px-4 text-sm gap-6 bg-white">
      <div className="flex items-center gap-1">
        <Sort />
        <span className=" font-medium">مرتب سازی بر اساس:</span>
      </div>
      <div className="flex gap-8">
        {options.map((option) => (
          <button
            key={option.id}
            className={`relative transition-colors duration-200 cursor-pointer ${
              selectedOption === option.id
                ? "text-Primary-6 font-semibold"
                : "text-Generic-Black"
            }`}
            onClick={() => onOptionSelect(option.id)}
          >
            {option.label}
          </button>
        ))}
      </div>
    </div>
  );
};

export default SortDesktop;
