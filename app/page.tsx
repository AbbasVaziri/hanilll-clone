import { NextPage } from "next";
import Landing from "@/components/pages/Landing/Landing";
import {
  fetchBanners,
  fetchStatistics,
  fetchCategories,
  fetchFreeCourses,
  fetchAllCourses,
  fetchEvents,
  fetchInstructors,
  fetchBlogPosts,
  fetchCarousels,
  fetchCoursesByCategory,
  fetchEventsByCategory,
} from "@/lib/landingApi";
import { Carousel } from "@/types/CarouselApiResponse";
import { Banner } from "@/types/Banners";

export const revalidate = 60;

async function resolveCarouselItems(
  carousel: Carousel,
): Promise<{ courses: unknown[]; events: unknown[] }> {
  if (carousel.type === "manual" && carousel.entityIDs?.length) {
    if (carousel.entityType === "course") {
      const courses =
        carousel.entityIDs
          ?.filter((e: { details?: { _id?: string } }) => e?.details?._id)
          .map((e: { details: unknown }) => e.details) ?? [];
      return { courses, events: [] };
    }
    if (carousel.entityType === "event") {
      const events =
        carousel.entityIDs
          ?.filter((e: { details?: { _id?: string } }) => e?.details?._id)
          .map((e: { details: unknown }) => e.details) ?? [];
      return { courses: [], events };
    }
    return { courses: [], events: [] };
  }
  if (carousel.type === "category" && carousel.categoryID?._id) {
    const categoryId = carousel.categoryID._id;
    if (carousel.entityType === "course") {
      const courses = await fetchCoursesByCategory(categoryId);
      return { courses, events: [] };
    }
    if (carousel.entityType === "event") {
      const events = await fetchEventsByCategory(categoryId);
      return { courses: [], events };
    }
  }
  return { courses: [], events: [] };
}

const Home: NextPage = async () => {
  const [
    banners,
    statistics,
    categories,
    freeCourses,
    allCourses,
    events,
    instructors,
    blogs,
    carouselsRaw,
  ] = await Promise.all([
    fetchBanners(),
    fetchStatistics(),
    fetchCategories(),
    fetchFreeCourses(),
    fetchAllCourses(),
    fetchEvents(),
    fetchInstructors(),
    fetchBlogPosts(),
    fetchCarousels(),
  ]);

  const carousels = (carouselsRaw || []) as Carousel[];
  const carouselsWithData = await Promise.all(
    carousels.map(async (carousel) => {
      const { courses, events: carouselEvents } =
        await resolveCarouselItems(carousel);
      return { carousel, courses, events: carouselEvents };
    }),
  );

  type Cat = { _id: string };
  type WithCategory = { categoryID?: { _id: string } };
  const availableCategoriesForFreeCourses = categories.filter((cat: Cat) =>
    (freeCourses as WithCategory[]).some((c) => c.categoryID?._id === cat._id),
  );
  const availableCategoriesForAllCourses = categories.filter((cat: Cat) =>
    (allCourses as WithCategory[]).some((c) => c.categoryID?._id === cat._id),
  );
  const availableCategoriesForEvents = categories.filter((cat: Cat) =>
    (events as WithCategory[]).some((e) => e.categoryID?._id === cat._id),
  );

  return (
    <>
      <Landing
        banners={banners as Banner[]}
        statistics={statistics}
        freeCourses={freeCourses}
        allCourses={allCourses}
        freeCoursesCategories={availableCategoriesForFreeCourses}
        allCoursesCategories={availableCategoriesForAllCourses}
        events={events}
        eventsCategories={availableCategoriesForEvents}
        instructors={instructors}
        blogs={blogs}
        carouselsWithData={carouselsWithData}
      />
    </>
  );
};

export default Home;
