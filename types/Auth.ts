import { InstructorClass as Instructor } from "./Instructor";

export type AuthStep = "phone" | "verification" | "profile";

export interface User {
  totalHours: number;
  _id: string;
  phoneNumber: string;
  userName: string;
  name: string;
  lastName: string;
  role: string;
  isInstructor: boolean;
  createdAt: number;
  identificationCode: string;
  __v: number;
  InstructorID: string;
  totalCourses: number;
  totalComments: number;
  imageUrl: string;
  instructorID: Instructor;
  unreadMessages: number;
  displayName: string;
}

export interface AuthResponse {
  status: string;
  message?: string;
  token?: string;
  data?: {
    user: User;
  };
}

export interface UserData {
  status: string;
  data: Data;
}

export interface Data {
  user: UserInfo;
}

export interface UserInfo {
  imageUrl: string;
  totalCourses: number;
  totalHours: number;
  totalComments: number;
  totalEvents: number;
  _id: string;
  phoneNumber: string;
  userName: string;
  name: string;
  role: string;
  isInstructor: boolean;
  createdAt: number;
  identificationCode: string;
  __v: number;
  instructorID: InstructorID;
  lastName: string;
  statistics: Statistics;
  unreadMessages: number;
  displayName: string;
}

export interface Statistics {
  totalLearners: number;
  coursesCreated: number;
  commentsReceived: number;
}

export interface InstructorID {
  numberOfCourses: number;
  _id: string;
  userID: string;
  imageUrl: string;
  username: string;
  displayName: string;
  expertise: string;
  tagsID: string[];
  bio: string;
  video: string;
  avgRate: number;
  rateCount: number;
  __v: number;
}

export interface InstructorID {
  _id: string;
  userID: string;
  imageUrl: string;
  username: string;
  expertise: string;
  bio: string;
  video: string;
  avgRate: number;
  rateCount: number;
  __v: number;
  numberOfCourses: number;
  numberOfEvents: number;
  status: string;
  statistics: Statistics;
}

export interface Statistics {
  coursesCreated: number;
  commentsReceived: number;
  totalLearners: number;
}

export interface UserProfileResponse {
  status: string;
  message?: string;
  data?: {
    user: User;
  };
}

export interface OTPRequest {
  phoneNumber: string;
}

export interface OTPVerifyRequest {
  phoneNumber: string;
  otp: number;
}

export interface ProfileUpdateRequest {
  name: string;
  lastName: string;
  referrerIdentificationCode?: string;
}
