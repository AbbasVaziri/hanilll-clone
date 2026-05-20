"use client";
import LoadingComponents from "@/components/Utils/Loading";
import { NextPage } from "next";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

const Page: NextPage = ({}) => {
  const router = useRouter();
  useEffect(() => {
    router.push("/dashboard/student");
  }, []);
  return <LoadingComponents />;
};

export default Page;
