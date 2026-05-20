export interface FormData {
  username: string;
  expertise: string;
  aboutme: string;
}

export interface Tag {
  _id: string;
  title: string;
  __v: number;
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
