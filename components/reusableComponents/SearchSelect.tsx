import { NextPage } from "next";
import { Dispatch, SetStateAction, useEffect, useRef, useState } from "react";
import { ScrollArea } from "@/components/ui/scroll-area";
import { ChevronDown, Search, X } from "lucide-react";
import { Course } from "@/types/course";

interface Props {
  label: string;
  placeholder: string;
  values: Course[];
  items: Course[] | undefined;
  setValues: Dispatch<SetStateAction<Course[]>>;
  className?: string;
  disabled?: boolean;
  closeOnSelect?: boolean;
}

const SearchSelect: NextPage<Props> = ({
  label,
  placeholder,
  items,
  values,
  setValues,
  className = "",
  disabled = false,
  closeOnSelect = false,
}) => {
  const dropdownRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [openCourses, setOpenCourses] = useState<boolean>(false);
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [filteredItems, setFilteredItems] = useState<Course[]>();

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setOpenCourses(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // Filter items based on search term
  useEffect(() => {
    if (!items) return;

    if (searchTerm === "") {
      setFilteredItems(items);
    } else {
      const filtered = items.filter((item) =>
        item.title.toLowerCase().includes(searchTerm.toLowerCase()),
      );
      setFilteredItems(filtered);
    }
  }, [searchTerm, items]);

  // Initialize filtered items with all items
  useEffect(() => {
    if (items) {
      setFilteredItems(items);
    }
  }, [items]);

  const removeValue = (valueToRemove: string) => {
    const newValues = values?.filter((v) => v._id !== valueToRemove);
    setValues(newValues);
  };

  const handleSelectCourse = (item: Course) => {
    let newSelectedValues: Course[];

    // If already selected, remove it
    if (values?.some((v) => v._id === item._id)) {
      newSelectedValues = values.filter((v) => v._id !== item._id);
    } else {
      newSelectedValues = [...values, item];
    }

    setValues(newSelectedValues);
    setSearchTerm("");

    if (closeOnSelect) {
      setOpenCourses(false);
      return;
    }

    // Keep dropdown open for multi-select
    inputRef.current?.focus();
  };

  const handleInputClick = () => {
    if (!disabled) {
      setOpenCourses(true);
      if (inputRef.current) {
        inputRef.current.focus();
      }
    }
  };

  return (
    <div className={`relative ${className}`} ref={dropdownRef}>
      <div className="">
        <p className="text-Generic-Black text-sm font-medium leading-[110%] mb-2">
          {label}
        </p>
        <div className="flex flex-wrap gap-2 my-2">
          {values?.map((item) => (
            <div
              key={item._id}
              className="bg-Primary-6/10 text-Primary-6 text-xs rounded-lg flex items-center gap-1 px-3 py-2 ml-2 relative"
            >
              <span className="">{item.title}</span>
              <div
                onClick={(e) => {
                  e.stopPropagation();
                  removeValue(item._id);
                }}
                className="text-Primary-6 hover:text-Primary-8 cursor-pointer"
              >
                <X size={16} />
              </div>
            </div>
          ))}
        </div>
        <div
          className={`flex items-center border rounded-lg px-3 py-4 cursor-pointer ${
            disabled ? "bg-gray-100 cursor-not-allowed" : "bg-white"
          }`}
          onClick={handleInputClick}
        >
          <div className="flex-1 flex items-center">
            <Search size={16} className="text-gray-400 ml-2" />
            <input
              ref={inputRef}
              placeholder={placeholder}
              type="text"
              value={searchTerm}
              className="w-full outline-none text-sm font-normal leading-[110%]"
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setOpenCourses(true);
              }}
              onClick={(e) => e.stopPropagation()}
              disabled={disabled}
            />
          </div>
          <ChevronDown
            size={16}
            className={`transition-transform ${
              openCourses ? "rotate-180" : ""
            }`}
          />
        </div>
      </div>

      {openCourses && filteredItems && (
        <div className="w-full my-2 absolute z-10 bg-white">
          <ScrollArea className="flex flex-col max-h-[150px] border rounded-lg">
            {filteredItems.length > 0 ? (
              filteredItems.map((item) => (
                <div
                  key={item?._id}
                  className={`flex flex-col py-2 px-3 hover:bg-Neutral-5 rounded-lg cursor-pointer text-right ${
                    values?.some((v) => v._id === item._id)
                      ? "bg-Primary-6/10"
                      : ""
                  }`}
                  onClick={() => handleSelectCourse(item)}
                >
                  {item.title}
                </div>
              ))
            ) : (
              <div className="flex text-right flex-col py-2 px-3 text-gray-500">
                موردی یافت نشد
              </div>
            )}
          </ScrollArea>
        </div>
      )}
    </div>
  );
};

export default SearchSelect;
