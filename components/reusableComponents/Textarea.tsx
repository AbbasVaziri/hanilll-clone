"use client";
import { NextPage } from "next";
import { useController, UseControllerProps } from "react-hook-form";
import InfoIcon from "../icons/InfoIcon";

interface FormTextProps {
  label?: string;
  inputProps: UseControllerProps;
  placeholder?: string;
  isLength?: boolean;
  maxLength?: number;
  className?: string;
  isRequirement?: boolean;
}

const TextareaForm: NextPage<FormTextProps> = ({
  label,
  inputProps,
  placeholder,
  isLength = false,
  maxLength = 250,
  isRequirement = false,
  className,
  ...props
}) => {
  const { field, formState } = useController(inputProps);
  const { errors } = formState;

  // Handle input change to limit text length
  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const value = e.target.value;
    if (isLength && maxLength && value.length > maxLength) {
      field.onChange(value.slice(0, maxLength));
    } else {
      field.onChange(value);
    }
  };

  return (
    <>
      <div className="relative flex flex-col gap-2">
        <label
          htmlFor={field?.name}
          className="text-sm font-medium  leading-[110%] flex "
        >
          {label}
          {isRequirement && <div className="flex relative bottom-4"></div>}
        </label>
        <textarea
          placeholder={placeholder}
          {...field}
          onChange={handleChange}
          maxLength={isLength ? maxLength : undefined}
          {...props}
          className={`text-xs font-normal leading-[180%] ${className}`}
        />
        {isLength && (
          <div
            className="absolute bottom-4 left-2 opacity-50 text-xs pt-2 pl-1"
            dir="ltr"
          >
            {field?.value?.length ?? 0} / {maxLength}
          </div>
        )}
      </div>
      {errors?.[field?.name] && (
        <p className="mt-1 text-sm text-red-600">
          {errors?.[field?.name]?.message as string}
        </p>
      )}
    </>
  );
};

export default TextareaForm;
