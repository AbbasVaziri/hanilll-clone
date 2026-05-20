import ApiClient from "@/service/ApiService";
import { useCallback, useEffect, useState } from "react";
import { useToast } from "@/components/hooks/useToast";
import { STUDENTS_PER_PAGE } from "./StudentListEvents";
import { EventEnrolls, EventEnrollsResponse } from "@/types/event";
import {
  FilterState,
  MARITAL_STATUS,
  SORT_OPTIONS_EVENT,
  SortOptionEvent,
} from "@/types/StudentList";
import { City } from "@/types/User";

const apiClient = new ApiClient();

const useStudentDataEvent = (
  currentPage: number,
  limit: number = STUDENTS_PER_PAGE,
  userId?: string,
  showFiltersPanel: boolean = false,
  eventId?: string,
) => {
  const [students, setStudents] = useState<EventEnrolls[]>([]);
  const [totalStudents, setTotalStudents] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [sortOption, setSortOption] = useState<SortOptionEvent>(
    SORT_OPTIONS_EVENT.ENROLLMENT_DATE,
  );
  const [citySearchQuery, setCitySearchQuery] = useState("");
  const [cities, setCities] = useState<City[]>([]);
  const [isLoadingCities, setIsLoadingCities] = useState(false);
  const [filters, setFilters] = useState<FilterState>({
    cities: [],
    maritalStatus: null,
    discountCode: "",
    dateRange: null,
  });
  const { error: errorToast } = useToast();

  const updateFilter = useCallback((key: keyof FilterState, value: any) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  }, []);

  const resetFilters = useCallback(() => {
    setFilters({
      cities: [],
      maritalStatus: null,
      discountCode: "",
      dateRange: null,
    });
  }, []);

  const handleCitySelect = useCallback(
    (cityId: string) => {
      updateFilter(
        "cities",
        filters.cities.includes(cityId)
          ? filters.cities.filter((id) => id !== cityId)
          : [...filters.cities, cityId],
      );
    },
    [filters.cities, updateFilter],
  );

  const handleMaritalStatusSelect = useCallback(
    (status: string) => {
      updateFilter(
        "maritalStatus",
        filters.maritalStatus === status ? null : status,
      );
    },
    [filters.maritalStatus, updateFilter],
  );

  const handleDateRangeChange = useCallback(
    (dates: [string, string] | null) => {
      updateFilter("dateRange", dates);
    },
    [updateFilter],
  );
  useEffect(() => {
    const fetchStudents = async () => {
      if (!userId) {
        setStudents([]);
        setTotalStudents(0);
        setIsLoading(false);
        return;
      }

      try {
        setIsLoading(true);

        const queryParams = new URLSearchParams({
          page: currentPage.toString(),
          limit: limit.toString(),
        });

        if (eventId) {
          queryParams.append("eventID", eventId);
        }
        if (filters.cities.length > 0) {
          queryParams.append("userID.city", filters.cities.join(","));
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
        if (filters.dateRange) {
          queryParams.append("enrollmentDate[gte]", filters.dateRange[0]);
          queryParams.append("enrollmentDate[lte]", filters.dateRange[1]);
        }

        const result = await apiClient.get<EventEnrollsResponse>(
          `/event-enrolls?open[eventID]&open[userID]&open[userID.city]&open[eventID.instructors.instructorID]=username&eventID.instructors.instructorID=${userId}&${queryParams.toString()}${sortOption ? `&sort=${sortOption}` : ""}`,
        );

        const data = result?.data;

        setStudents(result?.data?.data.eventEnrolls || []);
        setTotalStudents(data?.total || 0);
      } catch (error) {
        errorToast(error instanceof Error ? error.message : String(error));
        setStudents([]);
      } finally {
        setIsLoading(false);
      }
    };
    fetchStudents();
  }, [currentPage, limit, userId, sortOption, showFiltersPanel, eventId]);

  useEffect(() => {
    const fetchCities = async () => {
      try {
        setIsLoadingCities(true);
        const query = citySearchQuery ? `?q.nameFa=${citySearchQuery}` : "";
        const result = await apiClient.get<any>(`cities${query}`);
        setCities(result?.data?.data?.cities || []);
      } catch (error) {
        console.error("Error fetching cities:", error);
      } finally {
        setIsLoadingCities(false);
      }
    };
    fetchCities();
  }, [citySearchQuery]);

  const totalPages = Math.ceil(totalStudents / limit);

  return {
    students,
    isLoading,
    totalStudents,
    totalPages,
    sortOption,
    setSortOption,
    filters,
    updateFilter,
    resetFilters,
    handleCitySelect,
    handleMaritalStatusSelect,
    citySearchQuery,
    setCitySearchQuery,
    handleDateRangeChange,
    cities,
    isLoadingCities,
  };
};

export default useStudentDataEvent;
