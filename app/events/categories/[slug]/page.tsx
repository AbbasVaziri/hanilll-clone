"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import ApiClient from "@/service/ApiService";
import CourseGrid from "@/components/Course/CourseGrid";
import BreadcrumbCustom from "@/components/reusableComponents/BreadcrumbCustom";
import Pagination from "@/components/reusableComponents/Pagination";
import { Event } from "@/types/event";
import SeeMore from "@/components/reusableComponents/SeeMore";
import EventDesktopFilter from "@/components/Event/FiltersEvent/Desktop/component/EventDesktopFilter";
import EventMobileFilter from "@/components/Event/FiltersEvent/Mobile/EventMobileFilter";
import FiltersFill from "@/components/icons/FiltersFill";
import Filters from "@/components/icons/Filters";
import Sort from "@/components/icons/Sort";
import { useMetadata } from "@/providers/MetadataProvider";
import SortComponent from "@/components/reusableComponents/Sort/Sort";
import { EVENT_SORT_OPTIONS } from "@/searcham/constants/sortOptions";
import { useEventFilters } from "@/components/Event/FiltersEvent/Desktop/useEventFilters";
import { Category } from "@/types/Categories";
import FilterChips from "@/components/Event/FiltersEvent/Mobile/FilterChips";

const slugify = (text: string) =>
  text ? text.trim().replace(/\s+/g, "-") : "";

