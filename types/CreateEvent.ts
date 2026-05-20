export type Mode = "combined" | "inPerson" | "online";

export interface CreateEventData {
  status: string;
  data: Data;
}

export interface Data {
  event: Event;
}

export interface Event {
  support: Support;
  ticketIds: any[];
  sessionIds: any[];
  releaseStatus: string;
  showContactInfo: boolean;
  _id: string;
  title: string;
  shortTitle: string;
  metaDescription: string;
  categoryID: CategoryID;
  tagIDs: tagID[];
  imageURL: string;
  video: string;
  description: string;
  startTime: number;
  finishTime: number;
  address: Address[];
  instructors: EventInstructorWithCommission[];
  holdingType: string;
  hostingPlatform: string;
  hasGift: boolean;
  numberOfParticipants: number;
  userID: string;
  status: string;
  minimumPrice: number;
  privateRelease: boolean;
  commission: number;
  createdAt: number;
  updatedAt: number;
  slug: string;
  __v: number;
  isEnrolled: boolean;
  isBookmarked: boolean;
  likeCount: number;
  isLikeed: boolean;
}

export interface EventInstructorWithCommission {
  instructorID: InstructorID;
  commission: number;
}

export interface Address {
  province: string;
  city: string;
  locationTitle: string;
  lat: number;
  long: number;
  mainAddress?: boolean;
  detail: string;
  _id?: string;
}

export interface CategoryID {
  _id: string;
  title: string;
}

export interface InstructorID {
  _id: string;
  imageUrl: string;
  expertise: string;
  displayName: string;
}

export interface Support {
  phoneNumber: string;
  telegram: string;
  whatsapp: string;
  bale: string;
  eita: string;
}

interface tagID {
  _id: string;
  title: string;
}

export interface CreateEventStepZero {
  title: string;
  categoryID: string;
  tagIDs: any[];
  imageURL: string;
  video: string;
  holdingType: Mode;
  startTime: number;
  finishTime: number;
  address?: Address[];
  hostingPlatform?: string;
  step: number;
  description?: string;
}
