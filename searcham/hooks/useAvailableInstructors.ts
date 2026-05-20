import { useState, useEffect } from "react";
import ApiClient from "@/service/ApiService";

interface Instructor {
  _id: string;
  username: string;
  imageUrl: string;
  displayName: string;
  expertise: string;
  numberOfCourses: number;
  totalLearners: number;
  eventsCount: number;
}

export const useAvailableInstructors = () => {
  const [availableInstructors, setAvailableInstructors] = useState<
    Instructor[]
  >([]);
  const [instructorsLoading, setInstructorsLoading] = useState(false);

  useEffect(() => {
    const fetchAvailableInstructors = async () => {
      try {
        setInstructorsLoading(true);
        const apiClientInstance = new ApiClient();
        const response = await apiClientInstance.get<{
          status: string;
          data: {
            instructors: Instructor[];
          };
        }>("instructors");

        if (response && response.data) {
          const instructors = response.data.data?.instructors || [];
          const normalizedInstructors = instructors.map((instructor: any) => ({
            _id: instructor._id,
            username: instructor.username,
            imageUrl: instructor.imageUrl,
            displayName: instructor.displayName,
            expertise: instructor.expertise,
            numberOfCourses: instructor.numberOfCourses ?? 0,
            totalLearners: instructor.totalLearners ?? 0,
            eventsCount: instructor.eventsCount ?? 0,
          }));
          setAvailableInstructors(normalizedInstructors);
        }
      } catch (err) {
        console.error("Failed to fetch instructors for filter:", err);
      } finally {
        setInstructorsLoading(false);
      }
    };

    fetchAvailableInstructors();
  }, []);

  return { availableInstructors, instructorsLoading };
};
