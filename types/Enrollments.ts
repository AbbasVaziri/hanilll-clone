export interface EnrollmentsData {
  status: string;
  total: number;
  totalPages: number;
  results: number;
  data: Data;
}

export interface Data {
  enrollments: Enrollment[];
}

export interface Enrollment {
  _id: string;
  userID: UserID | string;
  courseID: CourseID;
  status: string;
  payment: Payment;
  progress: number;
  enrollmentDate: number;
  lastAccessedAt: null;
}

export interface CourseID {
  _id: string;
  title: string;
  categoryID: string;
  tagsID: string[];
  imageUrl: null;
  video: null;
  description: string;
  additionalDescription: string;
  whatLearnersLearn: string[];
  prerequisiteCourses: any[];
  hasPrerequisite: boolean;
  prerequisiteText: string;
  isFree: boolean;
  price: number;
  frequentlyAskedQuestions: any[];
  attachments: Attachment[];
  instructorID: InstructorID;
  numberOfParticipants: number;
  status: string;
  avgRate: number;
  rateCount: number;
  step: number;
  discountType: string;
  discountValue: number;
  discountedPrice: number;
  discountReason: string;
  discountExpiryDate: null;
  hasDiscount: boolean;
  discountSource: string;
  createdDate: number;
  updatedAt: number;
  __v: number;
  commentCount: number;
  slug: string;
}

export interface Attachment {
  fileName: string;
  fileUrl: string;
  fileType: string;
  _id: string;
}

export interface InstructorID {
  _id: string;
  userID: string;
  imageUrl: string;
  username: string;
  expertise: string;
  tagsID: string[];
  bio: string;
  displayName: string;
  video: string;
  avgRate: number;
  rateCount: number;
  __v: number;
  numberOfCourses: number;
}

export interface Payment {
  amount: number;
  isPaid: boolean;
  currency: string;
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
  InstructorID: string;
  __v: number;
  totalCourses: number;
  createdAt: number;
}
