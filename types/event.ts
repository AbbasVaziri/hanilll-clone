import { User } from "./Auth";
import { Category } from "./Categories";
import { InstructorClass } from "./Instructor";
import { Discount } from "./Shopping";
import { Tag } from "./Tags";
import { UserData, UserDataT } from "./User";

export interface EventInstructor {
  instructorID: InstructorClass;
  commission: number;
}

export interface Event {
  _id: string;
  title: string;
  shortTitle: string;
  metaDescription: string;
  categoryID: Category;
  tagIDs: Tag[];
  imageURL: string;
  description: string;
  startTime: number;
  finishTime: number;
  province: string;
  city: string;
  locationTitle: string;
  instructors: EventInstructor[];
  holdingType: "online" | "inPerson" | "combined";
  hostingPlatform: string;
  numberOfParticipants: number;
  userID: string;
  status: "active" | "soldOut" | "expired";
  releaseStatus?: "approve" | "pending" | "reject" | "draft" | "hidden";
  minimumPrice: number;
  privateRelease: boolean;
  commission: number;
  createdAt: number;
  updatedAt: number;
  slug: string;
  hasGift: boolean;
  address: AddressT[];
  introductionVideo?: string;
  video?: string;
  isBookmarked?: boolean;
  support: SupportT;
  showContactInfo: boolean;
  isEnrolled: boolean;
  remainingTime?: number;
  nextSessionLink?: string;
}

export interface EventsData {
  events: Event[];
}

export interface EventsResponse {
  status: string;
  total: number;
  results: number;
  data: EventsData;
}
export interface EventData {
  event: Event;
}
export interface EventResponse {
  status: string;
  data: EventData;
}

export interface TicketsData {
  tickets: EventTicket[];
}

export interface TicketsResponse {
  status: string;
  total: number;
  results: number;
  data: TicketsData;
}
export interface TicketData {
  ticket: EventTicket;
}
export interface TicketResponse {
  status: string;
  data: TicketData;
}

export interface SessionsData {
  sessions: EventSession[];
}

export interface SessionsResponse {
  status: string;
  total: number;
  results: number;
  data: SessionsData;
}
export interface SessionData {
  session: EventSession;
}
export interface SessionResponse {
  status: string;
  data: SessionData;
}

export interface AddressT {
  province: string;
  city: string;
  locationTitle: string;
  lat: number;
  long: number;
  detail: string;
  mainAddress: boolean;
}

export interface SupportT {
  phoneNumber: string;
  telegram: string;
  whatsapp: string;
  bale: string;
  eita: string;
}

export interface EventSession {
  _id: string;
  holdingType: "online" | "inPerson";
  title: string;
  startTime: number;
  endTime: number;
  eventID: string;
  platformTitle?: string;
  platformLink?: string;
  description: string;
  address?: {
    province: string;
    city: string;
    locationTitle: string;
    detail: string;
    lat: number;
    long: number;
  };
}

export interface EventTicket {
  _id: string;
  count: number;
  remainingCount: number;
  title: string;
  showCapacity: boolean;
  giftCourses: EventCourse[];
  startTime: number;
  finishTime: number;
  price: number;
  description: string;
  eventID: string;
  status: "soldOut" | "expired" | "active";
  discountedPrice: number;
  __v: number;
}

export interface EventCourse {
  _id: string;
  title: string;
  imageUrl: string;
  slug: string;
}

export interface EventEnrolls {
  _id: string;
  enrollmentDate: number;
  eventID: {
    _id: string;
    title: string;
    imageURL: string;
    slug: string;
    startTime: number;
    instructors: {
      instructorID: {
        displayName?: string;
        username?: string;
        imageUrl?: string;
      };
      commission: number;
    }[];
  };
  userID: UserDataT;
  ticketID: EventTicket;
  discountID: Discount;
  status: "active" | "expired" | "soldOut";
  createdAt: number;
  updatedAt: number;
}

export interface EventEnrollsResponse {
  data: {
    eventEnrolls: EventEnrolls[];
  };
}

export type FilterKey =
  | "categoryID"
  | "minimumPrice"
  | "holdingType"
  | "time"
  | "hasGift"
  | "cities";

export interface FilterOption {
  id: string;
  label: string;
  displayLabel?: string;
  city?: string;
  province?: string;
}

export interface FilterState {
  selectedFilters: Record<FilterKey, string | string[]>;
  categories: { _id: string; title: string }[];
  cities: { province: string; city: string }[];
  loadingCategories: boolean;
  error: string | null;
  loadingCities: boolean;
}

export interface FilterSection {
  key: FilterKey;
  title: string;
  options: FilterOption[];
  selectedOptions: string[];
  onOptionSelect: (id: string) => void;
  isLoading?: boolean;
  singleSelect: boolean;
  hasSearch?: boolean;
  onSearchInputChange?: (query: string) => void;
  renderType?: "buttons";
}

export interface Companion {
  _id: string;
  name: string;
  logo?: string;
  link?: string;
  eventID: string;
}

export interface CompanionsApiResponse {
  data: {
    companions: Companion[];
  };
}

export interface EventEnrollsData {
  eventEnrolls: EventEnrolls[];
}

export interface EventEnrollsResponse {
  status: string;
  total?: number;
  results?: number;
  data: EventEnrollsData;
}
