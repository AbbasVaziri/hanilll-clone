"use client";

import React from "react";
import { Control } from "react-hook-form";

import ButtonForm from "@/components/reusableComponents/Button";
import DateInput from "@/components/reusableComponents/DateInput";
import { FormInput } from "@/components/reusableComponents/Input";
import SelectForm from "@/components/reusableComponents/Select";
import TextareaForm from "@/components/reusableComponents/Textarea";
import TimeInput from "@/components/reusableComponents/TimeInput";
import Plus2 from "@/components/icons/Events/Plus2";
import { EventSession } from "@/types/event";
import { asControlFieldValues } from "./formUtils";
import { EventAddress, SessionData } from "./types";
import { useSelector } from "react-redux";

interface SessionFormProps {
  formId: string;
  control: Control<SessionData>;
  onSubmit: (event?: React.BaseSyntheticEvent) => void;
  editingSession: EventSession | null;
  formatTimeValue: (value: unknown) => string;
  holdingType: "inPerson" | "online";
  platformOptions: string[];
  platformTitle: string;
  onPlatformTitleChange: (value: string) => void;
  addresses: EventAddress[];
  selectedAddressId?: string;
  onSelectAddress: (value: string, address: EventAddress) => void;
  onAddAddress: () => void;
}

function SessionForm({
  formId,
  control,
  onSubmit,
  editingSession,
  formatTimeValue,
  holdingType,
  platformOptions,
  platformTitle,
  onPlatformTitleChange,
  addresses,
  selectedAddressId,
  onSelectAddress,
  onAddAddress,
}: SessionFormProps) {
  const { startTime: minDate, finishTime: maxDate } = useSelector(
    (state: any) => state.createEvent,
  );
  return (
    <form
      id={formId}
      onSubmit={onSubmit}
      className="space-y-5 px-4 lg:px-0  lg: pb-4"
    >
      <div className="pt-6">
        <FormInput
          label="عنوان جلسه"
          placeholder="عنوان جلسه"
          inputProps={{
            control: asControlFieldValues(control),
            name: "title",
          }}
          isLength={true}
          maxLength={60}
        />
      </div>

      <TextareaForm
        label="توضیحات"
        placeholder=" "
        inputProps={{
          control: asControlFieldValues(control),
          name: "description",
        }}
        className="min-h-[100px] w-full border rounded-lg p-4"
        isLength={true}
        maxLength={500}
      />

      <DateInput
        inputProps={{
          control: asControlFieldValues(control),
          name: "startDate",
        }}
        label="تاریخ جلسه"
        placeholder=" تاریخ جلسه"
        className=""
        fieldClassName="h-12"
        minDate={minDate * 1000}
        maxDate={maxDate * 1000}
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="col-span-1">
          <TimeInput
            label="ساعت شروع"
            inputProps={{
              control: asControlFieldValues(control),
              name: "startTime",
            }}
            initialValue={
              editingSession
                ? formatTimeValue(editingSession.startTime)
                : undefined
            }
          />
        </div>
        <div className="col-span-1">
          <TimeInput
            label="ساعت پایان"
            inputProps={{
              control: asControlFieldValues(control),
              name: "endTime",
            }}
            initialValue={
              editingSession
                ? formatTimeValue(editingSession.endTime)
                : undefined
            }
          />
        </div>
      </div>

      {holdingType === "online" && (
        <>
          <SelectForm
            title="پلتفرم برگزاری"
            value={platformTitle}
            setValue={onPlatformTitleChange}
            items={platformOptions}
            placeholder="انتخاب کنید"
            isIcon={true}
          />
          {platformTitle !== "هانیل" && (
            <FormInput
              label="لینک پلتفرم"
              placeholder="https://example.com"
              inputProps={{
                control: asControlFieldValues(control),
                name: "platformLink",
                rules: {
                  required: false,
                  validate: (value: string) => {
                    if (!value) return true;

                    if (!value.startsWith("https://")) {
                      return "لینک باید با https:// شروع شود";
                    }

                    try {
                      new URL(value);
                      return true;
                    } catch {
                      return "فرمت لینک معتبر نیست";
                    }
                  },
                },
              }}
              inputMode="url"
            />
          )}
        </>
      )}

      {holdingType === "inPerson" && (
        <>
          <div className="flex items-center justify-between">
            <span className="text-[16px] font-medium"> انتخاب آدرس </span>
          </div>

          <div className="space-y-2">
            {addresses && addresses.length > 0 ? (
              <div className="w-full rounded-lg">
                {addresses.map((address) => {
                  const value =
                    address._id ||
                    address.clientId ||
                    `${address.locationTitle || "بدون عنوان"}-${address.city || ""}-${address.province || ""}-${address.lat ?? "0"}-${address.long ?? "0"}`;
                  const label = `${address.locationTitle || "بدون عنوان"}`;
                  const isChecked = (selectedAddressId || "") === value;
                  const handleSelectAddress = () =>
                    onSelectAddress(value, address);

                  return (
                    <label
                      key={value}
                      className="flex items-center justify-between px-3 py-4 cursor-pointer bg-surface-Secondary mb-2 rounded-lg"
                      onClick={handleSelectAddress}
                    >
                      <input
                        type="radio"
                        name="selectedAddress"
                        className="sr-only"
                        checked={isChecked}
                        onChange={handleSelectAddress}
                      />
                      <div className="flex flex-col gap-2">
                        <div className="flex items-center gap-2">
                          <div
                            className={`h-5 w-5 border rounded-full flex items-center justify-center ml-2 ${
                              isChecked
                                ? "bg-Primary-6 border-Primary-6"
                                : "border-gray-300"
                            }`}
                          >
                            {isChecked && (
                              <div className="h-2.5 w-2.5 bg-white rounded-full" />
                            )}
                          </div>
                          <span className="text-sm text-Generic-Black">
                            {label}
                          </span>
                        </div>
                        <span className="text-xs text-Generic-Gray ">
                          {address.detail}
                        </span>
                      </div>
                    </label>
                  );
                })}
              </div>
            ) : (
              <div className="rounded-lg bg-surface-Secondary px-3 py-4 text-sm text-Generic-Gray">
                هنوز آدرسی ثبت نشده.
              </div>
            )}

            <ButtonForm
              type="border"
              onClick={onAddAddress}
              className="!py-2 !px-2 !gap-1 mb-8"
            >
              <div className="flex items-center gap-1">
                <Plus2 />
                <p>افزودن آدرس جدید</p>
              </div>
            </ButtonForm>
          </div>
        </>
      )}
    </form>
  );
}

export default SessionForm;
