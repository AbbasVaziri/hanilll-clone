import ArrowDown from "@/components/icons/ArrowDown";
import RemoveFilter from "@/components/icons/RemoveFilter";
import FilterTabs from "./FilterTabs";
import React, { useState, useCallback } from "react";
import DatePicker from "react-multi-date-picker";
import persian from "react-date-object/calendars/persian";
import persian_fa from "react-date-object/locales/persian_fa";
import "react-multi-date-picker/styles/colors/teal.css";

interface FilterOption {
  id: string;
  label: string;
  displayLabel?: string;
}

interface FilterSection {
  key:
    | "category"
    | "instructor"
    | "price"
    | "prerequisite"
    | "status"
    | "city"
    | "maritalStatus"
    | "discountCode"
    | "categoryID"
    | "minimumPrice"
    | "holdingType"
    | "time"
    | "hasGift"
    | "cities"
    | "dateRange";
  title: string;
  options?: FilterOption[];
  selectedOptions?: string[];
  onOptionSelect?: (id: string) => void;
  onTextChange?: (value: string) => void;
  onDateRangeChange?: (dates: [string, string] | null) => void;
  isLoading?: boolean;
  singleSelect?: boolean;
  hasSearch?: boolean;
  inputType?: "text" | "dateRange";
  renderType?: "list" | "buttons";
  onSearchInputChange?: (query: string) => void;
}

interface TabConfig {
  id: string;
  label: string;
}

interface CourseFiltersProps {
  title: string;
  sections: FilterSection[];
  onClose: () => void;
  onResetAll: () => void;
  isDesktop?: boolean;
  showTabs?: boolean;
  tabs?: TabConfig[];
  activeTab?: string;
  onTabChange?: (tabId: string) => void;
}

