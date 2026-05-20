export interface Province {
  _id: string;
  nameFa: string;
  nameEn: string;
  __v: number;
}

export interface City {
  _id: string;
  nameFa: string;
  nameEn: string;
  provinceID: string;
}

export interface UserData {
  imageUrl: string;
  userName: string;
  name: string;
  lastName: string;
  phoneNumber: string;
  email: string;
  city: string;
  nationalCode: string;
  dateOfBirth: number;
  education: string;
  province: string;
  gender: "" | 0 | 1; // "" for not selected, 0 for male, 1 for female
  maritalStatus: "" | 0 | 1; // "" for not selected, 0 for single, 1 for married
  numberOfChildren: number;
  referrerIdentificationCode: string;
}

export interface UploadResult {
  fileUrl: string;
  timestamp: string;
  status: string;
}
