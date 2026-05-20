export interface EventItem {
  itemId: string;
  itemType: string;
  title: string;
  price: number;
  status: string;
  commission?: number;
  totalSalesAmount: number;
  instructorShare: number;
  salesCount: number;
  numberOfParticipants: number;
}

export interface EventPagination {
  currentPage: number;
  totalPages: number;
  totalItems: number;
  limit: number;
}

export interface EventSalesAnalytics {
  instructorID: string;
  instructorName: string;
  totalSalesAmount: number;
  instructorShare: number;
  totalSalesCount: number;
  items: EventItem[];
  pagination: EventPagination;
}

export interface EventStatisticsSummary {
  totalSalesAmount: number;
  totalInstructorShare: number;
  totalSalesCount: number;
}

export interface EventStatisticsResponse {
  status: string;
  type: string;
  results: number;
  summary: EventStatisticsSummary;
  data: {
    salesAnalytics: EventSalesAnalytics[];
  };
}
