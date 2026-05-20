"use client";
import { NextPage } from "next";
import { useEffect, useState } from "react";
import ButtonForm from "./Button";
import RemoveIcon from "../icons/RemoveIcon";

interface Props {
  title?: string;
  placeholder?: string;
  initialInputs?: string[];
  onChange?: (inputs: string[]) => void;
  buttonText?: string;
}

const InputCreateCourse: NextPage<Props> = ({
  title = "آنچه فراگیران می‌آموزند",
  placeholder = "هدف شماره",
  initialInputs = [""],
  onChange,
  buttonText = "افزودن هدف",
}) => {
  const [inputs, setInputs] = useState<string[]>(initialInputs);
  const handleInputChange = (index: number, value: string) => {
    const newInputs = [...inputs];
    newInputs[index] = value;
    setInputs(newInputs);
    onChange?.(newInputs);
  };

  const handleAddInput = () => {
    const newInputs = [...inputs, ""];
    setInputs(newInputs);
    onChange?.(newInputs);
  };

  const handleRemoveInput = (index: number) => {
    if (inputs.length === 1) {
      // Keep at least one empty input
      setInputs([""]);
      onChange?.([""]);
      return;
    }

    const newInputs = inputs.filter((_, i) => i !== index);
    setInputs(newInputs);
    onChange?.(newInputs);
  };

  useEffect(() => {
    if (inputs.length < 1 && initialInputs?.length >= 1) {
      setInputs(initialInputs);
    }
  }, [initialInputs, inputs]);

  return (
    <div className="space-y-4">
      {title && <h3 className="text-base font-semibold">{title}</h3>}

      <div className="space-y-3">
        {inputs?.map((input, index) => (
          <div key={index} className="flex items-center gap-2">
            <div className="relative flex-1">
              <input
                type="text"
                value={input}
                onChange={(e) => handleInputChange(index, e.target.value)}
                placeholder={`${placeholder} ${index + 1}`}
                className="w-full px-4 py-2 border text-Generic-Black text-sm font-normal leading-[110%] rounded-md bg-white focus:outline-none focus:ring-2 focus:ring-Primary-6"
              />
              <button
                type="button"
                onClick={() => handleRemoveInput(index)}
                className="absolute left-2 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 "
              >
                <RemoveIcon />
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="lg:max-w-[340px] mr-auto">
        <ButtonForm
          type="border"
          text={buttonText}
          onClick={handleAddInput}
          className="w-full"
        />
      </div>
    </div>
  );
};

export default InputCreateCourse;
