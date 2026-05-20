import React, { useState, useEffect } from "react";

import Close from "@/components/icons/Close";

interface SortOption {
  id: string;
  label: string;
}

interface SortComponentProps {
  options: SortOption[];
  selectedOption: string;
  onOptionSelect: (optionId: string) => void;
  onClose: () => void;
}

const SortComponent: React.FC<SortComponentProps> = ({
  options,
  selectedOption,
  onOptionSelect,
  onClose,
}) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);

    return () => {
      setIsVisible(false);
    };
  }, []);

  return (
    <>
      <div
        className={`fixed inset-0 bg-black z-10 transition-opacity duration-300 ${
          isVisible ? "opacity-50" : "opacity-0"
        }`}
        onClick={onClose}
      />

      <div
        className={`fixed bottom-15 left-0 right-0 bg-white rounded-t-lg z-51  transition-transform duration-300 mb-[-50px] ${
          isVisible ? "translate-y-0" : "translate-y-full"
        }`}
      >
        <div className="px-4 pt-4">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-medium ">مرتب سازی بر اساس</h3>
            <button onClick={onClose}>
              <Close />
            </button>
          </div>
        </div>
        <div className="border-b border-gray-200"></div>
        <div className="px-4">
          <div className="space-y-0 max-h-80 overflow-y-auto">
            {options.map((option) => (
              <div
                key={option.id}
                className="flex items-center cursor-pointer hover:bg-gray-50 p-3 rounded"
                onClick={() => {
                  onOptionSelect(option.id);
                  onClose();
                }}
              >
                <div
                  className={`h-5 w-5 border rounded-full flex items-center justify-center ml-2 ${
                    selectedOption === option.id
                      ? "bg-Primary-6 border-Primary-6"
                      : "border-gray-300"
                  }`}
                >
                  {selectedOption === option.id && (
                    <div className="h-2.5 w-2.5 bg-white rounded-full" />
                  )}
                </div>
                <span>{option.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default SortComponent;
