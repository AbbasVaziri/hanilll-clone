"use client";
import ProtectedRoute from "@/components/Auth/ProtectedRoute";
import { NextPage } from "next";
import React, { Suspense } from "react";
import CreateEventContent from "../../../components/Event/CreateEvent/CreateEventContent";
import LoadingComponents from "@/components/Utils/Loading";

const Page: NextPage = ({}) => {
  return (
    <ProtectedRoute>
      <Suspense fallback={<LoadingComponents />}>
        <CreateEventContent />
      </Suspense>
    </ProtectedRoute>
  );
};

export default Page;
