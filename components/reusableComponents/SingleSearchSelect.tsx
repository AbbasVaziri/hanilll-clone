"use client";

import { Dispatch, SetStateAction, useEffect, useRef, useState } from "react";
import { ScrollArea } from "@/components/ui/scroll-area";
import { ChevronDown, Search } from "lucide-react";

interface Item {
  label: string;
  value: string;
}

interface Props {
  title: string;
  placeholder: string;
  value: string;
  items: Item[] | undefined;
  setValue:
    | Dispatch<SetStateAction<string | undefined>>
    | ((value: string) => void);
  className?: string;
  disabled?: boolean;
  isIcon?: boolean;
}

const SingleSearchSelect = ({
  title,
  placeholder,
  items,
  value,
  setValue,
  className = "",
  disabled = false,
  isIcon = false,
}: Props) => {
  const dropdownRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [openDropdown, setOpenDropdown] = useState<boolean>(false);
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [filteredItems, setFilteredItems] = useState<Item[]>();

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setOpenDropdown(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  useEffect(() => {
    if (!items) return;

    if (searchTerm === "") {
      setFilteredItems(items);
    } else {
      const filtered = items.filter((item) =>
        item.label.toLowerCase().includes(searchTerm.toLowerCase()),
      );
      setFilteredItems(filtered);
    }
  }, [searchTerm, items]);

  useEffect(() => {
    if (items) {
      setFilteredItems(items);
    }
  }, [items]);

  const handleSelectItem = (item: Item) => {
    setValue(item.value);
    setOpenDropdown(false);
    setSearchTerm("");
  };

  const handleInputClick = () => {
    if (!disabled) {
      setOpenDropdown(true);
      if (inputRef.current) {
        inputRef.current.focus();
      }
    }
  };

  const selectedItem = items?.find((item) => item.value === value);

  return (
    <div className={`relative ${className}`} ref={dropdownRef}>
      <div>
        <p className="text-Generic-Black text-sm font-medium leading-[110%] mb-2">
          {title}
        </p>
        <div
          className={`flex items-center border h-12 rounded-lg px-3 cursor-pointer ${
            disabled ? "bg-gray-100 cursor-not-allowed" : "bg-white"
          }`}
          onClick={handleInputClick}
        >
          <div className="flex-1 flex items-center h-full">
            {openDropdown ? (
              <>
                <Search size={16} className="text-gray-400 ml-2" />
                <input
                  ref={inputRef}
                  placeholder="جستجو..."
                  type="text"
                  value={searchTerm}
                  className="w-full h-full outline-none text-sm font-normal leading-[110%] bg-transparent"
                  onChange={(e) => setSearchTerm(e.target.value)}
                  onClick={(e) => e.stopPropagation()}
                  disabled={disabled}
                />
              </>
            ) : (
              <span
                className={`text-sm ${!selectedItem ? "text-gray-400" : "text-Generic-Black"}`}
              >
                {selectedItem ? selectedItem.label : placeholder}
              </span>
            )}
          </div>
          {isIcon && (
            <ChevronDown
              size={16}
              className={`transition-transform text-gray-400 ${
                openDropdown ? "rotate-180" : ""
              }`}
            />
          )}
        </div>
      </div>

      {openDropdown && filteredItems && (
        <div className="w-full my-1 absolute z-50 bg-white">
          <ScrollArea className="flex flex-col max-h-[150px] border rounded-lg shadow-lg">
            {filteredItems.length > 0 ? (
              filteredItems.map((item) => (
                <div
                  key={item.value}
                  className={`flex flex-col py-2 px-3 hover:bg-Neutral-5 rounded-lg cursor-pointer text-right text-sm ${
                    value === item.value ? "bg-Primary-6/10 text-Primary-6" : ""
                  }`}
                  onClick={() => handleSelectItem(item)}
                >
                  {item.label}
                </div>
              ))
            ) : (
              <div className="flex text-right flex-col py-2 px-3 text-sm text-gray-500">
                موردی یافت نشد
              </div>
            )}
          </ScrollArea>
        </div>
      )}
    </div>
  );
};

export default SingleSearchSelect;
