import { CreateCourse } from "./CreateCourse";
import { DataFile } from "./UploadFiles";

export interface CourseList {
  status: string;
  total: number;
  totalPages: number;
  results: number;
  data: Data;
}

export interface Data {
  courses: Course[];
  course: DataCourse;
  seasons: Season[];
}

export interface Course {
  rateCount: string;
  _id: string;
  title: string;
  categoryID: ID;
  tagsID: TagsID[];
  imageUrl: string;
  video: string;
  description: string;
  discountExpiryDate: string;
  discountReason: string;
  discountSource: string;
  discountType: string;
  discountValue: number;
  discountedPrice: number;
  hasDiscount: boolean;
  additionalDescription: string;
  whatLearnersLearn: string[];
  prerequisiteCourses: string[];
  prerequisiteText: string;
  isFree: boolean;
  price: number | null;
  frequentlyAskedQuestions: string[];
  attachments: Attachment[];
  instructorID: InstructorID;
  status: string;
  createdDate: Date;
  updatedAt: Date;
  hasPrerequisite: boolean;
  numberOfParticipants: number;
  avgRate: number;
  __v: number;
  totalepisodes: number;
  totalDuration: number;
  totalRates: number;
  totalAttachments: number;
  totalFileSize: number;
  ratingCount: number;
  ratingDistribution: { [key: string]: number };
  slug: string;
  shortTitle: string;
  metaDescription: string;
  //
  category: any;
  //
  commentCount: number;
}

export interface Attachment {
  fileName: string;
  fileUrl: string;
  fileType: string;
  _id: string;
}

export interface Course {
  status: string;
  data: Data;
}

export interface Data {
  course: DataCourse;
  seasons: Season[];
}

export interface DataCourse {
  _id: string;
  title: string;
  categoryID: ID;
  tagsID: TagsID[];
  imageUrl: string;
  video: string;
  description: string;
  discountExpiryDate: string;
  discountReason: string;
  discountSource: string;
  discountType: string;
  discountValue: number;
  discountedPrice: number;
  hasDiscount: boolean;
  additionalDescription: string;
  whatLearnersLearn: string[];
  prerequisiteCourses: Course[];
  prerequisiteText: string;
  isFree: boolean;
  price: number;
  frequentlyAskedQuestions: FrequentlyAskedQuestion[];
  attachments: Attachment[];
  instructorID: InstructorID;
  status: string;
  createdDate: Date;
  updatedAt: Date;
  totalEpisodes: number;
  totalDuration: number;
  totalRates: number;
  totalAttachments: number;
  totalFileSize: number;
  userRate: number;
  isBookmarked: boolean;
  isEnrolled: boolean;
  slug: string;
  __v: number;
  hasFullAccess: boolean;
  step: number;
  hasPendingChanges: boolean;
  pendingChanges: any;
}

export interface DataCourse {
  numberOfParticipants: number;
  avgRate: number;
  _id: string;
  title: string;
  categoryID: ID;
  tagsID: TagsID[];
  imageUrl: string;
  video: string;
  description: string;
  additionalDescription: string;
  whatLearnersLearn: string[];
  prerequisiteCourses: Course[];
  prerequisiteText: string;
  isFree: boolean;
  // price: null;
  frequentlyAskedQuestions: FrequentlyAskedQuestion[];
  attachments: Attachment[];
  instructorID: InstructorID;
  status: string;
  createdDate: Date;
  updatedAt: Date;
  __v: number;
  hasPrerequisite: boolean;
  totalepisodes: number;
  totalDuration: number;
  totalRates: number;
  ratingDistribution: { [key: string]: number };
}

export interface Attachment {
  fileName: string;
  fileUrl: string;
  fileType: string;
  _id: string;
}

export interface FrequentlyAskedQuestion {
  _id: string;
  question: string;
  answer: string;
  __v: number;
}

export interface InstructorID {
  displayName: string;
  avgRate: number;
  _id: string;
  userID: string;
  imageUrl: string;
  username: string;
  expertise: string;
  tagsID: TagsID[];
  bio: string;
  video: string;
  __v: number;
}

export interface TagsID {
  _id: string;
  title: string;
  __v: number;
}

export interface PrerequisiteCourse {
  numberOfParticipants: number;
  avgRate: number;
  _id: string;
  title: string;
  categoryID: string;
  tagsID: string[];
  imageUrl: string;
  video: string;
  description: string;
  additionalDescription: string;
  whatLearnersLearn: string[];
  prerequisiteCourses: DataCourse[];
  prerequisiteText: string;
  isFree: boolean;
  price: number;
  frequentlyAskedQuestions: string[];
  attachments: Attachment[];
  instructorID: InstructorID;
  status: string;
  createdDate: Date;
  updatedAt: Date;
  __v: number;
  hasPrerequisite: boolean;
}

export interface InstructorID {
  avgRate: number;
  _id: string;
  userID: string;
  imageUrl: string;
  username: string;
  expertise: string;
  tagsID: TagsID[];
  bio: string;
  video: string;
  __v: number;
}

export interface TagsID {
  _id: string;
  title: string;
  __v: number;
}

export interface Attachment {
  fileName: string;
  fileUrl: string;
  fileType: string;
  _id: string;
}

export interface ID {
  _id: string;
  title: string;
  __v: number;
}

export interface FrequentlyAskedQuestion {
  _id: string;
  question: string;
  answer: string;
  __v: number;
}

export interface season {
  _id?: string;
  title: string;
  order: number;
  courseID?: string;
  __v?: number;
  episodes: episode[];
}

export interface episode {
  _id?: string;
  seasonID?: string;
  title: string;
  description: string;
  video: string;
  attachments: DataFile[];
  free: boolean;
  videoDuration: number;
  order: number;
  __v?: number;
}

export interface ResponseCreateCourse {
  status: string;
  data: DataResponse;
}

export interface DataResponse {
  course: CreateCourse;
}

export interface Season {
  _id?: string;
  title: string;
  order: number;
  courseID?: string;
  episodes: Episode[];
  __v?: number;
}

export interface Episode {
  _id?: string;
  title: string;
  description: string;
  videoDuration: number;
  free: boolean;
  video: string;
  attachments: DataFile[];
  order: number;
  seasonID?: string;
  __v?: number;
}
