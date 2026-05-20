import Script from "next/script";

export default function EventSchema({ event }: { event: any }) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Event",
    name: event.title,
    alternateName: event.shortTitle,
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode: "https://schema.org/OnlineEventAttendanceMode",
    startDate: new Date(event.startTime * 1000).toISOString(),
    endDate: new Date(event.finishTime * 1000).toISOString(),
    image: event.imageURL,
    url: `${window.location.href}/events/${event.slug}`,
    location: {
      "@type": "VirtualLocation",
      url: event.hostingPlatform,
    },
    organizer: {
      "@type": "Organization",
      name: "HANIL",
      url: `${window.location.href}/`,
    },
    performer: event.instructors.map((item: any) => ({
      "@type": "Person",
      name: item.instructorID.displayName,
      image: item.instructorID.imageUrl,
      jobTitle: item.instructorID.expertise,
    })),
    offers: {
      "@type": "Offer",
      price: event.minimumPrice,
      priceCurrency: "IRR",
      availability: "https://schema.org/InStock",
      url: `${window.location.href}/events/${event.slug}`,
    },
  };

  return (
    <Script
      id="event-schema"
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
