import ProtectedRoute from "@/components/Auth/ProtectedRoute";
import CreateCoursePage from "@/components/Course/CreateCourse";

export default function Page() {
  return (
    <div>
      <ProtectedRoute>
        <CreateCoursePage />
      </ProtectedRoute>
    </div>
  );
}
