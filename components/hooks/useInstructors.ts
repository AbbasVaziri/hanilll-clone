import { useState, useEffect, useMemo } from "react";
import ApiClient from "@/service/ApiService";

interface Instructor {
  displayName: string;
  _id: string;
  userID: string;
  imageUrl: string;
  username: string;
  expertise: string;
  tagsID: string[];
  bio: string;
  video: string;
}

export const useInstructors = () => {
  const apiClient = useMemo(() => new ApiClient(), []);
  const [instructors, setInstructors] = useState<Instructor[]>([]);
  const [instructorsLoading, setInstructorsLoading] = useState(false);
  const [hasInstructorData, setHasInstructorData] = useState(true);

  const fetchInstructors = async () => {
    try {
      setInstructorsLoading(true);
      const response = await apiClient.get<{
        status: string;
        results: number;
        total: number;
        totalPages: number;
        data: {
          instructors: Instructor[];
        };
      }>("instructors");

      if (response?.data?.data?.instructors) {
        const instructorsData = response.data.data.instructors;
        setInstructors(instructorsData);
        setHasInstructorData(instructorsData.length > 0);
      } else {
        setInstructors([]);
        setHasInstructorData(false);
      }
    } catch (err) {
      setInstructors([]);
      setHasInstructorData(false);
    } finally {
      setInstructorsLoading(false);
    }
  };

  useEffect(() => {
    fetchInstructors();
  }, [apiClient]);

  return {
    instructors,
    instructorsLoading,
    hasInstructorData,
  };
};
