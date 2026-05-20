export interface FormData {
  username: string;
  expertise: string;
  aboutme: string;
}

export interface Tag {
  _id: string;
  title: string;
  __v: number;
  type?: string;
}

export interface Course {
  _id: string;
  title: string;
  description: string;
  imageUrl: string;
  price: number;
  status: string;
  priority: number;
}

export interface UploadResultType {
  fileUrl: string;
  timestamp: string;
  status: string;
}

export interface VideoUploadResultType {
  fileUrl: string;
  timestamp: string;
  status: string;
}

export interface ChunkedFileUploadRefType {
  upload?: () => void;
}

export interface InstructorProfileData {
  username: string;
  expertise: string;
  bio: string;
  imageUrl: string;
  tagsID: string[];
  video: string;
}

export interface UserData {
  phoneNumber?: string;
  isInstructor: boolean;
  instructorID?: {
    _id: string;
    username?: string;
    expertise?: string;
    bio?: string;
    imageUrl?: string;
    video?: string;
    tagsID?: any[];
  };
}

export type UploadState = "idle" | "uploading" | "complete" | "error";
export type ErrorType = "size" | "type" | "network" | "general";
