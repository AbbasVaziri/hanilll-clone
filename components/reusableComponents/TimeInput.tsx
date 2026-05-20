import { useEffect } from "react";
import { useController, UseControllerProps } from "react-hook-form";
import DatePicker from "react-multi-date-picker";
import TimePicker from "react-multi-date-picker/plugins/time_picker";
import DateObject from "react-date-object";

interface TimeInputProps {
  className?: string;
  inputProps: UseControllerProps;
  labelClassName?: string;
  label?: string;
  fieldClassName?: string;
  position?: string;
  /** Optional initial value (e.g. "HH:mm" string or DateObject) used only to seed the field once */
  initialValue?: unknown;
}

export default function TimeInput({
  className,
  label,
  labelClassName,
  inputProps,
  fieldClassName,
  position = "bottom-right",
  initialValue,
}: TimeInputProps) {
  const { field, formState } = useController(inputProps);

  const normalizeToDateObject = (value: unknown): DateObject | undefined => {
    if (value === undefined || value === null || value === "") {
      return undefined;
    }

    if (value instanceof DateObject) {
      return value;
    }

    if (value instanceof Date) {
      return new DateObject({ date: value });
    }

    if (typeof value === "string") {
      const trimmed = value.trim();

      // "HH:mm"
      if (/^\d{1,2}:\d{2}$/.test(trimmed)) {
        const [h, m] = trimmed.split(":").map(Number);
        return new DateObject().set({
          hour: Number.isFinite(h) ? h : 0,
          minute: Number.isFinite(m) ? m : 0,
          second: 0,
        });
      }
    }

    if (typeof value === "number") {
      const timestamp = value.toString().length === 10 ? value * 1000 : value;
      return new DateObject({ date: new Date(timestamp) });
    }

    return undefined;
  };

  const pickerValue =
    normalizeToDateObject(field.value) ?? normalizeToDateObject(initialValue);

  // Seed the field once from pickerValue, without fighting user changes
  useEffect(() => {
    const hasValue =
      field.value !== undefined && field.value !== null && field.value !== "";

    if (!hasValue && pickerValue) {
      field.onChange(pickerValue);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pickerValue]);

  return (
    <div className={`flex flex-col ${className}`}>
      {!!label && <label className={`${labelClassName}`}>{label}</label>}
      <DatePicker
        value={pickerValue}
        onChange={field.onChange}
        name={field.name}
        disableDayPicker
        calendarPosition={position}
        format="HH:mm"
        plugins={[
          <TimePicker key={0} hideSeconds className="w-5 !min-w-[130px]" />,
        ]}
        render={(value, open) => {
          return (
            <button
              type="button"
              onClick={open}
              className={`border rounded-md p-2 flex justify-between items-center w-full max-w-full text-sm mt-2 h-10 ${fieldClassName}`}
            >
              {value ? (
                <p className="m-auto">{value}</p>
              ) : (
                <p className="text-Neutral-6 m-auto">00:00</p>
              )}
            </button>
          );
        }}
      />
      {formState.errors?.[field?.name] && (
        <p className="mt-1 text-xs text-red-600">
          {formState.errors?.[field?.name]?.message as string}
        </p>
      )}
    </div>
  );
}
