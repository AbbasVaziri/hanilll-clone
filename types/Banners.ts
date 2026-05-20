export type Banner = {
  _id: string;
  imageUrl: string;
  priority: number;
  destinationUrl: string;
  isActive: boolean;
  createdAt: string; // ISO date string
  updatedAt: string; // ISO date string
  __v: number;
};

export type BannerApiRes = {
  status: string; // e.g. "success"
  total: number;
  results: number;
  data: {
    banners: Banner[];
  };
};

export type HeroImagesState = {
  firstBanner: Banner | null;
  secondBanner: Banner | null;
  sliderBanners: Banner[];
};
