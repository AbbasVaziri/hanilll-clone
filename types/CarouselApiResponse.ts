import { Course } from "./course";

export interface EntityID {
  entityType: string;
  entityID: string;
  _id: string;
  details: Course;
}

export interface CategoryID {
  _id: string;
  title: string;
}

export interface Carousel {
  _id: string;
  title: string;
  type: "manual" | "category";
  entityIDs: EntityID[];
  entityType: string;
  priority: number;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
  __v: number;
  categoryID?: CategoryID; // only exists for type=category
}

export interface CarouselResponseData {
  carousels: Carousel[];
}

export interface CarouselApiResponse {
  status: string;
  total: number;
  results: number;
  data: CarouselResponseData;
}