const CourseFilters: React.FC<CourseFiltersProps> = ({
  title,
  sections,
  onClose,
  onResetAll,
  isDesktop = false,
  showTabs = false,
  tabs = [],
  activeTab,
  onTabChange,
}) => {
  // در موبایل: فقط اولین section باز است، بقیه بسته
  // در دسکتاپ: همه section‌ها باز هستند (رفتار قبلی)
  const [expandedSections, setExpandedSections] = useState<
    Record<string, boolean>
  >(() => {
    if (!isDesktop && sections.length > 0) {
      return { [sections[0].key]: true };
    }
    return {};
  });

  const [searchQueries, setSearchQueries] = useState<Record<string, string>>(
    {},
  );
  const [dateRanges, setDateRanges] = useState<Record<string, any>>({});

  const toggleSectionExpand = useCallback(
    (sectionKey: string) => {
      if (!isDesktop) {
        // رفتار accordion در موبایل: فقط یکی باز باشد
        setExpandedSections((prev) => {
          const isCurrentlyOpen = !!prev[sectionKey];
          if (isCurrentlyOpen) {
            // اگر همین section باز بود، ببند
            return { ...prev, [sectionKey]: false };
          } else {
            // همه را ببند و فقط این را باز کن
            const allClosed: Record<string, boolean> = {};
            sections.forEach((s) => {
              allClosed[s.key] = false;
            });
            return { ...allClosed, [sectionKey]: true };
          }
        });
      } else {
        // دسکتاپ: toggle معمولی
        setExpandedSections((prev) => ({
          ...prev,
          [sectionKey]: !prev[sectionKey],
        }));
      }
    },
    [isDesktop, sections],
  );

  // در موبایل محتوای section فقط وقتی نمایش داده می‌شود که باز باشد
  const isSectionOpen = useCallback(
    (sectionKey: string) => {
      if (isDesktop) return true; // دسکتاپ همیشه باز
      return !!expandedSections[sectionKey];
    },
    [isDesktop, expandedSections],
  );

  const handleSearchChange = useCallback(
    (sectionKey: string, query: string) => {
      setSearchQueries((prev) => ({
        ...prev,
        [sectionKey]: query,
      }));
      const section = sections.find((s) => s.key === sectionKey);
      section?.onSearchInputChange?.(query);
    },
    [sections],
  );

  const handleDateRangeChange = useCallback(
    (section: FilterSection, dates: any) => {
      setDateRanges((prev) => ({
        ...prev,
        [section.key]: dates,
      }));
      if (dates && dates.length === 2) {
        const time1 = new Date(dates[0]);
        const time2 = new Date(dates[1]);
        time1.setHours(0, 0, 0, 0);
        time2.setHours(23, 59, 0, 0);
        const startDate = Math.floor(time1.getTime() / 1000).toString();
        const endDate = Math.floor(time2.getTime() / 1000).toString();
        section.onDateRangeChange?.([startDate, endDate]);
      } else {
        section.onDateRangeChange?.(null);
      }
    },
    [],
  );

  const getFilteredOptions = useCallback(
    (section: FilterSection) => {
      const searchQuery = searchQueries[section.key] || "";
      if (!searchQuery) return section.options || [];

      return (
        section.options?.filter((option) =>
          option.label.toLowerCase().includes(searchQuery.toLowerCase()),
        ) || []
      );
    },
    [searchQueries],
  );

  const shouldShowSeeMore = useCallback(
    (section: FilterSection) => {
      return getFilteredOptions(section).length > 5;
    },
    [getFilteredOptions],
  );

  const getVisibleOptions = useCallback(
    (section: FilterSection) => {
      const filteredOptions = getFilteredOptions(section);
      // در موبایل از expandedSections برای "نمایش بیشتر" استفاده نمیکنیم
      // چون accordion جداگانه هندل می‌شه، پس یک state جداگانه نیاز داریم
      // اما چون state مشترک است، در دسکتاپ رفتار قبلی حفظ می‌شه
      if (isDesktop && expandedSections[section.key + "_more"]) {
        return filteredOptions;
      }
      if (!isDesktop) {
        // در موبایل همیشه همه گزینه‌ها نمایش داده می‌شند (بدون "نمایش بیشتر")
        return filteredOptions;
      }
      return filteredOptions.slice(0, 5);
    },
    [isDesktop, expandedSections, getFilteredOptions],
  );

  const toggleSeeMore = useCallback((sectionKey: string) => {
    setExpandedSections((prev) => ({
      ...prev,
      [sectionKey + "_more"]: !prev[sectionKey + "_more"],
    }));
  }, []);

  const getSelectedOptionsLabels = useCallback((section: FilterSection) => {
    if (
      section.inputType === "text" ||
      section.inputType === "dateRange" ||
      !section.options
    )
      return [];
    return section.options
      .filter((option) => section.selectedOptions?.includes(option.id))
      .map((option) => ({
        id: option.id,
        label: option.displayLabel || option.label,
      }));
  }, []);

  const hasAnySelectedFilters = useCallback(() => {
    return sections.some(
      (section) =>
        (section.selectedOptions &&
          (section.inputType === "text" || section.inputType === "dateRange"
            ? section.selectedOptions[0]
            : section.selectedOptions.length > 0)) ||
        (section.inputType === "dateRange" &&
          dateRanges[section.key]?.length === 2),
    );
  }, [sections, dateRanges]);

  const handleOptionSelect = useCallback(
    (section: FilterSection, optionId: string, remove = false) => {
      if (remove && section.singleSelect && section.onOptionSelect) {
        section.onOptionSelect("");
      } else {
        section.onOptionSelect?.(optionId);
      }
    },
    [],
  );

  const handleTextChange = useCallback(
    (section: FilterSection, value: string) => {
      section.onTextChange?.(value);
    },
    [],
  );

  const formatDateRangeLabel = (dates: any) => {
    if (!dates || dates.length !== 2) return "";
    return `${dates[0].format("YYYY/MM/DD")} - ${dates[1].format("YYYY/MM/DD")}`;
  };

  return (
    <div
      className={`${isDesktop ? "" : "h-full"} bg-white ${
        isDesktop ? "" : "z-50 fixed lg:relative inset-0"
      } overflow-hidden flex flex-col text-sm lg:rounded-2xl`}
    >
      {!isDesktop && (
        <div className="bg-white">
          <div className="flex justify-between items-center p-4 pt-20 lg:pt-4">
            <div className="flex-1 ">
              <h2 className="text-lg font-medium  ">{title}</h2>
            </div>
            <button onClick={onClose} aria-label="بستن">
              <RemoveFilter />
            </button>
          </div>
        </div>
      )}

      <div
        className={`${isDesktop ? "" : "flex-1"} overflow-y-auto  ${!isDesktop ? "pb-20" : ""}`}
      >
        <div className={`${isDesktop ? "border rounded-2xl" : ""} `}>
          <div>
            {isDesktop && showTabs && (
              <FilterTabs
                tabs={tabs}
                activeTab={activeTab}
                onTabChange={onTabChange}
                className="border-b border-gray-200"
              />
            )}

            <div
              className={`flex justify-between items-center ${
                isDesktop && hasAnySelectedFilters() ? " " : "border-b"
              }`}
            >
              {isDesktop && (
                <h2 className="text-lg mx-4 my-6 font-medium text-Content-Primary font-medium">
                  {title}
                </h2>
              )}
              {isDesktop && hasAnySelectedFilters() && (
                <button
                  onClick={onResetAll}
                  className="text-Primary-6 text-xs p-4 font-semibold cursor-pointer"
                >
                  بازنشانی
                </button>
              )}
            </div>
          </div>

          {isDesktop && hasAnySelectedFilters() && (
            <div className="flex flex-wrap gap-2 mb-3 px-4 pb-3 border-b">
              {sections.map((section) => {
                if (
                  section.inputType === "text" &&
                  section.selectedOptions &&
                  section.selectedOptions[0]
                ) {
                  return (
                    <div
                      key={`selected-${section.key}`}
                      className="flex items-center gap-1 px-3 py-1 bg-white text-Generic-Black border border-Generic-Black rounded-full text-xs cursor-pointer"
                      onClick={() => section.onTextChange?.("")}
                    >
                      <span>{section.selectedOptions[0]}</span>
                      <RemoveFilter />
                    </div>
                  );
                } else if (
                  section.inputType === "dateRange" &&
                  dateRanges[section.key]?.length === 2
                ) {
                  return (
                    <div
                      key={`selected-${section.key}`}
                      className="flex items-center gap-1 px-3 py-1 bg-white text-Generic-Black border border-Generic-Black rounded-full text-xs cursor-pointer"
                      onClick={() => {
                        setDateRanges((prev) => ({
                          ...prev,
                          [section.key]: null,
                        }));
                        section.onDateRangeChange?.(null);
                      }}
                    >
                      <span>
                        {formatDateRangeLabel(dateRanges[section.key])}
                      </span>
                      <RemoveFilter />
                    </div>
                  );
                } else if (section.options) {
                  return getSelectedOptionsLabels(section).map((option) => (
                    <div
                      key={`selected-${section.key}-${option.id}`}
                      className="flex items-center gap-[5px] px-[10px] py-2 bg-white text-Generic-Black border border-Generic-Black rounded-full text-sm font-medium cursor-pointer"
                      onClick={() =>
                        handleOptionSelect(section, option.id, true)
                      }
                    >
                      <span>{option.label}</span>
                      <RemoveFilter />
                    </div>
                  ));
                }
                return null;
              })}
            </div>
          )}

          <div className="space-y-6 px-2 pb-0 lg:pb-0">
            {sections.length === 0 ? (
              <div className="text-center py-6 text-Content-Secondary text-base">
                در این بخش فیلتری وجود ندارد.
                <br />
                برای یافتن سریع‌تر نتیجه، از جستجو
                <br />
                یا مرتب‌سازی استفاده کنید.
              </div>
            ) : (
              sections.map((section, index) => (
                <div
                  key={section.key}
                  className={index < sections.length - 1 ? "mb-2" : "mb-4"}
                >
                  {/* هدر section - در موبایل کلیک‌پذیر است */}
                  <h3
                    className={`text-base font-semibold m-3 ${
                      index !== 0 ? "border-t pt-4" : ""
                    } ${!isDesktop ? "flex items-center justify-between cursor-pointer" : ""}`}
                    onClick={() =>
                      !isDesktop && toggleSectionExpand(section.key)
                    }
                  >
                    <span>{section.title}</span>
                    {!isDesktop && (
                      <div
                        className={`transition-transform duration-200 ${
                          isSectionOpen(section.key) ? "rotate-180" : ""
                        }`}
                      >
                        <ArrowDown />
                      </div>
                    )}
                  </h3>

                  {/* محتوای section - در موبایل فقط وقتی باز است نمایش داده می‌شود */}
                  {isSectionOpen(section.key) && (
                    <>
                      {section.inputType === "text" ? (
                        <div className="mb-3 mx-3">
                          <input
                            type="text"
                            placeholder={
                              section.options?.[0]?.label || `کد تخفیف`
                            }
                            className="w-full p-2 border border-gray-300 rounded-lg text-xs h-12"
                            value={section.selectedOptions?.[0] || ""}
                            onChange={(e) =>
                              handleTextChange(section, e.target.value)
                            }
                          />
                        </div>
                      ) : section.inputType === "dateRange" ? (
                        <div className="mb-3 mx-3">
                          <DatePicker
                            range
                            value={dateRanges[section.key] || []}
                            onChange={(dates) =>
                              handleDateRangeChange(section, dates)
                            }
                            calendar={persian}
                            locale={persian_fa}
                            placeholder="انتخاب بازه زمانی"
                            containerClassName="w-full"
                            inputClass="w-full p-2 border border-gray-300 rounded-lg text-xs h-12 cursor-pointer"
                            calendarPosition="bottom-right"
                            className="teal"
                            format="YYYY/MM/DD"
                            render={(value, openCalendar) => {
                              return (
                                <div className="flex gap-2">
                                  <input
                                    value={value?.split("~")[0]?.trim() || ""}
                                    placeholder="از تاریخ"
                                    readOnly
                                    onClick={openCalendar}
                                    className="flex-1 p-2 border border-gray-300 rounded-lg text-xs h-12 cursor-pointer"
                                  />
                                  <input
                                    value={value?.split("~")[1]?.trim() || ""}
                                    placeholder="تا تاریخ"
                                    readOnly
                                    onClick={openCalendar}
                                    className="flex-1 p-2 border border-gray-300 rounded-lg text-xs h-12 cursor-pointer"
                                  />
                                </div>
                              );
                            }}
                          />
                        </div>
                      ) : section.renderType === "buttons" ? (
                        <div className="flex flex-wrap gap-2 mx-3">
                          {section.options?.map((option) => {
                            const isSelected =
                              section.selectedOptions?.includes(option.id);
                            return (
                              <button
                                key={option.id}
                                className={`px-4 py-2 font-medium ${
                                  isSelected
                                    ? "text-[#0FA3B3] border border-[#0FA3B3] rounded-lg"
                                    : "text-[#BFBFBF] rounded-lg border border-[#BFBFBF] bg-white "
                                }`}
                                onClick={() =>
                                  handleOptionSelect(section, option.id)
                                }
                              >
                                {option.label}
                              </button>
                            );
                          })}
                        </div>
                      ) : (
                        <>
                          {section.hasSearch && (
                            <div className="mb-3 mx-3">
                              <input
                                type="text"
                                placeholder={`جستجو ${section.title}`}
                                className="w-full p-2 border border-gray-300 rounded-lg text-xs h-12"
                                value={searchQueries[section.key] || ""}
                                onChange={(e) =>
                                  handleSearchChange(
                                    section.key,
                                    e.target.value,
                                  )
                                }
                              />
                            </div>
                          )}

                          {section.isLoading ? (
                            <div className="flex justify-center my-4">
                              <div className="animate-spin rounded-full h-5 w-5 border-t-2 border-b-2 border-Primary-6"></div>
                            </div>
                          ) : getFilteredOptions(section).length > 0 ? (
                            <div className="space-y-2">
                              {getVisibleOptions(section).map((option) => {
                                const isSelected =
                                  section.selectedOptions?.includes(option.id);
                                return (
                                  <div
                                    key={option.id}
                                    className="flex items-center justify-start p-2 rounded cursor-pointer hover:bg-gray-50 text-xs mx-2"
                                    onClick={() =>
                                      handleOptionSelect(section, option.id)
                                    }
                                  >
                                    <div
                                      className={`h-4 w-4 ${
                                        section.singleSelect
                                          ? "rounded-full"
                                          : "rounded"
                                      } border flex items-center justify-center ${
                                        isSelected
                                          ? "bg-Primary-1 border-Primary-6"
                                          : ""
                                      }`}
                                    >
                                      {isSelected && (
                                        <svg
                                          xmlns="http://www.w3.org/2000/svg"
                                          className="h-3 w-3 text-Primary-6"
                                          viewBox="0 0 20 20"
                                          fill="currentColor"
                                        >
                                          <path
                                            fillRule="evenodd"
                                            d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                                            clipRule="evenodd"
                                          />
                                        </svg>
                                      )}
                                    </div>
                                    <span className="px-1">{option.label}</span>
                                  </div>
                                );
                              })}

                              {/* "نمایش بیشتر" فقط در دسکتاپ */}
                              {isDesktop && shouldShowSeeMore(section) && (
                                <button
                                  onClick={() => toggleSeeMore(section.key)}
                                  className="text-Primary-6 mt-2 w-full text-center"
                                >
                                  <div className="flex items-center justify-center gap-1 cursor-pointer text-md">
                                    {expandedSections[section.key + "_more"]
                                      ? "نمایش کمتر"
                                      : "نمایش بیشتر"}
                                    <div
                                      className={`transition-transform duration-200 ${
                                        expandedSections[section.key + "_more"]
                                          ? "transform rotate-180"
                                          : ""
                                      }`}
                                    >
                                      <ArrowDown />
                                    </div>
                                  </div>
                                </button>
                              )}
                            </div>
                          ) : (
                            <div className="text-center py-2 text-gray-500 text-xs">
                              هیچ موردی یافت نشد
                            </div>
                          )}
                        </>
                      )}
                    </>
                  )}
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {!isDesktop && (
        <div className="fixed lg:relative bottom-0 lg:bottom-0 left-0 right-0 px-6 py-2 bg-white border-t flex gap-3 z-10">
          <div className="absolute top-0 left-0 right-0 flex justify-between px-6"></div>
          <button
            onClick={onClose}
            className="flex-1 bg-Primary-6 text-white py-2.5 rounded-lg font-medium text-base"
          >
            مشاهده نتایج
          </button>
          <button
            onClick={() => {
              onResetAll();
              setDateRanges({});
              onClose();
            }}
            className="flex-1 bg-white border border-Primary-6 text-Primary-6 py-2.5 rounded-lg font-medium text-base"
          >
            بازنشانی
          </button>
        </div>
      )}
    </div>
  );
};

export default CourseFilters;
