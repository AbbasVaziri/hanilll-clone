import { FrequentlyAskedQuestion, episode, TagsID } from "./course";

export interface FAQ {
  question: string;
  answer: string;
}

interface Attachment {
  fileName: string;
  fileUrl: string;
  fileType: string;
}

// export interface episode {
//   id?: string;
//   title: string;
//   description: string;
//   video: string;
//   duration: number;
//   order: number;
// }

export interface season {
  _id?: string;
  title: string;
  order: number;
  episodes: episode[];
}

export interface CreateCourse {
  _id?: string;
  title: string;
  categoryID: string;
  tagsID: string[] | TagsID[];
  imageUrl: string;
  video: string;
  description: string;
  additionalDescription: string;
  whatLearnersLearn: string[];
  prerequisiteCourses: string[]; // or any[] if it can be other types
  prerequisiteText: string;
  isFree: boolean;
  price: number;
  instructorID: string;
  frequentlyAskedQuestions: FrequentlyAskedQuestion[];
  attachments: Attachment[];
  seasons: season[];
}
