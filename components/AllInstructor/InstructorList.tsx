"use client";
import React, { useState, useEffect } from "react";
import CoachCard from "@/components/AllInstructor/Instructor";
import Pagination from "@/components/reusableComponents/Pagination";
import LoadingComponents from "@/components/Utils/Loading";
import { InstructorClass } from "@/types/Instructor";

const useResponsiveItemsPerPage = () => {
  const [itemsPerPage, setItemsPerPage] = useState(9);

  useEffect(() => {
    const handleResize = () => {
      setItemsPerPage(window.innerWidth < 768 ? 7 : 9);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return itemsPerPage;
};

// type Instructor = Pick<
//   InstructorClass,
//   | "_id"
//   | "username"
//   | "imageUrl"
//   | "displayName"
//   | "expertise"
//   | "numberOfCourses"
//   | "category"
//   | "totalLearners"
// > & {
//   eventsCount: number;
// };

interface InstructorsListProps {
  instructors: InstructorClass[];
  totalItems?: number;
  currentPage?: number;
  onPageChange?: (page: number) => void;
}

export default function InstructorsList({
  instructors,
  totalItems,
  currentPage = 1,
  onPageChange,
}: InstructorsListProps) {
  const itemsPerPage = useResponsiveItemsPerPage();
  const [loading, setLoading] = useState(false);

  const totalCount = totalItems ?? instructors.length;
  const totalPages = Math.ceil(totalCount / itemsPerPage);

  const currentInstructors = instructors;

  const handlePageChange = (page: number) => {
    setLoading(true);
    if (onPageChange) {
      onPageChange(page);
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  useEffect(() => {
    if (loading) {
      const timeout = setTimeout(() => setLoading(false), 100);
      return () => clearTimeout(timeout);
    }
  }, [loading, currentPage]);

  if (loading) return <LoadingComponents />;

  return (
    <>
      <div className="grid max-sm:grid-cols-1 max-xil:grid-cols-2 xil:grid-cols-3  lg:gap-6 gap-4">
        {currentInstructors.length > 0 ? (
          <>
            {currentInstructors.map((coach: any) => (
              <CoachCard
                key={coach._id}
                _id={coach._id}
                imageUrl={coach.imageUrl}
                displayName={coach.displayName}
                username={coach.username}
                expertise={coach.expertise}
                numberOfCourses={coach.numberOfCourses}
                totalLearners={coach.totalLearners}
                numberOfEvents={coach.numberOfEvents}
              />
            ))}
          </>
        ) : (
          <div className="col-span-full text-center text-gray-500">
            مربی‌ای یافت نشد.
          </div>
        )}
      </div>

      {totalPages > 1 && (
        <div className="flex justify-center lg:pt-20 pt-10">
          <Pagination
            totalPages={totalPages}
            currentPage={currentPage}
            onPageChange={handlePageChange}
          />
        </div>
      )}
    </>
  );
}
