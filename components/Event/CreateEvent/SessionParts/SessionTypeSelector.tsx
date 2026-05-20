"use client";

import React from "react";

interface SessionTypeSelectorProps {
  mode: string | null;
  sessionType: "inPerson" | "online";
  onChange: (value: "inPerson" | "online") => void;
}

const SESSION_OPTIONS = [
  { value: "inPerson", label: "حضوری" },
  { value: "online", label: "آنلاین" },
];

function SessionTypeSelector({
  mode,
  sessionType,
  onChange,
}: SessionTypeSelectorProps) {
  if (mode !== "combined") return null;

  return (
    <div className="flex gap-6 bg-surface-Secondary py-4 px-6 rounded-lg">
      {SESSION_OPTIONS.map((option) => {
        const isSelected = sessionType === option.value;
        const handleSelect = () =>
          onChange(option.value as "inPerson" | "online");

        return (
          <label
            key={option.value}
            className="flex items-center gap-2 cursor-pointer"
            onClick={handleSelect}
          >
            <input
              type="radio"
              name="sessionType"
              value={option.value}
              checked={isSelected}
              onChange={handleSelect}
              className="sr-only"
            />
            <div
              className={`h-5 w-5 border rounded-full flex items-center justify-center ml-2 ${
                isSelected ? "bg-Primary-6 border-Primary-6" : "border-gray-300"
              }`}
            >
              {isSelected && (
                <div className="h-2.5 w-2.5 bg-white rounded-full" />
              )}
            </div>
            <span className="text-sm text-Generic-Black">{option.label}</span>
          </label>
        );
      })}
    </div>
  );
}

export default SessionTypeSelector;
