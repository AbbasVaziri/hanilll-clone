export interface GetCategories {
  status: string;
  total: number;
  results: number;
  data: Data;
}

export interface Data {
  categories: Category[];
}

export interface Category {
  _id: string;
  title: string;
  description: string;
  __v: number;
}
