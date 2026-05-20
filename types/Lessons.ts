import { episode } from "./course";

export interface GetAllseasons {
  status: string;
  results: number;
  total: number;
  totalPages: number;
  data: Data;
}

export interface Data {
  seasons: season[];
}

export interface season {
  _id: string;
  title: string;
  order: number;
  courseID: string;
  episodes: episode[];
}
