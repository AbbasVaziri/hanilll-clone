import React from "react";
import ProtectedRoute from "@/components/Auth/ProtectedRoute";
import CourseOrder from "@/components/Order/CourseOrder";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "سفارش‌ها | هانیل",
  description: "",
};

function page() {
  return (
    <ProtectedRoute>
      <CourseOrder />
    </ProtectedRoute>
  );
}

export default page;
