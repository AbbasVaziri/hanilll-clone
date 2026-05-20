import Login from "@/components/Auth/Login";
import React, { Suspense } from "react";

function page() {
  return (
    <div>
      <Suspense>
        <Login />
      </Suspense>
    </div>
  );
}

export default page;
