export interface userID {
  _id: string;
  name?: string;
  imageUrl?: string;
  displayName?: string;
  role: string;
}

export interface CourseInstructor {
  _id: string;
  userID: string;
  username?: string;
}

export interface Course {
  _id: string;
  title?: string;
  instructorID: CourseInstructor;
}

export interface Comment {
  _id: string;
  userID: userID;
  isAnonymous: boolean;
  eventID?: string | null;
  courseID: Course;
  text: string;
  createDateTime: number;
  status: "pending" | "approved" | "rejected";
  parentID?: string;
  likeCount?: number;
}

export interface CommentListResponse {
  comments: Comment[];
}
