"use client";

import { Input } from "@/components/ui/input";
import { useController, UseControllerProps } from "react-hook-form";
import { validateUsername, filterPersianChars } from "@/utils/validation";
import { useState, useEffect } from "react";

interface FormInputProps {
  label?: string;
  inputProps: UseControllerProps;
  placeholder?: string;
  isLength?: boolean;
  isLengthShow?: boolean;
  maxLength?: number;
  className?: string;
  type?: "price" | "username" | "numeric";
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  isRedRequirement?: boolean;
  inputMode?:
    | "text"
    | "decimal"
    | "numeric"
    | "tel"
    | "search"
    | "email"
    | "url";
}

export const FormInput = ({
  label,
  inputProps,
  placeholder,
  isLength = false,
  isLengthShow = true,
  maxLength = 60,
  className,
  type,
  onChange,
  isRedRequirement = false,
  inputMode,
  ...props
}: FormInputProps) => {
  const { field, formState } = useController(inputProps);
  const { errors } = formState;
  const [usernameError, setUsernameError] = useState<string>("");

  if (type === "price" && !!field.value && field.value !== "") {
    field.value = field.value.replace(/\B(?=(\d{3})+(?!\d))/g, ",").toString();
  }

  // Validate username when value changes
  useEffect(() => {
    if (type === "username" && field.value) {
      const validation = validateUsername(field.value);
      setUsernameError(validation.isValid ? "" : validation.error || "");
    } else {
      setUsernameError("");
    }
  }, [field.value, type]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value;

    if (type === "price") {
      // For price type, ensure we only accept numeric input
      if (value === "") {
        // Allow empty value - don't convert to 0
        field.onChange("");
      } else {
        // Only allow numeric input for price
        const numericValue = value.replace(/[^0-9]/g, "").toString();
        // Format with commas, but preserve single "0"
        let formattedValue = numericValue;
        if (numericValue.length > 1) {
          // Only strip leading zeros if there are multiple digits
          formattedValue = numericValue.replace(/^0+/, "");
        }
        // Add comma formatting
        formattedValue = formattedValue.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
        const numValue = numericValue === "" ? "" : formattedValue;
        field.onChange(numValue);
      }
    } else if (type === "numeric") {
      // For numeric type, only allow numbers and decimal point
      const numericValue = value.replace(/[^0-9.]/g, "");

      // Prevent multiple decimal points
      const parts = numericValue.split(".");
      const filteredValue =
        parts.length > 2
          ? parts[0] + "." + parts.slice(1).join("")
          : numericValue;

      if (isLength && maxLength && filteredValue.length > maxLength) {
        field.onChange(filteredValue.slice(0, maxLength));
      } else {
        field.onChange(filteredValue);
      }
    } else if (type === "username") {
      // For username type, filter out Persian characters and validate
      const filteredValue = filterPersianChars(value);
      if (filteredValue !== value) {
        // If Persian characters were filtered out, update the input value
        e.target.value = filteredValue;
        value = filteredValue;
      }

      if (isLength && maxLength && value.length > maxLength) {
        value = value.slice(0, maxLength);
      }

      field.onChange(value);
    } else if (inputMode === "decimal" || inputMode === "numeric") {
      // If inputMode is decimal or numeric, filter non-numeric characters
      const numericValue = value.replace(/[^0-9.]/g, "");

      // Prevent multiple decimal points
      const parts = numericValue.split(".");
      const filteredValue =
        parts.length > 2
          ? parts[0] + "." + parts.slice(1).join("")
          : numericValue;

      if (isLength && maxLength && filteredValue.length > maxLength) {
        field.onChange(filteredValue.slice(0, maxLength));
      } else {
        field.onChange(filteredValue);
      }
    } else if (isLength && maxLength && value.length > maxLength) {
      field.onChange(value.slice(0, maxLength));
    } else {
      field.onChange(value);
    }

    if (onChange) onChange(e);
  };

  return (
    <>
      <div className="relative">
        <label htmlFor={field?.name} className="block text-sm font-medium">
          {isRedRequirement ? (
            <p>
              <span>{label}</span>
              <span className="text-content-Negative mr-1 text-[10px]">
                (اجباری)
              </span>
            </p>
          ) : (
            label
          )}
        </label>
        <Input
          type={"text"}
          id={field?.name}
          placeholder={placeholder ?? ""}
          {...field}
          onChange={handleChange}
          maxLength={isLength ? maxLength : undefined}
          inputMode={inputMode}
          {...props}
          className={`border-[color:var(--Neutral-6,#BFBFBF)] mt-2 px-3 py-4 h-12 text-xs ${className ?? ""}`}
        />
        {type === "price" && (
          <div className="text-[color:var(--Neutral-6,#BFBFBF)] bg-background lg:bg-white text-sm font-medium leading-[110%] absolute top-1/2 pt-2 left-2">
            تومان
          </div>
        )}
        {isLengthShow &&
          isLength && ( // add is length show flag
            <div
              className="absolute top-1/2 left-2 opacity-50 text-xs pt-2"
              dir="ltr"
            >
              {field?.value?.length ?? 0} / {maxLength}
            </div>
          )}
      </div>
      {/* Show username validation errors */}
      {type === "username" && usernameError && (
        <p className="mt-1 text-sm text-red-600">{usernameError}</p>
      )}
      {/* Show form validation errors */}
      {errors?.[field?.name] && (
        <p className="mt-1 text-sm text-red-600">
          {errors?.[field?.name]?.message as string}
        </p>
      )}
    </>
  );
};
