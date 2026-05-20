"use client";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import UserAccount from "./UserAccount";

const Content = () => {
  const params = useSearchParams();
  const currentTab = params.get("tab") || "profile";

  return (
    <Suspense>
      <div className=" md:p-6 max-w-4xl mx-auto">
        {currentTab === "useraccount" && <UserAccount />}
      </div>
    </Suspense>
  );
};

export default Content;
