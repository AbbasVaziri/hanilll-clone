import { useEffect, useState } from "react";
import { Enrollment, UserMainData } from "@/types/User";
import {
  FilterState,
  MARITAL_STATUS,
  SORT_OPTIONS,
  SortOption,
} from "@/types/StudentList";
import ApiClient from "@/service/ApiService";
import { User } from "@/types/Auth";
import { useToast } from "@/components/hooks/useToast";
import { STUDENTS_PER_PAGE } from "./StudentList";

const apiClient = new ApiClient();

const useStudentData = (
  user: User | null,
  selectedCourse: string,
  filters: FilterState,
  sortOption: SortOption,
  currentPage: number,
) => {
  const [students, setStudents] = useState<Enrollment[]>([]);
  const [totalStudents, setTotalStudents] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const { error: errorToast } = useToast();

  useEffect(() => {
    if (!user?.isInstructor) return;

    const fetchStudents = async () => {
      const queryParams = new URLSearchParams({
        "courseID.instructorID": user.instructorID._id,
        limit: STUDENTS_PER_PAGE.toString(),
        page: currentPage.toString(),
      });

      if (selectedCourse) {
        queryParams.append("courseID", selectedCourse);
      }
      if (filters.cities.length > 0) {
        queryParams.append("userID.city._id", filters.cities.join(","));
      }
      if (filters.maritalStatus) {
        queryParams.append(
          "userID.maritalStatus",
          filters.maritalStatus === MARITAL_STATUS.SINGLE ? "0" : "1",
        );
      }
      if (filters.discountCode) {
        queryParams.append("discountID.code", filters.discountCode);
      }

      // Add sorting
      const sortMap = {
        [SORT_OPTIONS.PROGRESS]: "-progress",
        [SORT_OPTIONS.ENROLLMENT_DATE]: "-createdAt",
        [SORT_OPTIONS.NEWEST]: "-createdAt",
      };
      queryParams.append("sort", sortMap[sortOption]);

      try {
        setIsLoading(true);
        const result = await apiClient.get<UserMainData>(
          `enrollments?${queryParams.toString()}&open[userID]&open[userID.city]&open[discountID]&open[courseID]`,
        );
        setStudents(result?.data?.data?.enrollments || []);
        setTotalStudents(result?.data?.total || 0);
      } catch (error) {
        errorToast(error instanceof Error ? error.message : String(error));
        setStudents([]);
        setTotalStudents(0);
      } finally {
        setIsLoading(false);
      }
    };

    fetchStudents();
  }, [user, selectedCourse, filters, sortOption, currentPage]);

  return { students, totalStudents, isLoading };
};

export default useStudentData;
