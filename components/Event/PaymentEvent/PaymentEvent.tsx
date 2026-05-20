"use client";
import LoadingComponents from "@/components/Utils/Loading";
import ApiClient from "@/service/ApiService";
import { NextPage } from "next";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import React, { Suspense, useEffect, useState } from "react";
import PaymentResult from "./PaymentResult";
import { CreateEventData } from "@/types/CreateEvent";
import { EventCourse, TicketsResponse } from "@/types/event";

export interface PaymentItem {
  image?: string;
  title?: string;
  instructor?: string;
  price?: number;
  id?: string;
  giftCourses?: EventCourse[];
}

const apiClient = new ApiClient();
const PaymentEvent: NextPage = () => {
  const [order, setOrder] = useState<PaymentItem>();
  const params = useSearchParams();
  const id = params.get("id");
  const authority = params.get("Authority");
  const status = params.get("Status");
  const [isPayment, setIsPayment] = useState<boolean | null>(null);

  const fetchOrder = async () => {
    try {
      const result = await apiClient.get<TicketsResponse>(
        `tickets?eventID=${id}`,
      );
      setOrder((prev) => ({
        ...prev,
        price: result?.data?.data?.tickets?.map((item) =>
          item.discountedPrice ? item.discountedPrice : item.price,
        )[0],
        id: result?.data?.data?.tickets?.map((item) => item?.eventID)[0],
        giftCourses: result?.data?.data?.tickets?.map(
          (item) => item?.giftCourses,
        )[0],
      }));
      if (status !== "NOK") {
        setIsPayment(true);
      }
    } catch (error) {
      setIsPayment(false);
      return error;
    }
  };
  const fetchEvent = async () => {
    try {
      const result = await apiClient.get<CreateEventData>(`events/${id}`);
      setOrder((prev) => ({
        ...prev,
        image: result?.data?.data?.event?.imageURL,
        title: result?.data?.data?.event?.title,
        instructor: result?.data?.data?.event?.instructors
          ?.map((item) => item.instructorID.displayName)
          .join(", "),
      }));
      if (status !== "NOK") {
        setIsPayment(true);
      }
    } catch (error) {
      setIsPayment(false);
      return error;
    }
  };
  useEffect(() => {
    const fetchVerifyOrder = async () => {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}event-payments/verify?status=${status}&authority=${authority}`,
        { method: "GET" },
      );
      if (!response.ok) {
        setIsPayment(false);
        // const params = new URLSearchParams(searchParams.toString());
        // params.delete("Status");
        // params.delete("Authority");
        // const newSearch = params.toString();
        // console.log(newSearch,pathname)
        // router.replace(
        //   newSearch ? `${pathname}?${newSearch}` : pathname || "",
        //   { scroll: false }
        // );
      } else {
        setIsPayment(true);
      }
      fetchOrder();
      fetchEvent();
    };
    if (!!status && !!authority) {
      fetchVerifyOrder();
    } else {
      fetchOrder();
      fetchEvent();
    }
  }, [status, authority]);
  return (
    <Suspense fallback={<LoadingComponents />}>
      <div className="bg-background lg:py-8 min-h-[90vh]">
        {isPayment !== null && (
          <PaymentResult isSuccess={!!isPayment} item={order ?? {}} />
        )}
      </div>
    </Suspense>
  );
};

export default PaymentEvent;
