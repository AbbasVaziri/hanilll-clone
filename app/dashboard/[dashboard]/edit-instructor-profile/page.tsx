import ProtectedRoute from "@/components/Auth/ProtectedRoute";
import EditInstructorProfile from "@/components/DashboardComponents/EditInstructorProfile";
import React from "react";

function page() {
  return (
    <div>
      <ProtectedRoute>
        <EditInstructorProfile />
      </ProtectedRoute>
    </div>
  );
}

export default page;
