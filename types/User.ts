export interface UserData {
  status: string;
  data: Data;
}

export interface Data {
  user: User;
}

export interface User {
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
  InstructorID: InstructorID;
  lastName: string;
  totalCourses: number;
}

export interface InstructorID {
  numberOfCourses: number;
  _id: string;
  userID: string;
  imageUrl: string;
  username: string;
  expertise: string;
  tagsID: string[];
  bio: string;
  video: string;
  avgRate: number;
  rateCount: number;
  __v: number;
}

export interface UserMainData {
  status: string;
  total: number;
  totalPages: number;
  results: number;
  totalAmount: number;
  data: Data;
}

export interface Data {
  enrollments: Enrollment[];
}

export interface InstructorContribution {
  commission: number;
  revenueAmount: number;
}

export interface Enrollment {
  _id: string;
  userID: UserDataT;
  courseID: string;
  discountID: DiscountID;
  status: Status;
  payment: Payment;
  enrollmentDate: number;
  lastAccessedAt: number | null;
  progress: number;
  completedEpisodes?: any[];
  /** قیمت پایه دوره هنگام ثبت‌نام */
  originalPrice?: number;
  /** مبلغ پرداخت‌شده توسط فراگیر */
  amountPaid?: number;
  instructorContribution?: InstructorContribution;
}

export interface DiscountID {
  _id: string;
  code: string;
  title: string;
  creatorID: string;
  discountType: string;
  discountValue: number;
  quantity: number;
  expiryDate: number;
  applicationType: string;
  courseIDs: string[];
  eventIDs: any[];
  categoryIDs: any[];
  userIDs: any[];
  minimumOrderAmount: number;
  allowOnDiscountedItems: boolean;
  isActive: boolean;
  creationDate: number;
  __v: number;
}

export interface Payment {
  amount: number;
  isPaid: boolean;
  currency: Currency;
  paymentDate?: Date | null;
}

export enum Currency {
  Irr = "IRR",
}

export enum Status {
  Completed = "completed",
  Pending = "pending",
}

export enum Role {
  Administrator = "administrator",
  User = "user",
}

export interface UserDataT {
  _id: string;
  phoneNumber: string;
  userName: string;
  name: string;
  lastName: string;
  role: string;
  isInstructor: boolean;
  instructorID: string;
  imageUrl: string;
  email: string;
  city: City;
  nationalCode: string;
  dateOfBirth: number;
  education: string;
  gender: string;
  maritalStatus: number;
  numberOfChildren: number;
  identificationCode: string;
  referrerIdentificationCode: string;
  referralCount: number;
  totalCourses: number;
  totalHours: number;
  totalComments: number;
  googleId: string;
  createdAt: number;
  updatedAt: number;
}

export interface City {
  _id: string;
  nameFa: string;
  nameEn: string;
  provinceID: string;
}
