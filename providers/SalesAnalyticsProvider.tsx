"use client";

import React, {
  createContext,
  useContext,
  useEffect,
  useState,
  useRef,
  ReactNode,
} from "react";
import ApiClient from "@/service/ApiService";

interface SalesAnalyticsCourse {
  courseId: string;
  title: string;
  price: number;
  isFree: boolean;
  priority: number;
  enrollmentCount: number;
  revenue: number;
}

interface PaginationInfo {
  currentPage: number;
  totalPages: number;
  totalCourses: number;
  limit: number;
}

interface SalesAnalytics {
  instructorID: string;
  totalSales: number;
  totalRevenue: number;
  paidEnrollments: number;
  freeEnrollments: number;
  courses: SalesAnalyticsCourse[];
  pagination: PaginationInfo;
}

interface SalesAnalyticsResponse {
  status: string;
  results: number;
  data: {
    salesAnalytics: SalesAnalytics[];
  };
}

interface SalesAnalyticsContextType {
  totalSales: number | null;
  totalRevenue: number | null;

  totalSalesAmount: number | null;
  totalInstructorShare: number | null;

  courses: SalesAnalyticsCourse[];
  pagination: PaginationInfo | null;

  loading: boolean;
  error: string | null;

  refetch: () => void;
  updateSort: (sortBy: string) => void;
  updatePage: (page: number) => void;
  getCurrentSort: () => string;
  getCurrentPage: () => number;
}

const SalesAnalyticsContext = createContext<
  SalesAnalyticsContextType | undefined
>(undefined);

interface SalesAnalyticsProviderProps {
  children: ReactNode;
}

export const SalesAnalyticsProvider: React.FC<SalesAnalyticsProviderProps> = ({
  children,
}) => {
  const [totalSales, setTotalSales] = useState<number | null>(null);
  const [totalRevenue, setTotalRevenue] = useState<number | null>(null);
  const [totalSalesAmount, setTotalSalesAmount] = useState<number | null>(null);
  const [totalInstructorShare, setTotalInstructorShare] = useState<
    number | null
  >(null);
  const [courses, setCourses] = useState<SalesAnalyticsCourse[]>([]);
  const [pagination, setPagination] = useState<PaginationInfo | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [currentSort, setCurrentSort] = useState("enrollmentCount");
  const [currentPage, setCurrentPage] = useState(1);

  const requestInProgress = useRef(false);
  const lastRequestParams = useRef<string>("");
  const apiClient = new ApiClient();

  const fetchSalesAnalytics = async (
    sortBy?: string,
    page?: number,
    forceRefresh = false,
  ) => {
    const sort = sortBy || currentSort;
    const pageNum = page || currentPage;

    const queryParams = `?sort=-${sort}&page=${pageNum}`;

    if (
      !forceRefresh &&
      requestInProgress.current &&
      lastRequestParams.current === queryParams
    ) {
      return;
    }

    requestInProgress.current = true;
    lastRequestParams.current = queryParams;
    setLoading(true);
    setError(null);

    try {
      const response = await apiClient.get<SalesAnalyticsResponse>(
        `/instructors/sales-analytics${queryParams}`,
      );

      const analytics = response?.data?.data?.salesAnalytics?.[0];
      const summary: any = (response as any)?.data?.summary;

      if (analytics) {
        setTotalSales((analytics as any).totalSales ?? null);
        setTotalRevenue((analytics as any).totalRevenue ?? null);

        const salesAmountFromApi =
          (summary && summary.totalSalesAmount) ??
          (analytics as any).totalSalesAmount ??
          null;
        const instructorShareFromApi =
          (summary && summary.totalInstructorShare) ??
          (analytics as any).instructorShare ??
          null;

        setTotalSalesAmount(salesAmountFromApi);
        setTotalInstructorShare(instructorShareFromApi);

        setCourses(analytics.courses || []);
        setPagination(analytics.pagination || null);
      }
    } catch {
      setError("خطا در دریافت اطلاعات");
    } finally {
      setLoading(false);
      requestInProgress.current = false;
    }
  };

  // Initial fetch
  useEffect(() => {
    fetchSalesAnalytics();
  }, []);

  const refetch = () => {
    fetchSalesAnalytics(currentSort, currentPage, true);
  };

  const updateSort = (newSortBy: string) => {
    setCurrentSort(newSortBy);
    fetchSalesAnalytics(newSortBy, currentPage);
  };

  const updatePage = (newPage: number) => {
    setCurrentPage(newPage);
    fetchSalesAnalytics(currentSort, newPage);
  };

  const getCurrentSort = () => currentSort;
  const getCurrentPage = () => currentPage;

  const value: SalesAnalyticsContextType = {
    totalSales,
    totalRevenue,
    totalSalesAmount,
    totalInstructorShare,
    courses,
    pagination,
    loading,
    error,
    refetch,
    updateSort,
    updatePage,
    getCurrentSort,
    getCurrentPage,
  };

  return (
    <SalesAnalyticsContext.Provider value={value}>
      {children}
    </SalesAnalyticsContext.Provider>
  );
};

export const useSalesAnalytics = (): SalesAnalyticsContextType => {
  const context = useContext(SalesAnalyticsContext);
  if (context === undefined) {
    throw new Error(
      "useSalesAnalytics must be used within a SalesAnalyticsProvider",
    );
  }
  return context;
};
