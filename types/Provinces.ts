export interface ProvincesT {
  status: string;
  total: number;
  data: Data;
}

export interface Data {
  provinces: Province[];
}

export interface Province {
  _id: string;
  nameFa: string;
  nameEn: string;
  __v: number;
}
