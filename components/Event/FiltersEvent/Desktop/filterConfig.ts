import { FilterSection, FilterState, FilterKey } from "@/types/event";
import {
  PRICE_OPTIONS,
  HOLD_OPTIONS,
  GIFT_COURSE_OPTIONS,
  TIME_OPTIONS,
} from "./constants";

interface FilterConfigParams {
  selectedFilters: FilterState["selectedFilters"];
  categories: FilterState["categories"];
  cities: FilterState["cities"];
  handleSelect: (key: FilterKey, id: string) => void;
  loadingCategories: boolean;
  loadingCities: boolean;
}

export const createFilterSections = ({
  selectedFilters,
  categories,
  cities,
  handleSelect,
  loadingCategories,
  loadingCities,
}: FilterConfigParams): FilterSection[] => [
  {
    key: "categoryID",
    title: "دسته‌بندی‌ها",
    options: categories.map((cat) => ({
      id: cat._id,
      label: cat.title,
    })),
    selectedOptions: (selectedFilters.categoryID as string[]) || [],
    onOptionSelect: (id) => handleSelect("categoryID", id),
    isLoading: loadingCategories,
    singleSelect: false,
    hasSearch: false,
  },
  {
    key: "minimumPrice",
    title: "قیمت",
    options: PRICE_OPTIONS,
    selectedOptions: selectedFilters.minimumPrice
      ? [selectedFilters.minimumPrice as string]
      : [],
    onOptionSelect: (id) => handleSelect("minimumPrice", id),
    singleSelect: true,
    hasSearch: false,
  },
  {
    key: "holdingType",
    title: "نحوه برگزاری",
    options: HOLD_OPTIONS,
    selectedOptions: selectedFilters.holdingType
      ? [selectedFilters.holdingType as string]
      : [],
    onOptionSelect: (id) => handleSelect("holdingType", id),
    singleSelect: true,
    hasSearch: false,
  },
  {
    key: "time",
    title: "تاریخ برگزاری",
    options: TIME_OPTIONS,
    selectedOptions: selectedFilters.time
      ? [selectedFilters.time as string]
      : [],
    onOptionSelect: (id) => handleSelect("time", id),
    singleSelect: true,
    hasSearch: false,
    renderType: "buttons",
  },
  {
    key: "hasGift",
    title: "دوره هدیه",
    options: GIFT_COURSE_OPTIONS,
    selectedOptions: selectedFilters.hasGift
      ? [selectedFilters.hasGift as string]
      : [],
    onOptionSelect: (id) => handleSelect("hasGift", id),
    singleSelect: true,
    hasSearch: false,
  },
  {
    key: "cities",
    title: "مکان برگزاری",
    options:
      cities?.map((city) => {
        return {
          id: city.city,
          label: city.city,
          displayLabel: `${city.city}`,
          province: city.province,
          city: city.city,
        };
      }) ?? [],
    selectedOptions: (selectedFilters.cities as string[]) || [],
    onOptionSelect: (id) => handleSelect("cities", id),
    isLoading: loadingCities,
    singleSelect: false,
    hasSearch: true,
    onSearchInputChange: undefined,
  },
];
