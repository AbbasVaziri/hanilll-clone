"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import ApiClient from "@/service/ApiService";
import CourseGrid from "@/components/Course/CourseGrid";
import BreadcrumbCustom from "../reusableComponents/BreadcrumbCustom";
import Pagination from "@/components/reusableComponents/Pagination";
import { Event } from "@/types/event";
import SeeMore from "../reusableComponents/SeeMore";
import EventDesktopFilter from "./FiltersEvent/Desktop/component/EventDesktopFilter";
import { useRouter, useSearchParams } from "next/navigation";
import EventMobileFilter from "./FiltersEvent/Mobile/EventMobileFilter";
import FiltersFill from "../icons/FiltersFill";
import Filters from "../icons/Filters";
import Sort from "../icons/Sort";
import { useMetadata } from "@/providers/MetadataProvider";
import SortComponent from "@/components/reusableComponents/Sort/Sort";
import { EVENT_SORT_OPTIONS } from "@/searcham/constants/sortOptions";
import { useEventFilters } from "./FiltersEvent/Desktop/useEventFilters";
import { Category } from "@/types/Categories";
import FilterChips from "./FiltersEvent/Mobile/FilterChips";

const slugify = (text: string) =>
  text ? text.trim().replace(/\s+/g, "-") : "";

function EventPage() {
  const { setMetadata, resetMetadata } = useMetadata();
  const router = useRouter();
  const searchParams = useSearchParams();
  const apiClient = useMemo(() => new ApiClient(), []);

  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);
  const [showSortPanel, setShowSortPanel] = useState(false);
  const sortInitializedRef = useRef(false);

  useEffect(() => {
    setMetadata("همه رویدادها | هانیل", "مشاهده همه رویدادهای هانیل");
    return () => resetMetadata();
  }, [setMetadata, resetMetadata]);

  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [totalPages, setTotalPages] = useState(1);
  const itemsPerPage = 9;

  const currentPage = Number(searchParams.get("page")) || 1;
  const selectedSort = searchParams.get("sort") || "newest";

  // Set default sort to newest if not in URL
  useEffect(() => {
    if (!sortInitializedRef.current && !searchParams.get("sort")) {
      sortInitializedRef.current = true;
      const params = new URLSearchParams(searchParams.toString());
      params.set("sort", "newest");
      router.replace(`?${params.toString()}`, { scroll: false });
    }
  }, [searchParams, router]);

  const {
    categories,
    cities,
    loadingCategories,
    error: filterError,
    handleResetAll,
  } = useEventFilters();

  const selectedCategories = useMemo(() => {
    const rawSlugs =
      searchParams.get("category")?.split(",")?.filter(Boolean) || [];
    if (categories.length > 0) {
      return categories
        .filter((cat: { _id: string; title: string }) =>
          rawSlugs.includes(slugify(cat.title)),
        )
        .map((cat: { _id: string; title: string }) => cat._id);
    }
    return [];
  }, [searchParams, categories]);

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
    count += selectedCategories.length;
    count += selectedCities.length;
    if (selectedPrice) count++;
    if (selectedHoldingType && selectedHoldingType !== "all") count++;
    if (selectedTime && selectedTime !== "all") count++;
    if (selectedHasGift === "true") count++;
    return count;
  }, [
    selectedCategories,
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

  const removeCategory = (id: string) => {
    const categoryToRemove = categories.find((c: any) => c._id === id);
    if (!categoryToRemove) return;

    const slugToRemove = slugify(categoryToRemove.title);
    const params = new URLSearchParams(searchParams.toString());

    const currentSlugs = params.get("category")?.split(",") || [];
    const updatedSlugs = currentSlugs.filter((s) => s !== slugToRemove);

    params.delete("page");

    if (updatedSlugs.length > 0) {
      params.set("category", updatedSlugs.join(","));
    } else {
      params.delete("category");
    }

    params.set("page", "1");
    router.push(`?${params.toString()}`, { scroll: false });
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

  const getCategoryTitle = (id: string) => {
    const category = categories.find((cat: Category) => cat._id === id);
    return category?.title || "دسته‌بندی";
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

      const categorySlugParam = searchParams.get("category");
      if (categorySlugParam && categories.length > 0) {
        const slugs = categorySlugParam.split(",");

        const matchedIds = categories
          .filter((cat: any) => slugs.includes(slugify(cat.title)))
          .map((cat: any) => cat._id);

        if (matchedIds.length > 0) {
          params.set("categoryID", matchedIds.join(","));
        }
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

        setEvents(res?.data?.data?.events || []);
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
  ]);

  const BREADCRUMB_ROUTES = [
    { title: "خانه", link: "/" },
    { title: "رویدادها", link: "#" },
  ];

  const seeMoreContent =
    "در هانیل، ما «رویداد» را فقط یک برنامه یا گردهمایی ساده نمی‌دانیم. برای ما، هر رویداد فرصتی است برای تجربه، الهام، آموختن و ارتباط عمیق‌تر با خود و دیگران. هر رویداد هانیل، یک ماجراجویی ذهنی و احساسی است؛ جایی که شرکت‌کنندگان نه فقط شنونده، بلکه بخش فعالی از تجربه‌ی یادگیری و رشد هستند. \n\nرویدادهای هانیل با هدف ساختن لحظه‌هایی معنادار طراحی می‌شوند؛ لحظه‌هایی که در آن‌ها بتوانید از روزمرگی فاصله بگیرید، انرژی تازه بگیرید و با دیدی بازتر به زندگی نگاه کنید. چه در یک وبینار آنلاین باشید، چه در یک کارگاه حضوری یا همایش بزرگ، فلسفه‌ی ما همیشه یکی است: خلق تجربه‌هایی انسانی، زنده و تأثیرگذار. \n\nما باور داریم که یادگیری واقعی زمانی اتفاق می‌افتد که احساس و تفکر در کنار هم حرکت کنند. به همین دلیل، در رویدادهای هانیل فقط به انتقال اطلاعات بسنده نمی‌کنیم؛ بلکه تلاش می‌کنیم فضای گفتگو، هم‌دلی و الهام را زنده نگه داریم. هر سخنران، مربی یا مهمان در این رویدادها با نگاهی انسانی و زبانی ساده، شما را به دنیای تجربه‌های واقعی و قابل لمس می‌برد. \n\nموضوعات رویدادهای ما به اندازه‌ی زندگی گسترده‌اند. از کارگاه‌های رشد فردی و جلسات خودشناسی گرفته تا همایش‌های تخصصی در حوزه‌ی تکنولوژی، بازاریابی، طراحی، هنر و خانواده. در هر حوزه، ما تلاش می‌کنیم رویدادها را طوری طراحی کنیم که هم از نظر محتوایی غنی باشند و هم از نظر تجربه‌ی شرکت‌کننده، لذت‌بخش و یادماندنی.";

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
              {/* filter (left column) */}
              <div className="hidden lg:block w-[324px]">
                <EventDesktopFilter />
              </div>
              <div className="flex-1 lg:p-0">
                {/* DesktopSort (above list) */}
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

                {/* MobileSort and Filter */}
                <div className="lg:hidden">
                  {/* Filter chips when active */}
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
                          selectedCategories={selectedCategories}
                          selectedCities={selectedCities}
                          selectedPrice={selectedPrice}
                          selectedHoldingType={selectedHoldingType}
                          selectedTime={selectedTime}
                          selectedHasGift={selectedHasGift}
                          removeCategory={removeCategory}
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
                    loading={loading}
                    error={error || filterError}
                    urlParamsProcessed={true}
                  />
                </div>

                {/* Pagination */}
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
              <SeeMore text={seeMoreContent} maxHeight={150} />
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
      />
    </div>
  );
}

export default EventPage;
