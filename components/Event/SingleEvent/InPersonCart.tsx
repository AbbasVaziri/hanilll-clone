"use client";

import LocationEventIcon from "@/components/icons/LocationEventIcon";
import SelectableMap from "@/components/Event/CreateEvent/SelectableMap";
import { AddressT } from "@/types/event";
import React from "react";

function hasValidCoords(item: AddressT) {
  return (
    typeof item.lat === "number" &&
    typeof item.long === "number" &&
    Number.isFinite(item.lat) &&
    Number.isFinite(item.long)
  );
}

const InPersonCart = ({ address }: { address?: AddressT[] }) => {
  return (
    <>
      {address?.map((item, index) => {
        if (!item?.mainAddress) return null;

        const regionLine = [item.city, item.province]
          .filter(Boolean)
          .join("، ");

        return (
          <div key={index} className="flex flex-col gap-4">
            <div className="text-title-Secondary font-bold text-[16px]">
              <div className="flex gap-2 items-center">
                <LocationEventIcon />
                <span className="text-[16px] font-normal">
                  {item?.locationTitle}
                </span>
              </div>
              {/* {regionLine ? (
                <p className="text-[12px] font-normal pr-[73px] text-balance mt-2 text-content-grayDark">
                  {regionLine}
                </p>
              ) : null} */}
              <p className="text-[12px] font-normal  text-balance mt-2">
                {item?.detail}
              </p>
            </div>
            {hasValidCoords(item) ? (
              <SelectableMap
                readOnly
                directionsOnMapClick
                initialPosition={[item.lat, item.long]}
                zoom={15}
                className="h-[200px] min-h-[180px]"
              />
            ) : null}
          </div>
        );
      })}
    </>
  );
};

export default InPersonCart;
