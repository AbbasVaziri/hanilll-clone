import React, { useEffect, ChangeEvent } from "react";
import { useLocationData } from "@/components/pages/profile/hooks/useLocationData";
import DropdownIcon from "@/components/icons/DropdownIcon";

interface LocationSelectorsProps {
  provinceValue: string;
  cityValue: string;
  onProvinceChange: (provinceId: string) => void;
  onCityChange: (cityId: string) => void;
}

const LocationSelectors: React.FC<LocationSelectorsProps> = ({
  provinceValue,
  cityValue,
  onProvinceChange,
  onCityChange,
}) => {
  const {
    provinces,
    cities,
    loadingProvinces,
    loadingCities,
    fetchCities,
    setCities,
  } = useLocationData();

  const handleProvinceChange = async (e: ChangeEvent<HTMLSelectElement>) => {
    const provinceId = e.target.value;
    onProvinceChange(provinceId);
    onCityChange("");

    if (provinceId) {
      await fetchCities(provinceId);
    } else {
      setCities([]);
    }
  };

  useEffect(() => {
    if (provinceValue) {
      fetchCities(provinceValue);
    } else {
      setCities([]);
    }
  }, [provinceValue]);

  return (
    <>
      <div className="mb-6">
        <label className="text-right block text-xs font-medium mb-2">
          استان
        </label>
        <div className="relative">
          <select
            name="province"
            value={provinceValue}
            onChange={handleProvinceChange}
            className="w-full h-[48px] rounded-md border border-gray-300 px-3 text-right appearance-none [&>option]:py-2 [&>option]:px-2 [&>option:hover]:bg-gray-100"
            disabled={loadingProvinces}
          >
            <option value="" disabled>
              {loadingProvinces ? "در حال بارگذاری..." : "انتخاب استان"}
            </option>
            {provinces.map((province) => (
              <option key={province._id} value={province._id}>
                {province.nameFa}
              </option>
            ))}
          </select>
          <div className="absolute left-3 top-1/2 transform -translate-y-1/2">
            <DropdownIcon />
          </div>
        </div>
      </div>

      <div className="mb-6">
        <label className="text-right block text-xs font-medium mb-2">شهر</label>
        <div className="relative">
          <select
            name="city"
            value={cityValue}
            onChange={(e) => onCityChange(e.target.value)}
            className="w-full h-[48px] rounded-md border border-gray-300 px-3 text-right appearance-none [&>option]:py-2 [&>option]:px-2 [&>option:hover]:bg-gray-100"
            disabled={loadingCities || !provinceValue}
          >
            {!provinceValue ? (
              <option value="" disabled>
                ابتدا استان را انتخاب کنید
              </option>
            ) : loadingCities ? (
              <option value="" disabled>
                در حال بارگذاری...
              </option>
            ) : (
              <option value="" disabled>
                انتخاب شهر
              </option>
            )}
            {cities.map((city) => (
              <option key={city._id} value={city._id}>
                {city.nameFa}
              </option>
            ))}
          </select>
          <div className="absolute left-3 top-1/2 transform -translate-y-1/2">
            <DropdownIcon />
          </div>
        </div>
      </div>
    </>
  );
};

export default LocationSelectors;
