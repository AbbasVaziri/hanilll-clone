"use client";

import React, { useState } from "react";

interface TabsProps {
  chapters: React.ReactNode;
  files: React.ReactNode;
  instructor: React.ReactNode;
  comments: React.ReactNode;
  related: React.ReactNode;
  activeTab: string;
  onTabChange: (tab: string) => void;
}

const tabs = [
  { key: "chapters", label: "سرفصل‌ها" },
  { key: "files", label: "فایل‌ها" },
  { key: "instructor", label: "مربی" },
  { key: "comments", label: "نظرات" },
  { key: "related", label: "دوره‌های مرتبط" },
];

const Tabs: React.FC<TabsProps> = ({
  chapters,
  files,
  instructor,
  comments,
  related,
  activeTab,
  onTabChange,
}) => {
  const renderContent = () => {
    switch (activeTab) {
      case "chapters":
        return chapters;
      case "files":
        return files;
      case "instructor":
        return instructor;
      case "comments":
        return comments;
      case "related":
        return related;
      default:
        return chapters;
    }
  };

  return (
    <div>
      <div className="flex border-b-2 mx-4 pt-4">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            onClick={() => onTabChange(tab.key)}
            className={`px-3 py-2 text-xs cursor-pointer ${
              activeTab === tab.key ? " text-Primary-6" : " text-Neutral-6"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>
      <div>{renderContent()}</div>
    </div>
  );
};

export default Tabs;