function Page() {
  const { slug } = useParams<{ slug: string }>();
  const decodedSlug = slug ? decodeURIComponent(slug) : "";

  const { setMetadata, resetMetadata } = useMetadata();
  const router = useRouter();
  const searchParams = useSearchParams();
  const apiClient = useMemo(() => new ApiClient(), []);

  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);
  const [showSortPanel, setShowSortPanel] = useState(false);
  const sortInitializedRef = useRef(false);

  const {
    categories,
    cities,
    loadingCategories,
    error: filterError,
    handleResetAll,
  } = useEventFilters();

  const matchedCategory = useMemo(
    () =>
      categories.find((cat: Category) => slugify(cat.title) === decodedSlug),
    [categories, decodedSlug],
  );

  useEffect(() => {
    if (matchedCategory) {
      setMetadata(
        `رویدادهای ${matchedCategory.title} | هانیل`,
        matchedCategory.description || "",
      );
    } else {
      setMetadata(
        "رویدادهای هانیل | هانیل",
        "مشاهده رویدادها بر اساس دسته‌بندی",
      );
    }

    return () => resetMetadata();
  }, [matchedCategory, setMetadata, resetMetadata]);

  // NOTE: Unlike the main events page, we do NOT sync the category slug
  // into the URL query string. The category is inferred from the route
  // `/events/categories/[slug]` and only used when building the API query.

  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [totalPages, setTotalPages] = useState(1);
  const itemsPerPage = 9;

  const categoryFooterHtml = useMemo(() => {
    if (
      events.length > 0 &&
      events[0].categoryID &&
      typeof events[0].categoryID === "object"
    ) {
      const desc = (events[0].categoryID as Category).description;
      if (desc) return desc;
    }
    return matchedCategory?.description ?? "";
  }, [events, matchedCategory]);

  const currentPage = Number(searchParams.get("page")) || 1;
  const selectedSort = searchParams.get("sort") || "newest";

  useEffect(() => {
    if (!sortInitializedRef.current && !searchParams.get("sort")) {
      sortInitializedRef.current = true;
      const params = new URLSearchParams(searchParams.toString());
      params.set("sort", "newest");
      router.replace(`?${params.toString()}`, { scroll: false });
    }
  }, [searchParams, router]);

  const selectedCities = useMemo(
    () => searchParams.getAll("cities"),
    [searchParams],
  );
  const selectedPrice = searchParams.get("minimumPrice");
  const selectedHoldingType = searchParams.get("holdingType");
  const selectedTime = searchParams.get("time");
  const selectedHasGift = searchParams.get("hasGift");

  const activeFiltersCount = useMemo(() => {
    let count = 0;
    count += selectedCities.length;
    if (selectedPrice) count++;
    if (selectedHoldingType && selectedHoldingType !== "all") count++;
    if (selectedTime && selectedTime !== "all") count++;
    if (selectedHasGift === "true") count++;
    return count;
  }, [
    selectedCities,
    selectedPrice,
    selectedHoldingType,
    selectedTime,
    selectedHasGift,
  ]);

  const handlePageChange = (page: number) => {
    const params = new URLSearchParams(searchParams.toString());
    params.delete("page");

    params.set("page", page.toString());
    router.push(`?${params.toString()}`, { scroll: false });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSortSelect = (sortId: string) => {
    setShowSortPanel(false);
    const params = new URLSearchParams(searchParams.toString());
    params.set("sort", sortId);
    params.set("page", "1");
    router.push(`?${params.toString()}`, { scroll: false });
  };

  const toggleSortPanel = () => {
    setShowSortPanel(!showSortPanel);
  };

  const removeCity = (id: string) => {
    const params = new URLSearchParams(searchParams.toString());
    const current = params.getAll("cities");
    const updated = current.filter((city) => city !== id);
    params.delete("cities");
    updated.forEach((city) => params.append("cities", city));
    params.delete("page");
    params.set("page", "1");
    router.push(`?${params.toString()}`, { scroll: false });
  };

  const removePrice = () => {
    const params = new URLSearchParams(searchParams.toString());
    params.delete("minimumPrice");
    params.delete("page");
    params.set("page", "1");
    router.push(`?${params.toString()}`, { scroll: false });
  };

  const removeHoldingType = () => {
    const params = new URLSearchParams(searchParams.toString());
    params.delete("holdingType");
    params.delete("page");
    params.set("page", "1");
    router.push(`?${params.toString()}`, { scroll: false });
  };

  const removeTime = () => {
    const params = new URLSearchParams(searchParams.toString());
    params.delete("time");
    params.delete("page");
    params.set("page", "1");
    router.push(`?${params.toString()}`, { scroll: false });
  };

  const removeHasGift = () => {
    const params = new URLSearchParams(searchParams.toString());
    params.delete("hasGift");
    params.delete("page");
    params.set("page", "1");
    router.push(`?${params.toString()}`, { scroll: false });
  };

  useEffect(() => {
    let mounted = true;

    const buildQueryString = () => {
      if (!searchParams) return "";

      const params = new URLSearchParams();
      const filterKeys = [
        "minimumPrice",
        "holdingType",
        "time",
        "hasGift",
        "cities",
      ];

      filterKeys.forEach((key) => {
        const value = searchParams.get(key);
        if (value && value !== "all") {
          if (value === "999000") {
            params.append("minimumPrice[lte]", value);
          } else if (value === "1000000") {
            params.append("minimumPrice[gte]", value);
          } else if (key === "cities") {
            params.append("address.city", value);
          } else {
            params.append(key, value);
          }
        }
      });

      if (matchedCategory) {
        params.set("categoryID", matchedCategory._id);
      }

      const sortMapping: Record<string, string> = {
        newest: "-createdAt",
        popular: "-numberOfParticipants",
        upcoming: "startTime",
        "price-asc": "minimumPrice",
        "price-desc": "-minimumPrice",
      };

      const sortValue = sortMapping[selectedSort] || "-createdAt";
      params.set("sort", sortValue);

      params.set("page", currentPage.toString());
      params.set("limit", itemsPerPage.toString());

      return decodeURIComponent(params.toString());
    };

    const fetchEvents = async () => {
      if (!searchParams) return;

      if (searchParams.get("category") && categories.length === 0) {
        if (mounted) setLoading(false);
        return;
      }

      try {
        setLoading(true);
        setError(null);

        const queryString = buildQueryString();
        const endpoint = `/events?${queryString}`;

        const res = await apiClient.get<{
          status: string;
          total: number;
          results: number;
          data: { events: Event[] };
        }>(endpoint, {}, {}, false);

        if (!mounted) return;

        const list = res?.data?.data?.events || [];
        setEvents(list);
        const total = res?.data?.total || 0;
        setTotalPages(Math.ceil(total / itemsPerPage));
      } catch (err: any) {
        if (!mounted) return;

        let message = "خطا در ارتباط با سرور";
        if (err.message?.includes("Network")) {
          message =
            "عدم برقراری ارتباط با سرور. اتصال اینترنت خود را بررسی کنید.";
        }
        setError(message);
      } finally {
        if (!mounted) return;
        setLoading(false);
      }
    };

    fetchEvents();

    return () => {
      mounted = false;
    };
  }, [
    apiClient,
    searchParams,
    itemsPerPage,
    selectedSort,
    currentPage,
    categories,
    matchedCategory,
  ]);

  const BREADCRUMB_ROUTES = [
    { title: "خانه", link: "/" },
    { title: "رویدادها", link: "/events" },
    matchedCategory
      ? { title: matchedCategory.title, link: "#" }
      : { title: "دسته‌بندی رویداد", link: "#" },
  ];

  return (
    <div className="bg-bg-background">
      <div className="bg-gray-100 pb-3 w-full">
        <div className="max-w-[1440px] mx-auto px-4 lg:px-20 pt-3">
          <BreadcrumbCustom routes={BREADCRUMB_ROUTES} />
        </div>
      </div>
      <div className="bg-white max-w-[1440px] mx-auto rounded-t-4xl lg:rounded-none">
        <div className="rounded-t-lg lg:rounded-b-xl">
          <div className="max-w-[1440px] mx-auto pt-6">
            <div className="lg:flex lg:px-[72px] gap-6">
              <div className="hidden lg:block w-[324px]">
                <EventDesktopFilter hideCategoryFilter />
              </div>
              <div className="flex-1 lg:p-0">
                <div className="hidden lg:flex ">
                  <div className="inline-flex items-center gap-2 border p-2 rounded-xl">
                    <Sort />
                    <span className="font-medium text-sm">
                      مرتب‌سازی بر اساس:
                    </span>
                    <div className="flex gap-2">
                      {EVENT_SORT_OPTIONS.map((option) => (
                        <button
                          key={option.id}
                          className={`px-3 py-1 text-sm rounded-full cursor-pointer ${
                            selectedSort === option.id
                              ? "text-Primary-6"
                              : "text-gray-700 hover:text-Primary-6"
                          }`}
                          onClick={() => handleSortSelect(option.id)}
                        >
                          {option.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="lg:hidden">
                  {activeFiltersCount === 0 ? (
                    <div className="flex justify-between items-center px-4 pt-4 bg-white rounded-t-lg">
                      <button
                        onClick={toggleSortPanel}
                        className="flex items-center gap-2 px-2 py-1 border border-black rounded-full hover:bg-gray-50 text-base cursor-pointer"
                      >
                        <Sort />
                        <span>مرتب سازی</span>
                      </button>

                      <button
                        onClick={() => setIsMobileFilterOpen(true)}
                        className="flex items-center gap-2 px-2 py-1 border border-black rounded-full hover:bg-gray-50 text-base cursor-pointer"
                      >
                        {activeFiltersCount > 0 ? <FiltersFill /> : <Filters />}
                        <span>فیلترها</span>
                      </button>
                    </div>
                  ) : (
                    <div className="overflow-x-auto hide-scrollbar px-4 pt-4 bg-white rounded-t-lg">
                      <div className="flex items-center gap-2 whitespace-nowrap">
                        <button
                          onClick={toggleSortPanel}
                          className="flex-shrink-0 flex items-center gap-2 px-3 py-2 border border-black rounded-full hover:bg-gray-50 text-xs cursor-pointer"
                        >
                          <Sort />
                          <span className="text-sm font-medium">مرتب سازی</span>
                        </button>

                        <button
                          onClick={() => setIsMobileFilterOpen(true)}
                          className="flex-shrink-0 flex items-center px-3 py-2 border border-Primary-6 bg-teal-50 text-teal-700 rounded-full hover:bg-teal-100 text-xs cursor-pointer"
                        >
                          {activeFiltersCount > 0 ? (
                            <FiltersFill />
                          ) : (
                            <Filters />
                          )}
                          <span className="text-sm font-medium">فیلترها</span>
                          <span className="text-Primary-6 mr-1">
                            ({activeFiltersCount})
                          </span>
                        </button>

                        <FilterChips
                          categories={categories}
                          selectedCategories={[]}
                          selectedCities={selectedCities}
                          selectedPrice={selectedPrice}
                          selectedHoldingType={selectedHoldingType}
                          selectedTime={selectedTime}
                          selectedHasGift={selectedHasGift}
                          removeCategory={() => {}}
                          removeCity={removeCity}
                          removePrice={removePrice}
                          removeHoldingType={removeHoldingType}
                          removeTime={removeTime}
                          removeHasGift={removeHasGift}
                        />
                      </div>
                    </div>
                  )}
                </div>

                <div className="grid gap-6 pt-6 px-4 lg:px-0 grid-cols-[repeat(auto-fill,minmax(300px,1fr))]">
                  <CourseGrid
                    data={events}
                    type="event"
                    loading={loading || loadingCategories}
                    error={error || filterError}
                    urlParamsProcessed={true}
                  />
                </div>

                {totalPages > 1 && (
                  <div className="py-12 px-4">
                    <Pagination
                      totalItems={events.length}
                      totalPages={totalPages}
                      itemsPerPage={itemsPerPage}
                      currentPage={currentPage}
                      onPageChange={handlePageChange}
                    />
                  </div>
                )}
              </div>
            </div>
          </div>
          <div className="max-w-[1440px] lg:px-[70px] xl:px-[70px] px-[18px] pt-6">
            <div className="w-full pb-4 border-t-[3px] border-Color-Border-Secondary">
              <SeeMore text={categoryFooterHtml} maxHeight={150} />
            </div>
          </div>
        </div>
      </div>
      {showSortPanel && (
        <SortComponent
          options={EVENT_SORT_OPTIONS}
          selectedOption={selectedSort}
          onOptionSelect={handleSortSelect}
          onClose={() => setShowSortPanel(false)}
        />
      )}
      <EventMobileFilter
        isOpen={isMobileFilterOpen}
        onClose={() => setIsMobileFilterOpen(false)}
        hideCategoryFilter
      />
    </div>
  );
}

export default Page;
