import { CarouselApiResponse } from "@/types/CarouselApiResponse";
import Link from "next/link";
import Image from "next/image";

async function CarouselsSSRSample() {
  const baseUrl = process.env.NEXT_PUBLIC_API_URL || "";

  let data: CarouselApiResponse | null = null;
  try {
    const fetchUrl = `${baseUrl}carousels`;
    const response = await fetch(fetchUrl, {
      cache: "no-store",
    });
    if (response.ok) {
      data = await response.json();
    }
  } catch {
    return null;
  }

  const carousels = data?.data?.carousels ?? [];

  const carousel =
    carousels.find(
      (c) => c.entityIDs?.length && c.entityIDs.some((e) => e?.details),
    ) ?? carousels[0];

  if (!carousel) {
    return (
      <section className="lg:max-w-[1440px] lg:mx-auto lg:px-18 mb-6">
        <p className="text-gray-500 px-4">در حال بارگذاری ...</p>
      </section>
    );
  }

  const items =
    carousel.entityIDs?.filter((e) => e?.details?._id)?.map((e) => e.details) ??
    [];
  const isEvent = carousel.entityType === "event";

  return (
    <section className="lg:max-w-[1440px] lg:mx-auto lg:px-18 mb-6">
      <div className="flex items-center justify-between px-4 lg:px-0 mb-4">
        <h2 className="text-lg font-medium xl:text-2xl xl:font-bold">
          {carousel.title}
        </h2>
        <Link
          href={isEvent ? "/events" : "/course"}
          className="text-Primary-6 text-xs xl:text-base flex items-center gap-2"
        >
          مشاهده همه
        </Link>
      </div>
      <div className="flex gap-2 overflow-x-auto pb-4 px-4 lg:px-0 scrollbar-hide">
        {items.length === 0 ? (
          <p className="text-gray-500 py-4">محتوایی برای نمایش وجود ندارد.</p>
        ) : (
          items
            .slice(0, 6)
            .map(
              (item: {
                _id: string;
                title?: string;
                imageUrl?: string;
                imageURL?: string;
                slug?: string;
              }) => {
                const img =
                  item.imageUrl ?? (item as { imageURL?: string }).imageURL;
                return (
                  <Link
                    key={item._id}
                    href={
                      isEvent
                        ? `/events/${item.slug || item._id}`
                        : `/course/${item.slug || item._id}`
                    }
                    className="flex-shrink-0 w-[280px] lg:w-[300px] rounded-lg overflow-hidden bg-white border border-gray-100 hover:shadow-md transition-shadow"
                  >
                    <div className="aspect-video relative bg-gray-100">
                      {img && (
                        <Image
                          src={img}
                          alt={item.title || ""}
                          fill
                          className="object-cover"
                          sizes="300px"
                        />
                      )}
                    </div>
                    <div className="p-3">
                      <p className="font-medium line-clamp-2">{item.title}</p>
                    </div>
                  </Link>
                );
              },
            )
        )}
      </div>
    </section>
  );
}

export default CarouselsSSRSample;
