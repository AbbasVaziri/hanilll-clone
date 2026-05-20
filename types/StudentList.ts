export const SORT_OPTIONS = {
  NEWEST: "newest",
  PROGRESS: "progress",
  ENROLLMENT_DATE: "enrollmentDate",
} as const;

export const SORT_OPTIONS_EVENT = {
  AGE: "age",
  ENROLLMENT_DATE: "enrollmentDate",
} as const;

export const MARITAL_STATUS = {
  SINGLE: "single",
  MARRIED: "married",
} as const;

export interface Props {
  courseId?: string;
}

export interface FilterState {
  cities: string[];
  maritalStatus: string | null;
  discountCode: string;
  dateRange?: [string, string] | null;
}

export type SortOption = (typeof SORT_OPTIONS)[keyof typeof SORT_OPTIONS];
export type SortOptionEvent =
  (typeof SORT_OPTIONS_EVENT)[keyof typeof SORT_OPTIONS_EVENT];
