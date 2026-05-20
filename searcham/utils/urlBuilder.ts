export const buildCourseSearchUrl = (
  searchTerm: string,
  currentPage: number,
  itemsPerPage: number,
  filters: {
    selectedCategories: string[];
    selectedInstructors: string[];
    selectedPrice: string | null;
    selectedPrerequisite: string | null;
    selectedSort: string;
  },
) => {
  let url = `courses?q.title=${encodeURIComponent(searchTerm)}&status=approve&open[categoryID]&open[instructorID]`;

  if (filters.selectedCategories.length > 0) {
    url += `&categoryID=${filters.selectedCategories.join(",")}`;
  }

  if (filters.selectedInstructors.length > 0) {
    url += `&instructorID=${filters.selectedInstructors.join(",")}`;
  }

  if (filters.selectedPrice === "free") {
    url += "&isFree=true";
  } else if (filters.selectedPrice === "paid") {
    url += "&isFree=false";
  }

  if (filters.selectedPrerequisite === "has") {
    url += "&hasPrerequisite=true";
  } else if (filters.selectedPrerequisite === "none") {
    url += "&hasPrerequisite=false";
  }

  const sortMapping: Record<string, string> = {
    "price-asc": "&sort=discountedPrice",
    "price-desc": "&sort=-discountedPrice",
    participants: "&sort=-numberOfParticipants",
    newest: "&sort=-createdDate",
    popular: "&sort=-avgRate",
  };

  url += sortMapping[filters.selectedSort] || "&sort=-createdDate";

  // Pagination parameters at the end
  url += `&limit=${itemsPerPage}`;
  if (currentPage > 1) {
    url += `&page=${currentPage}`;
  }

  return url;
};

export const buildInstructorSearchUrl = (
  searchTerm: string,
  currentPage: number,
  itemsPerPage: number,
  filters: {
    selectedCategories: string[];
    selectedSort: string;
  },
) => {
  let url = `instructors?q.displayName=${encodeURIComponent(searchTerm)}`;

  if (filters.selectedCategories.length > 0) {
    url += `&categoryID=${filters.selectedCategories.join(",")}`;
  }

  const sortMapping: Record<string, string> = {
    newest: "&sort=-createdAt",
    oldest: "&sort=createdAt",
    popular: "&sort=-avgRate",
  };

  url += sortMapping[filters.selectedSort] || "&sort=-avgRate";

  // Pagination parameters at the end
  url += `&limit=${itemsPerPage}&page=${currentPage}`;

  return url;
};

export const buildEventSearchUrl = (
  searchTerm: string,
  currentPage: number,
  itemsPerPage: number,
  filters: {
    selectedCategories: string[];
    selectedEventType: string | null; // نحوه برگزاری: online, offline
    selectedTimeRange: string | null;
    selectedGift: string | null;
    selectedLocations: string[];
    selectedSort: string;
  },
) => {
  let url = `events?`;

  // Only add search query if searchTerm is not empty
  if (searchTerm.trim()) {
    url += `q.title=${encodeURIComponent(searchTerm)}&`;
  }

  if (filters.selectedCategories.length > 0) {
    url += `categoryID=${filters.selectedCategories.join(",")}&`;
  }

  if (filters.selectedEventType) {
    url += `isOnline=${filters.selectedEventType === "online" ? "true" : "false"}&`;
  }

  if (filters.selectedTimeRange) {
    // Add time range logic here based on your API requirements
    url += `timeRange=${filters.selectedTimeRange}&`;
  }

  if (filters.selectedGift) {
    url += `isGift=${filters.selectedGift === "yes" ? "true" : "false"}&`;
  }

  if (filters.selectedLocations.length > 0) {
    url += `location=${filters.selectedLocations.join(",")}&`;
  }

  const sortMapping: Record<string, string> = {
    newest: "sort=-createdAt",
    popular: "sort=-numberOfParticipants",
    upcoming: "sort=startTime",
    "price-asc": "sort=minimumPrice",
    "price-desc": "sort=-minimumPrice",
  };

  url += sortMapping[filters.selectedSort] || "sort=-createdAt";

  // Pagination parameters at the end
  url += `&limit=${itemsPerPage}&page=${currentPage}`;

  return url;
};
