import Payments from "@/components/Order/Payments";
import LoadingComponents from "@/components/Utils/Loading";
import { NextPage } from "next";
import { Suspense } from "react";

import { Metadata } from "next";

export const metadata: Metadata = {
  title: "درگاه پرداخت | هانیل",
  description: "",
};

const Page: NextPage = () => {
  return (
    <Suspense fallback={<LoadingComponents />}>
      <Payments />
    </Suspense>
  );
};

export default Page;
