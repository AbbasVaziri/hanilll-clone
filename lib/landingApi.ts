const API_BASE = process.env.NEXT_PUBLIC_API_URL || "";

function buildUrl(endpoint: string): string {
  const base = API_BASE.replace(/\/$/, "");
  const path = endpoint.startsWith("/") ? endpoint : `/${endpoint}`;
  return `${base}${path}`;
}

async function apiGet<T>(endpoint: string): Promise<T | undefined> {
  const url = buildUrl(endpoint);
  try {
    const res = await fetch(url, {
      next: { revalidate: 60 },
    });
    if (!res.ok) return undefined;
    return (await res.json()) as T;
  } catch {
    return undefined;
  }
}

export async function fetchBanners() {
  const data = await apiGet<{
    data: {
      banners: {
        _id: string;
        imageUrl: string;
        priority: number;
        destinationUrl: string;
      }[];
    };
  }>("banners");
  return data?.data?.banners ?? [];
}

export async function fetchStatistics() {
  const data = await apiGet<{
    status: string;
    data: {
      totalUsers: number;
      totalInstructors: number;
      totalCourses: number;
      totalEvents: number;
    };
  }>("statistics");
  if (data?.status === "success" && data?.data) return data.data;
  return null;
}

export async function fetchCategories() {
  const data = await apiGet<{
    data: {
      categories: {
        _id: string;
        title: string;
        description: string;
        __v: number;
      }[];
    };
  }>("categories");
  return data?.data?.categories ?? [];
}

export async function fetchFreeCourses() {
  const data = await apiGet<{ data: { courses: unknown[] } }>(
    "courses?isFree=true&open[instructorID]&open[categoryID]&status=approve",
  );
  return data?.data?.courses ?? [];
}

export async function fetchAllCourses() {
  const data = await apiGet<{ data: { courses: unknown[] } }>(
    "courses?open[instructorID]&open[categoryID]&status=approve",
  );
  return data?.data?.courses ?? [];
}

export async function fetchEvents() {
  const data = await apiGet<{ data: { events: unknown[] } }>(
    "events?open[instructorID]&open[categoryID]",
  );
  return data?.data?.events ?? [];
}

export async function fetchInstructors() {
  const data = await apiGet<{ data: { instructors: unknown[] } }>(
    "instructors",
  );
  return data?.data?.instructors ?? [];
}

const BLOG_API_URL =
  "https://hanil.life/blog/wp-json/custom/v1/author-posts/content";

export async function fetchBlogPosts(): Promise<unknown[]> {
  try {
    const res = await fetch(BLOG_API_URL, { next: { revalidate: 60 } });
    if (!res.ok) return [];
    const data = await res.json();
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

export async function fetchCarousels() {
  const data = await apiGet<{
    data?: { carousels?: unknown[] };
    carousels?: unknown[];
  }>("carousels");
  const raw =
    (data as { data?: { carousels?: unknown[] } })?.data?.carousels ??
    (data as { carousels?: unknown[] })?.carousels;
  return Array.isArray(raw) ? raw : [];
}

/**
 * کارت‌های کاروسل نوع «category» از این دو API می‌آیند:
 * - دوره: GET courses?categoryID=...&status=approve&open[categoryID]=title,slug&open[instructorID]=displayName
 * - رویداد: GET events?open[instructorID]&open[categoryID]&categoryID=...
 * آدرس نهایی: NEXT_PUBLIC_API_URL + "/" + endpoint
 */
export async function fetchCoursesByCategory(categoryId: string) {
  const data = await apiGet<{ data?: { courses?: unknown[] } }>(
    `courses?categoryID=${categoryId}&status=approve&open[categoryID]=title,slug&open[instructorID]=displayName`,
  );
  const courses =
    (data as { data?: { courses?: unknown[] } })?.data?.courses ?? [];
  return Array.isArray(courses) ? courses : [];
}

export async function fetchEventsByCategory(categoryId: string) {
  const data = await apiGet<{
    data?: { events?: unknown[] };
    events?: unknown[];
  }>(`events?open[instructorID]&open[categoryID]&categoryID=${categoryId}`);
  const fromData = (data as { data?: { events?: unknown[] } })?.data?.events;
  const fromRoot = (data as { events?: unknown[] })?.events;
  const events = fromData ?? fromRoot ?? [];
  return Array.isArray(events) ? events : [];
}
