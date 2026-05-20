export interface SalesAnalyticsCourse {
  itemId: string;
  itemType: string;
  // Backward-compat (some older endpoints might send courseId)
  courseId?: string;
  title: string;
  price: number;
  isFree: boolean;
  priority: number;
  commission?: number;
  enrollmentCount?: number;
  revenue?: number;
  instructorShare: number;
  salesCount: number;
  totalSalesAmount: number;
  numberOfParticipants: number;
  status?: string;
}

export interface SalesAnalytics {
  instructorID: string;
  totalSales: number;
  totalRevenue: number;
  paidEnrollments: number;
  freeEnrollments: number;
  courses: SalesAnalyticsCourse[];
}

export interface PaginationInfo {
  currentPage: number;
  totalPages: number;
  totalCourses: number;
  limit: number;
}

export interface SalesAnalytics {
  instructorID: string;
  totalSales: number;
  totalRevenue: number;
  paidEnrollments: number;
  freeEnrollments: number;
  items: SalesAnalyticsCourse[];
  pagination: PaginationInfo;
}

export interface SalesAnalyticsResponse {
  status: string;
  results: number;
  data: {
    salesAnalytics: SalesAnalytics[];
  };
}
