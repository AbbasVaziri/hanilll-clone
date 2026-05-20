// Import Episode, Season, Course, and other types from course.ts to avoid duplication
import type {
  Episode,
  Season,
  Course,
  Attachment,
  InstructorID,
  ID,
} from "./course";

export type { Episode, Season, Course, Attachment };
export type Instructor = InstructorID;
export type Category = ID;

export interface CourseData {
  course: Course;
  seasons: Season[];
  hasFullAccess: boolean;
}

export interface ChapterData {
  id: number;
  title: string;
  episodes: ChapterEpisode[];
}

export interface ChapterEpisode {
  id: number;
  title: string;
  duration: string;
  attachments?: number;
  exercises?: number;
  seen?: boolean;
}

export interface FileItem {
  fileName: string;
  fileUrl: string;
  fileSize?: number | string;
}

export interface EpisodeDataProps {
  videoUrl: string;
  commentsCount: number;
  title: string;
  category: string;
  publishDate: string;
  duration: string;
  seasonDescription: string;
  learnings: string;
  createdDate: number;
  episodeId: string;
  activeTab: string;
  onShareClick: () => void;
  seasonIdx: number;
  episodeIdx: number;
  navigation: NavigationData;
  courseSlug: string;
}

export interface NavigationData {
  previousEpisodeId: string | null;
  nextEpisodeId: string | null;
}

export interface RecentCourse {
  _id: string;
  title: string;
  slug: string;
  imageUrl?: string;
  instructorID?: Instructor;
  price?: number;
}
