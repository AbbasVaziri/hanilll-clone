import React from "react";

interface TabConfig {
  id: string;
  label: string;
}

interface FilterTabsProps {
  tabs: TabConfig[];
  activeTab?: string;
  onTabChange?: (tabId: string) => void;
  className?: string;
}

const FilterTabs: React.FC<FilterTabsProps> = ({
  tabs,
  activeTab,
  onTabChange,
  className = "",
}) => {
  if (!tabs || tabs.length === 0) {
    return null;
  }

  return (
    <div className={`flex border-b border-gray-200 ${className} bg-background`}>
      {tabs.map((tab) => (
        <button
          key={tab.id}
          onClick={() => onTabChange?.(tab.id)}
          className={`flex-1 px-4 py-4 text-xs font-sm transition-colors cursor-pointer ${
            activeTab === tab.id
              ? "bg-Primary-6 text-white"
              : "bg-gray-100 text-gray-400 "
          } ${tab.id === "course" ? "rounded-r-t-lg" : ""} ${
            tab.id === "instructor" ? "rounded-l-t-lg" : ""
          }`}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
};

export default FilterTabs;
