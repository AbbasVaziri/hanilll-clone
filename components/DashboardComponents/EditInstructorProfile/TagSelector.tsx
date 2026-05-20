"use client";

import React, { useRef, useEffect, useState } from "react";
import Close from "@/components/icons/Close";
import { Tag } from "@/types/EditInstructorProfile";

interface TagSelectorProps {
  tags: Tag[];
  selectedTags: string[];
  onTagSelect: (tag: string) => void;
  onTagRemove: (tag: string) => void;
}

const TagSelector: React.FC<TagSelectorProps> = ({
  tags,
  selectedTags,
  onTagSelect,
  onTagRemove,
}) => {
  const [isDropdownVisible, setIsDropdownVisible] = useState(false);
  const tagDropdownRef = useRef<HTMLDivElement>(null);

  const tagOptions = tags.map((tag) => tag.title);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        tagDropdownRef.current &&
        !tagDropdownRef.current.contains(event.target as Node)
      ) {
        setIsDropdownVisible(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleTagSelection = (value: string) => {
    if (value && !selectedTags.includes(value)) {
      onTagSelect(value);
    }
    setIsDropdownVisible(false);
  };

  const SelectedTagsDisplay = () => {
    if (selectedTags.length === 0) return null;

    return (
      <div className="flex flex-wrap gap-2 mt-2">
        {selectedTags.map((tag, index) => (
          <div
            key={index}
            className="bg-cool-gray-light rounded-lg p-3 text-sm flex items-center gap-1"
          >
            <span>{tag}</span>
            <button
              type="button"
              onClick={() => onTagRemove(tag)}
              className="w-4 h-4 flex items-center justify-center rounded-full cursor-pointer"
            >
              <Close />
            </button>
          </div>
        ))}
      </div>
    );
  };

  return (
    <div>
      <label className="block font-medium text-sm text-gray-700 mb-1">
        برچسب‌(اختیاری)
      </label>

      <div className="relative" ref={tagDropdownRef}>
        <button
          type="button"
          onClick={() => setIsDropdownVisible(!isDropdownVisible)}
          className="w-full p-2 border border-Neutral-6 rounded-md text-right bg-white text-Neutral-6 text-xs cursor-pointer"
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
                  onClick={() => handleTagSelection(tag)}
                  className="p-2 hover:bg-cool-gray-light cursor-pointer text-xs"
                >
                  {tag}
                </div>
              ))}
            {tagOptions.filter((tag) => !selectedTags.includes(tag)).length ===
              0 && (
              <div className="p-2 text-gray-500">
                همه برچسب‌ها انتخاب شده‌اند
              </div>
            )}
          </div>
        )}
      </div>

      <SelectedTagsDisplay />
    </div>
  );
};

export default TagSelector;
