"use client";

import React from "react";
import dynamic from "next/dynamic";

import Modal from "@/components/reusableComponents/Modal";
import SelectForm from "@/components/reusableComponents/Select";
import { Province } from "@/types/Provinces";
import { City } from "@/types/User";
import { LatLngTuple } from "@/types/geo";

const SelectableMap = dynamic(
  () => import("@/components/Event/CreateEvent/SelectableMap"),
  { ssr: false },
);

interface AddAddressModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onCancel: () => void;
  provinces?: Province[];
  cities?: City[];
  newProvince?: string;
  onProvinceChange: (value?: string) => void;
  newCity?: string;
  onCityChange: (value?: string) => void;
  newCities?: City[];
  newLocation: LatLngTuple | null;
  onLocationChange: (value: LatLngTuple | null) => void;
  newLocationTitle: string;
  onLocationTitleChange: (value: string) => void;
  newLocationDetails: string;
  onLocationDetailsChange: (value: string) => void;
  onSubmit: () => void;
  isSaving: boolean;
  formId: string;
  closeOnInteractOutside?: boolean;
}

function AddAddressModal({
  open,
  onOpenChange,
  onCancel,
  provinces,
  cities,
  newProvince,
  onProvinceChange,
  newCity,
  onCityChange,
  newCities,
  newLocation,
  onLocationChange,
  newLocationTitle,
  onLocationTitleChange,
  newLocationDetails,
  onLocationDetailsChange,
  onSubmit,
  isSaving,
  formId,
  closeOnInteractOutside,
}: AddAddressModalProps) {
  return (
    <Modal
      open={open}
      onOpenChange={onOpenChange}
      closeOnInteractOutside={closeOnInteractOutside}
      mode="createEvent"
      title="افزودن آدرس"
      width="2xl"
      height="full"
      className=" max-h-[90vh] overflow-y-auto"
      formId={formId}
      onCancel={onCancel}
      onClick={onSubmit}
      isSubmitting={isSaving}
      zIndex="z-[80]"
    >
      <form
        id={formId}
        onSubmit={(e) => {
          e.preventDefault();
          onSubmit();
        }}
        className="space-y-5"
      >
        <SelectForm
          setValue={onProvinceChange}
          placeholder="استان را انتخاب کنید"
          value={newProvince || ""}
          items={
            provinces?.map((p) => ({
              label: p?.nameFa,
              value: p?._id,
            })) || []
          }
          title="استان"
          isIcon={true}
        />
        <SelectForm
          setValue={onCityChange}
          placeholder="شهر را انتخاب کنید"
          value={newCity || ""}
          items={
            (newCities || cities)?.map((c) => ({
              label: (c as any)?.nameFa,
              value: (c as any)?.nameFa,
            })) || []
          }
          title="شهر"
          isIcon={true}
        />
        <div className="flex flex-col gap-2">
          <label className="text-[14px] text-Generic-Black">آدرس</label>
          <textarea
            className="min-h-[100px] w-full border border-border-Primary rounded-lg p-2"
            placeholder="آدرس خود را اینجا بنویسید...."
            value={newLocationDetails}
            onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) =>
              onLocationDetailsChange(e.target.value)
            }
          />
        </div>
        <div className="flex flex-col gap-2">
          <label className="text-[14px] text-Generic-Black">
            عنوان محل برگزاری
          </label>
          <input
            className="h-12 w-full border border-border-Primary rounded-lg px-3"
            placeholder="مثل: برج میلاد"
            value={newLocationTitle}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
              onLocationTitleChange(e.target.value)
            }
          />
        </div>
        <div className="mt-2">
          <SelectableMap
            initialPosition={newLocation}
            onSelect={onLocationChange}
            zoom={12}
            label={"موقعیت جغرافیایی"}
            className="h-[200px]"
          />
        </div>
      </form>
    </Modal>
  );
}

export default AddAddressModal;
