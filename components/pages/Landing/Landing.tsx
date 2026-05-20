import { Carousel } from "@/types/CarouselApiResponse";
import { Banner } from "@/types/Banners";
import Hero from "./Hero/Hero";
import Courses from "./Courses/CoursesSection";
import StatisticsSection from "./Statistics/StatisticsSection";
import Events from "./Events/EventsSection";
import PopularInstructors from "./PopularInstructors/PopularInstructors";
import HanilMagazineSection from "./HanilMagazine/HanilMagazineSection";
import BannersSection from "./Banners/BannersSection";
import LandingCarousel from "./LandingCarousel/LandingCarousel";

export interface LandingProps {
  banners: Banner[];
  statistics: {
    totalUsers: number;
    totalInstructors: number;
    totalCourses: number;
    totalEvents: number;
  } | null;
  freeCourses: unknown[];
  allCourses: unknown[];
  freeCoursesCategories: unknown[];
  allCoursesCategories: unknown[];
  events: unknown[];
  eventsCategories: unknown[];
  instructors: unknown[];
  blogs: unknown[];
  carouselsWithData: {
    carousel: Carousel;
    courses: unknown[];
    events: unknown[];
  }[];
}

function Landing({
  banners,
  statistics,
  freeCourses,
  allCourses,
  freeCoursesCategories,
  allCoursesCategories,
  events,
  eventsCategories,
  instructors,
  blogs,
  carouselsWithData,
}: LandingProps) {
  return (
    <div className="bg-white">
      <Hero banners={banners} />
      <Courses
        initialFreeCourses={freeCourses}
        initialAllCourses={allCourses}
        initialFreeCoursesCategories={freeCoursesCategories}
        initialAllCoursesCategories={allCoursesCategories}
      />
      <StatisticsSection statistics={statistics} />
      <Events
        initialEvents={events}
        initialEventsCategories={eventsCategories}
      />
      <PopularInstructors instructors={instructors} />
      <HanilMagazineSection blogs={blogs} />
      {carouselsWithData.map(
        ({ carousel, courses, events: carouselEvents }, index) => (
          <div key={`carousel-${carousel._id || index}`}>
            <LandingCarousel
              carousel={carousel}
              initialCourses={courses}
              initialEvents={carouselEvents}
            />
            {/* {carousel.priority === 1 && <BannersSection />} */}
          </div>
        ),
      )}
    </div>
  );
}

export default Landing;
