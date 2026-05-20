import React, { ChangeEvent } from "react";
import { Input } from "@/components/ui/input";
import {
  EDUCATION_OPTIONS,
  GENDER_OPTIONS,
  MARITAL_STATUS_OPTIONS,
} from "@/components/pages/profile/constants/formConstants";
import DropdownIcon from "@/components/icons/DropdownIcon";

interface PersonalInfoFieldsProps {
  education: string;
  gender: "" | 0 | 1;
  maritalStatus: "" | 0 | 1;
  numberOfChildren: number;
  referrerIdentificationCode: string;
  onInputChange: (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => void;
  onGenderChange: (gender: "" | 0 | 1) => void;
  onMaritalStatusChange: (status: "" | 0 | 1) => void;
}

const PersonalInfoFields: React.FC<PersonalInfoFieldsProps> = ({
  education,
  gender,
  maritalStatus,
  numberOfChildren,
  referrerIdentificationCode,
  onInputChange,
  onGenderChange,
  onMaritalStatusChange,
}) => {
  const inputClassName =
    "w-full h-[48px] rounded-md border border-gray-300 px-3 text-right";
  const selectStyles =
    "appearance-none [&>option]:py-2 [&>option]:px-2 [&>option:hover]:bg-gray-100";
  const dropdownIconStyles =
    "absolute left-3 top-1/2 transform -translate-y-1/2";

  return (
    <>
      <div className="mb-6">
        <label className="text-right block text-xs font-medium mb-2">
          تحصیلات
        </label>
        <div className="relative">
          <select
            name="education"
            value={education}
            onChange={onInputChange}
            className={`${inputClassName} ${selectStyles}`}
          >
            {EDUCATION_OPTIONS.map((option) => (
              <option
                key={option.value}
                value={option.value}
                disabled={option.disabled}
              >
                {option.label}
              </option>
            ))}
          </select>
          <div className={dropdownIconStyles}>
            <DropdownIcon />
          </div>
        </div>
      </div>

      <div className="mb-6">
        <label className="text-right block text-xs font-medium mb-2">
          جنسیت
        </label>
        <div className="relative inline-block w-full">
          <select
            name="gender"
            value={gender}
            onChange={(e) => {
              onGenderChange(
                e.target.value === "" ? "" : (Number(e.target.value) as 0 | 1),
              );
            }}
            className={`${inputClassName} ${selectStyles}`}
          >
            {GENDER_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          <div className={dropdownIconStyles}>
            <DropdownIcon />
          </div>
        </div>
      </div>

      {/* Marital Status */}
      <div className="mb-6">
        <label className="text-right block text-xs font-medium mb-2">
          وضعیت تأهل
        </label>
        <div className="relative inline-block w-full">
          <select
            name="maritalStatus"
            value={maritalStatus}
            onChange={(e) => {
              onMaritalStatusChange(
                e.target.value === "" ? "" : (Number(e.target.value) as 0 | 1),
              );
            }}
            className={`${inputClassName} ${selectStyles}`}
          >
            {MARITAL_STATUS_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          <div className={dropdownIconStyles}>
            <DropdownIcon />
          </div>
        </div>
      </div>

      {/* Number of Children */}
      <div className="mb-6">
        <label className="text-right block text-xs font-medium mb-2">
          تعداد فرزند
        </label>
        <Input
          name="numberOfChildren"
          value={numberOfChildren}
          onChange={onInputChange}
          className={inputClassName}
          type="number"
          min="0"
        />
      </div>

      {/* Referrer Code */}
      {/* <div className="mb-6">
        <label className="text-right block text-xs font-medium mb-2">
          کد معرف
        </label>
        <Input
          name="referrerIdentificationCode"
          value={referrerIdentificationCode}
          onChange={onInputChange}
          className={inputClassName}
        />
      </div> */}
    </>
  );
};

export default PersonalInfoFields;
