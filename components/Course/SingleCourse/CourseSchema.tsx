import { Course } from "@/types/course";
import Script from "next/script";

const CourseSchema = ({ courseData }: { courseData: Course }) => {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Course",
    name: courseData.title,
    description: courseData.description,
    inLanguage: "fa-IR",
    url: `${window.location.href}/course/${courseData.slug}`,
    image: courseData.imageUrl,
    provider: {
      "@type": "Organization",
      name: "HANIL",
      url: `${window.location.href}/`,
    },
    hasCourseInstance: {
      "@type": "CourseInstance",
      courseMode: "Online",
      instructor: {
        "@type": "Person",
        name: courseData.instructorID?.displayName,
        image: courseData.instructorID?.imageUrl,
      },
      offers: {
        "@type": "Offer",
        url: `${window.location.href}/course/${courseData.slug}`,
        price: courseData.isFree ? "0" : courseData.price,
        priceCurrency: "IRR",
        availability: "https://schema.org/InStock",
      },
    },
    aggregateRating: courseData.avgRate
      ? {
          "@type": "AggregateRating",
          ratingValue: courseData.avgRate,
        }
      : undefined,
  };

  return (
    <Script
      id="course-schema"
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
};

export default CourseSchema;
