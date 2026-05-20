"use client";
import DatePicker, { Value } from "react-multi-date-picker";
import persian from "react-date-object/calendars/persian";
import persian_fa from "react-date-object/locales/persian_fa";
import Calender from "../icons/Calender";
import {
  Control,
  FieldValues,
  InputValidationRules,
  Path,
  RegisterOptions,
  useController,
  UseControllerProps,
} from "react-hook-form";

interface DateInputProp<GenericType extends FieldValues> {
  placeholder?: string;
  inputProps: UseControllerProps;
  label?: string;
  className?: string;
  labelClassName?: string;
  fieldClassName?: string;
  position?: string;
  minDate?: number;
  maxDate?: number;
  rules?: Omit<
    RegisterOptions<GenericType, Path<GenericType>>,
    "valueAsNumber" | "valueAsDate" | "setValueAs" | "disabled"
  >;
}

export default function DateInput<GenericType extends FieldValues>({
  placeholder = "باز کردن",
  inputProps,
  label,
  className,
  labelClassName,
  fieldClassName,
  position = "bottom-right",
  minDate,
  maxDate,
}: DateInputProp<GenericType>) {
  const { field, formState } = useController(inputProps);

  return (
    <div className={`${className}`}>
      {!!label && <label className={`${labelClassName}`}>{label}</label>}
      <DatePicker
        containerClassName="w-full"
        calendarPosition={position}
        calendar={persian}
        minDate={minDate || new Date(new Date().setHours(0, 0, 0, 0))}
        maxDate={maxDate}
        locale={persian_fa}
        value={field.value}
        name={field.name}
        onChange={field.onChange}
        render={(value, openCalendar) => {
          return (
            <button
              type="button"
              onClick={openCalendar}
              className={`border rounded-md p-2 flex justify-between items-center w-full max-w-full text-sm mt-2 ${fieldClassName}`}
            >
              <p>{value || placeholder}</p>
              <Calender />
            </button>
          );
        }}
      />
      {/* Show form validation errors */}
      {formState.errors?.[field?.name] && (
        <p className="mt-1 text-xs text-red-600">
          {formState.errors?.[field?.name]?.message as string}
        </p>
      )}
    </div>
  );
}
