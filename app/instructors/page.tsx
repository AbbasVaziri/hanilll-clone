import InstructorsPage from "@/components/AllInstructor/InstructorsPage";
import React, { Suspense } from "react";

function page() {
  return (
    <Suspense>
      <InstructorsPage />
    </Suspense>
  );
}
export default page;
