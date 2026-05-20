import { FilterOption } from "@/types/event";

export const PRICE_OPTIONS: FilterOption[] = [
  { id: "all", label: "همه قیمت‌ها" },
  { id: "0", label: "رایگان" },
  { id: "999000", label: "تا ۹۹۹،۰۰۰ تومان" },
  { id: "1000000", label: "بالای ۹۹۹،۰۰۰ تومان" },
];

export const HOLD_OPTIONS: FilterOption[] = [
  { id: "all", label: "همه" },
  { id: "online", label: "آنلاین" },
  { id: "inPerson", label: "حضوری" },
  { id: "combined", label: "حضوری و آنلاین" },
];

export const GIFT_COURSE_OPTIONS: FilterOption[] = [
  { id: "all", label: "همه" },
  { id: "true", label: "دارد", displayLabel: "دوره هدیه دارد" },
  { id: "false", label: "ندارد", displayLabel: "دوره هدیه ندارد" },
];

export const TIME_OPTIONS: FilterOption[] = [
  { id: "today", label: "امروز" },
  { id: "tomorrow", label: "فردا" },
  { id: "thisWeek", label: "این هفته" },
  { id: "nextWeek", label: "هفته آینده" },
  { id: "thisMonth", label: "این ماه" },
  { id: "nextMonth", label: "ماه آینده" },
];
