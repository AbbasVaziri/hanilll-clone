"use client";
import { Dispatch, SetStateAction, useEffect, useRef, useState } from "react";
import { Check, X } from "lucide-react";
import ArrowDown2 from "../icons/ArrowDown2";

interface Props {
  title: string;
  setValue:
    | Dispatch<SetStateAction<string>>
    | Dispatch<SetStateAction<string[]>>
    | any;
  value: string | string[];
  items: string[] | { label: string; value: string | any }[];
  placeholder?: string;
  isMulti?: boolean;
  maxSelections?: number;
  isIcon?: boolean;
  className?: string;
}

const SelectForm = ({
  title,
  setValue,
  value,
  items,
  placeholder,
  isMulti = false,
  maxSelections = Infinity,
  isIcon = false,
}: Props) => {
  const [selectedValues, setSelectedValues] = useState<string[]>(
    Array.isArray(value) ? value : value ? [value] : [],
  );
  const [isOpen, setIsOpen] = useState(false);
  const selectRef = useRef<HTMLDivElement>(null);

  // Update selectedValues when value prop changes
  useEffect(() => {
    setSelectedValues(Array.isArray(value) ? value : value ? [value] : []);
  }, [value]);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        selectRef.current &&
        !selectRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSelect = (newValue: string) => {
    if (!isMulti) {
      if (typeof setValue === "function") {
        (setValue as Dispatch<SetStateAction<string>>)(newValue);
      }
      setIsOpen(false);
      return;
    }

    let newSelectedValues: string[];

    if (selectedValues.includes(newValue)) {
      newSelectedValues = selectedValues.filter((v) => v !== newValue);
    } else if (selectedValues.length < maxSelections) {
      newSelectedValues = [...selectedValues, newValue];
    } else {
      newSelectedValues = [
        ...selectedValues.slice(0, maxSelections - 1),
        newValue,
      ];
    }

    setSelectedValues(newSelectedValues);
    if (typeof setValue === "function") {
      (setValue as Dispatch<SetStateAction<string[]>>)(newSelectedValues);
    }
  };

  const removeValue = (valueToRemove: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const newValues = selectedValues.filter((v) => v !== valueToRemove);
    setSelectedValues(newValues);
    if (typeof setValue === "function") {
      (setValue as Dispatch<SetStateAction<string[]>>)(newValues);
    }
  };

  // Format items to have consistent structure
  const formattedItems = items?.map((item) =>
    typeof item === "string" ? { label: item, value: item } : item,
  );

  return (
    <div>
      <div className="mb-2 text-Generic-Black text-sm font-medium leading-[110%]">
        {title}
      </div>

      <div className="relative" ref={selectRef}>
        {isMulti ? (
          <div
            className="w-full min-h-10 h-12 flex flex-wrap gap-2 p-1 border border-border-Primary rounded-lg focus-within:ring-2 focus-within:ring-Primary-6 focus-within:border-Primary-6 cursor-pointer bg-white"
            onClick={() => setIsOpen(!isOpen)}
          >
            {selectedValues.length > 0 ? (
              selectedValues.map((val, index) => (
                <div
                  key={index}
                  className="bg-Primary-6/10 text-Primary-6 px-2 text-xs rounded-lg flex items-center gap-1"
                >
                  <span>
                    {formattedItems.find((item) => item.value === val)?.label ||
                      val}
                  </span>
                  <button
                    type="button"
                    onClick={(e) => removeValue(val, e)}
                    className="text-Primary-6 hover:text-Primary-8"
                  >
                    <X size={14} />
                  </button>
                </div>
              ))
            ) : (
              <span className="text-gray-400 p-2 my-auto text-xs">
                {placeholder ?? "انتخاب کنید"}
              </span>
            )}
          </div>
        ) : (
          <div
            className="w-full h-12 px-3 border border-border-Primary rounded-lg flex items-center cursor-pointer bg-white relative"
            onClick={() => setIsOpen(!isOpen)}
          >
            <span className="text-sm">
              {formattedItems?.find(
                (item) =>
                  item.value === (Array.isArray(value) ? value[0] : value),
              )?.label ||
                placeholder ||
                "انتخاب کنید"}
            </span>
            {isIcon && (
              <div className="absolute left-3 top-4 bottom-0">
                <ArrowDown2 />
              </div>
            )}
          </div>
        )}

        {isOpen && (
          <div className="absolute w-full mt-1 border rounded-lg shadow-lg bg-white z-50 max-h-60 overflow-y-auto">
            {formattedItems.map((item, index) => (
              <div
                key={index}
                className={`px-3 py-2 cursor-pointer hover:bg-gray-100 flex items-center gap-2 ${
                  selectedValues.includes(item.value)
                    ? "text-Primary-6"
                    : "text-gray-700"
                }`}
                onClick={() => handleSelect(item.value)}
              >
                {selectedValues.includes(item.value) && (
                  <Check size={16} className="text-Primary-6" />
                )}
                <span>{item.label}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default SelectForm;
