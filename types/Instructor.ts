import { Course } from "./course";

export interface InstructorData {
  status: string;
  data: Data;
}

export interface Data {
  instructor: InstructorClass;
}

export interface Statistics {
  coursesCreated: number;
  commentsReceived: number;
  totalLearners: number;
}

export interface InstructorClass {
  _id: string;
  userID: string;
  imageUrl: string;
  username: string;
  displayName: string;
  expertise: string;
  tagsID: any[];
  bio: string;
  video: string;
  avgRate: number;
  rateCount: number;
  __v: number;
  numberOfCourses: number;
  status: string;
  updatedAt: number;
  createdAt: number;
  userRate: number | undefined;
  statistics: Statistics;
  courses: Course[];
  isBookmarked: boolean;
  likeCount: number;
  isLikeed: boolean;
  totalLearners: number;
  category: string;
  eventsCount: number;
  numberOfEvents: number;
}

// export interface Course {
//   _id: string;
//   title: string;
//   imageUrl: null | string;
//   numberOfParticipants: number;
//   status: Status;
//   avgRate: number;
//   createdDate: number;
//   priority: number;
// }

export enum Status {
  Approve = "approve",
  Hidden = "hidden",
  Pending = "pending",
  Reject = "reject",
}

export interface Statistics {
  coursesCreated: number;
  commentsReceived: number;
  totalLearners: number;
}
