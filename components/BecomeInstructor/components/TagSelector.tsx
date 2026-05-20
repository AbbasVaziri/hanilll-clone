import { RefObject } from "react";

interface TagSelectorProps {
  isDropdownVisible: boolean;
  setIsDropdownVisible: (visible: boolean) => void;
  tagOptions: string[];
  selectedTags: string[];
  onSelect: (tag: string) => void;
  tagDropdownRef: RefObject<HTMLDivElement | null>;
}

export const TagSelector = ({
  isDropdownVisible,
  setIsDropdownVisible,
  tagOptions,
  selectedTags,
  onSelect,
  tagDropdownRef,
}: TagSelectorProps) => {
  return (
    <div className="relative" ref={tagDropdownRef}>
      <button
        type="button"
        onClick={() => setIsDropdownVisible(!isDropdownVisible)}
        className="w-full p-2 border text-sm border-Neutral-6 rounded-md text-right bg-white text-Neutral-6 text-xs"
      >
        برچسب خود را انتخاب کنید
      </button>

      {isDropdownVisible && (
        <div className="absolute z-10 mt-1 w-full bg-white border border-Neutral-6 rounded-md shadow-md max-h-48 overflow-y-auto scrollbar-hide">
          {tagOptions
            .filter((tag) => !selectedTags.includes(tag))
            .map((tag, index) => (
              <div
                key={index}
                onClick={() => {
                  onSelect(tag);
                  setIsDropdownVisible(false);
                }}
                className="p-2 hover:bg-cool-gray-light cursor-pointer text-xs"
              >
                {tag}
              </div>
            ))}
          {tagOptions.filter((tag) => !selectedTags.includes(tag)).length ===
            0 && (
            <div className="p-2 text-gray-500">همه برچسب‌ها انتخاب شده‌اند</div>
          )}
        </div>
      )}
    </div>
  );
};
