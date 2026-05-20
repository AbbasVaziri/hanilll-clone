"use client";
import PaymentEvent from "@/components/Event/PaymentEvent/PaymentEvent";
import LoadingComponents from "@/components/Utils/Loading";
import { NextPage } from "next";
import { Suspense } from "react";

const Page: NextPage = ({}) => {
  return (
    <Suspense fallback={<LoadingComponents />}>
      <PaymentEvent />
    </Suspense>
  );
};

export default Page;
