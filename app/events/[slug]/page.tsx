"use client";
import { useCallback, useEffect, useMemo, useState } from "react";
import MainContent from "@/components/Event/SingleEvent/MainContentDesktop";
import SideBar from "@/components/Event/SideBar";
import { useFetchMetaData } from "@/components/hooks/useFetchMetaData";
import BreadcrumbCustom from "@/components/reusableComponents/BreadcrumbCustom";
import LoadingComponents from "@/components/Utils/Loading";
import HeroSection from "@/components/Event/heroSection";
import { EventData } from "@/types/event";
import { NextPage } from "next";
import { useParams } from "next/navigation";
import SideBarMobile from "@/components/Event/SideBarMobile";
import LoginLinkCart from "@/components/Event/SingleEvent/LoginLinkCart";
import MainContentMobile from "@/components/Event/SingleEvent/MainContentMobile";
import EventCrousel from "@/components/Event/EventCarousel";
import EventSeason from "@/components/Event/SingleEvent/EventSeason";
import EventSchema from "@/components/Event/SingleEvent/EventSchema";
import SliderBlog from "@/components/Event/SliderBlog";
import { BlogType } from "@/types/Blog";

const Page: NextPage = () => {
  const { slug } = useParams<{ slug: string }>();
  const [blogs, setBlogs] = useState<BlogType[]>([]);
  const {
    data: event,
    loading,
    error,
  } = useFetchMetaData<EventData>({
    endpoint: "events",
    slug,
    defaultTitle: "رویداد | هانیل",
    defaultDesc: "مشاهده اطلاعات رویداد در هانیل.",
    getTitle: (e) => `رویداد ${e?.event.title} | هانیل`,
    getDescription: (e) => e?.event.metaDescription,
  });

  useEffect(() => {
    const fetchBlog = async () => {
      try {
        const response = await fetch(
          "https://hanil.life/blog/wp-json/custom/v1/author-posts/content",
        );

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();

        setBlogs(data);
      } catch (err) {
        console.error("Error fetching blogs:", err);
      }
    };

    if (blogs?.length === 0) {
      fetchBlog();
    }
  }, [blogs?.length]);

  const [visibleSections, setVisibleSections] = useState<
    Record<string, boolean>
  >({
    share: true,
  });

  const handleSectionVisibilityChange = useCallback(
    (sectionId: string, isVisible: boolean) => {
      setVisibleSections((prev) => {
        if (prev[sectionId] === isVisible) return prev;
        return { ...prev, [sectionId]: isVisible };
      });
    },
    [],
  );

  const mobileSeasons = useMemo(() => {
    const sections = [
      { title: "بلیت", link: "tickets" },
      { title: "جلسه ها", link: "sessions" },
      { title: "توضیحات", link: "description" },
      { title: "مربی", link: "instructor" },
      { title: "همراهان", link: "companions" },
      { title: "اشتراک گذاری", link: "share" },
    ] as const;

    return sections.filter((section) => visibleSections[section.link]);
  }, [visibleSections]);

  const defaultMobileSeason = mobileSeasons[0]?.link ?? "tickets";

  const routes = [
    { title: "خانه", link: "/" },
    { title: "رویداد‌ها", link: "/events" },
    { title: event?.event?.title ?? "", link: "#" },
  ];
  const instructorId = event?.event?.instructors?.[0]?.instructorID?._id;

  if (loading) return <LoadingComponents />;
  if (error || !event)
    return (
      <p className=" w-screen h-[50dvh] flex items-center justify-center">
        {error}
      </p>
    );
  return (
    <>
      <div className="bg-background">
        <div className="mx-6 lg:mx-[72px] py-3 text-right max-w-[1368px] 2xl:mx-auto 2xl:px-9">
          <BreadcrumbCustom routes={routes} />
        </div>
        {/* Hero Section */}
        {event?.event && (
          <HeroSection
            event={event.event}
            eventPrice={event.event.minimumPrice}
          />
        )}

        {/* Mobile View */}
        <div className="lg:hidden block">
          <LoginLinkCart
            title={event?.event?.title ?? ""}
            link={event?.event?.nextSessionLink}
            isEnrolled={event?.event?.isEnrolled}
          />
          {mobileSeasons.length > 0 && (
            <div className="px-4 my-4 sticky top-[75px] z-10">
              <EventSeason
                seasons={mobileSeasons}
                default={defaultMobileSeason}
              />
            </div>
          )}
          <MainContentMobile
            event={event?.event}
            className="w-full"
            onSectionVisibilityChange={handleSectionVisibilityChange}
          />
          <SideBarMobile
            event={event?.event}
            onSectionVisibilityChange={handleSectionVisibilityChange}
          />
          <div className="bg-white rounded-4xl mt-5 px-4 lg:px-8">
            <SliderBlog items={!!blogs ? blogs : []} title="مجله ها" />
          </div>
        </div>
        {/* Desktop View */}
        <div className="hidden lg:block rounded-t-4xl -mt-10 px-[84px] py-10 bg-background">
          <div className="max-w-[1368px] mx-auto flex gap-6 justify-center">
            <SideBar event={event?.event} />
            <MainContent event={event?.event} className="w-8/12" />
          </div>
          <div className="bg-white rounded-4xl mt-5 px-4 lg:px-8 max-w-[1368px] mx-auto">
            <SliderBlog items={blogs} title="مجله ها" />
          </div>
        </div>
        {instructorId && (
          <div className="bg-white">
            <EventCrousel
              instructorID={instructorId}
              title="سایر رویدادهای مربی "
              link="/events"
            />
          </div>
        )}
      </div>
      {event?.event && <EventSchema event={event?.event} />}
    </>
  );
};

export default Page;
