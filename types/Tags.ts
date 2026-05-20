export interface Tags {
  status: string;
  results: number;
  data: Data;
}

export interface Data {
  tags: Tag[];
}

export interface Tag {
  _id: string;
  title: string;
  type?: string;
}
