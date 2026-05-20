export interface BookmarksData {
  status: string;
  total: number;
  totalPages: number;
  results: number;
  data: Data;
}

export interface Data {
  bookmarks: Bookmark[];
}

export interface Bookmark {
  _id: string;
  userID: UserID;
  courseID: CourseID;
  createdAt: number;
}

export interface CourseID {
  _id: string;
  title: string;
  categoryID: string;
  tagsID: string[];
  imageUrl: string;
  video: string;
  whatLearnersLearn: string[];
  prerequisiteCourses: string[];
  hasPrerequisite: boolean;
  isFree: boolean;
  frequentlyAskedQuestions: string[];
  instructorID: InstructorID;
  numberOfParticipants: number;
  commentCount: number;
  status: string;
  avgRate: number;
  rateCount: number;
  step: number;
  discountType: null | string;
  discountValue: number | null;
  discountReason: null | string;
  discountExpiryDate: number | null;
  hasDiscount: boolean;
  discountSource: null | string;
  attachments: any[];
  createdDate: number;
  updatedAt: number;
  __v: number;
  additionalDescription: string;
  description: string;
  prerequisiteText: string;
  price: number;
  discountedPrice: number;
}

export interface InstructorID {
  numberOfCourses: number;
  status: string;
  _id: string;
  userID: string;
  imageUrl: string;
  username: string;
  expertise: string;
  tagsID: any[];
  bio: string;
  displayName: string;
  video: string;
  avgRate: number;
  rateCount: number;
  __v: number;
}

export interface UserID {
  imageUrl: string;
  totalHours: number;
  totalComments: number;
  _id: string;
  phoneNumber: string;
  userName: string;
  name: string;
  role: string;
  isInstructor: boolean;
  createdAt: number;
  identificationCode: string;
  __v: number;
  lastName: string;
  totalCourses: number;
  referralCount: number;
  instructorID: string;
  updatedAt: number;
}

export interface BookmarkInstructorData {
  status: string;
  total: number;
  totalPages: number;
  results: number;
  data: Data;
}

export interface Data {
  bookmarks: Bookmark[];
}

export interface Bookmark {
  _id: string;
  instructorID: InstructorID;
  createdAt: number;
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
  status: string;
  updatedAt: number;
  createdAt: number;
}
