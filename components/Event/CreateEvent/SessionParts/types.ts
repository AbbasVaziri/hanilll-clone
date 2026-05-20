"use client";

import DateObject from "react-date-object";

export interface EventAddress {
  _id?: string;
  clientId?: string;
  province: string;
  city: string;
  locationTitle: string;
  detail: string;
  lat: number;
  long: number;
  mainAddress?: boolean;
}

export interface SessionData {
  title: string;
  description: string;
  startDate: DateObject | null;
  startTime: string;
  endTime: string;
  platformTitle: string;
  platformLink: string;
  locationTitle?: string;
  locationDetails?: string;
}
