import React, { ChangeEvent, useRef } from "react";
import { Input } from "@/components/ui/input";
import DatePicker from "react-multi-date-picker";
import persian from "react-date-object/calendars/persian";
import persian_fa from "react-date-object/locales/persian_fa";
import DateObject from "react-date-object";
import CalendarIcon from "@/components/icons/CalendarIcon";

interface BasicInfoFieldsProps {
  phoneNumber: string;
  name: string;
  lastName: string;
  email: string;
  nationalCode: string;
  birthDate: DateObject | null;
  onInputChange: (e: ChangeEvent<HTMLInputElement>) => void;
  onDateChange: (date: DateObject) => void;
  onIdentityVerification: () => void;
}

const BasicInfoFields: React.FC<BasicInfoFieldsProps> = ({
  phoneNumber,
  name,
  lastName,
  email,
  nationalCode,
  birthDate,
  onInputChange,
  onDateChange,
  onIdentityVerification,
}) => {
  const datePickerRef = useRef<any>(null);

  const inputClassName =
    "w-full h-[48px] rounded-md border border-gray-300 px-3 text-right";

  const datePickerCustomStyles = {
    calendar: `
      [&_.rmdp-calendar]:w-full [&_.rmdp-day]:w-10 [&_.rmdp-day]:h-10 [&_.rmdp-day]:leading-10 
      [&_.rmdp-day.rmdp-selected]:bg-Primary-6 [&_.rmdp-day.rmdp-selected]:text-white [&_.rmdp-day.rmdp-selected]:rounded-full 
      [&_.rmdp-day:not(.rmdp-disabled):not(.rmdp-selected):hover]:bg-Primary-6 [&_.rmdp-day:not(.rmdp-disabled):not(.rmdp-selected):hover]:rounded-full
      [&_.rmdp-week-day]:text-gray-900 [&_.rmdp-week-day]:text-sm [&_.rmdp-week-day]:h-10 
      [&_.rmdp-header-values]:text-Primary-6 [&_.rmdp-header-values]:font-semibold 
    `,
  };

  return (
    <>
      <div className="mb-6">
        <label className="text-right block text-xs font-medium mb-2">
          شماره موبایل(الزامی):
        </label>
        <div className="relative">
          <Input
            name="phoneNumber"
            value={phoneNumber}
            className={`${inputClassName} bg-cool-gray-light`}
            readOnly={true}
          />
          {!phoneNumber && (
            <button
              type="button"
              onClick={onIdentityVerification}
              className="absolute left-3 top-1/2 transform -translate-y-1/2 text-Primary-6 font-medium text-sm"
            >
              احراز هویت
            </button>
          )}
        </div>
      </div>

      <div className="mb-6">
        <label className="text-right block text-xs font-medium mb-2">
          نام (الزامی)
        </label>
        <Input
          name="name"
          value={name}
          onChange={onInputChange}
          className={inputClassName}
          required
        />
      </div>

      <div className="mb-6">
        <label className="text-right block text-xs font-medium mb-2">
          نام خانوادگی (الزامی)
        </label>
        <Input
          name="lastName"
          value={lastName}
          onChange={onInputChange}
          className={inputClassName}
          required
        />
      </div>

      <div className="mb-6">
        <label className="text-right block text-xs font-medium mb-2">
          ایمیل:
        </label>
        <Input
          type="email"
          name="email"
          value={email}
          onChange={onInputChange}
          className={inputClassName}
        />
      </div>

      <div className="mb-6">
        <label className="text-right block text-xs font-medium mb-2">
          کد ملی
        </label>
        <Input
          name="nationalCode"
          value={nationalCode}
          onChange={onInputChange}
          className={inputClassName}
        />
      </div>

      <div className="mb-6">
        <label className="text-right block text-xs font-medium mb-2">
          تاریخ تولد
        </label>
        <div className="relative">
          <DatePicker
            ref={datePickerRef}
            value={birthDate}
            onChange={onDateChange}
            calendar={persian}
            locale={persian_fa}
            calendarPosition="bottom-right"
            format="YYYY/MM/DD"
            inputClass={inputClassName}
            className={datePickerCustomStyles.calendar}
            maxDate={new Date()}
            containerClassName="relative w-full"
          />
          <div
            className="absolute left-3 top-1/2 transform -translate-y-1/2 cursor-pointer"
            onClick={() => datePickerRef.current?.openCalendar?.()}
          >
            <CalendarIcon />
          </div>
        </div>
      </div>
    </>
  );
};

export default BasicInfoFields;
