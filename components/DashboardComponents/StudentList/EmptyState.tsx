import EmptyStudentList from "@/components/icons/EmptyStudentList";

interface EmptyStateProps {
  hasSelectedCourse: boolean;
  message?: string;
}

const EmptyState = ({ hasSelectedCourse, message }: EmptyStateProps) => (
  <div className="mx-auto my-20 flex flex-col items-center">
    <EmptyStudentList />
    <p className="text-center mt-4">
      {message
        ? message
        : hasSelectedCourse
          ? "این دوره هنوز فراگیری نداشته است."
          : "دوره‌های شما هنوز فراگیری نداشته‌اند."}
    </p>
  </div>
);

export default EmptyState;
