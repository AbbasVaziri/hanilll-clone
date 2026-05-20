export interface CitiesT {
  status: string;
  total: number;
  data: Data;
}

export interface Data {
  cities: City[];
}

export interface City {
  _id: string;
  nameFa: string;
  nameEn: string;
  provinceID: string;
}
