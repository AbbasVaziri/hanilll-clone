"use client";

import { useEffect, useState } from "react";
import ApiClient from "@/service/ApiService";
import { useParams, useRouter } from "next/navigation";
import BreadcrumbCustom from "@/components/reusableComponents/BreadcrumbCustom";
import ShareBottomSheet from "@/components/episode/ShareBottomSheet";
import LoadingComponents from "@/components/Utils/Loading";
import MobileLayout from "@/components/episode/MobileLayout";
import DesktopLayout from "@/components/episode/DesktopLayout";
import {
  CourseData,
  Episode,
  Season,
  ChapterData,
  NavigationData,
  FileItem,
} from "@/types/Episode";
import { Course } from "@/types/course";

const apiClient = new ApiClient();

export default function EpisodePage() {
  const params = useParams();
  const router = useRouter();
  const courseId = params.id as string;
  const episodeId = params.episodeid as string;

  // State declarations
  const [course, setCourse] = useState<CourseData | null>(null);
  const [activeEpisode, setActiveEpisode] = useState<Episode | null>(null);
  const [activeSeasonIdx, setActiveSeasonIdx] = useState<number>(0);
  const [commentsCount, setCommentsCount] = useState<number>(0);
  const [recentCourse, setRecentCourse] = useState<Course[]>([]);
  const [activeTab, setActiveTab] = useState<string>("chapters");
  const [isShareOpen, setIsShareOpen] = useState<boolean>(false);
  const [seenEpisodes, setSeenEpisodes] = useState<string[]>([]);
  const [navigation, setNavigation] = useState<NavigationData>({
    previousEpisodeId: null,
    nextEpisodeId: null,
  });

  // All useEffect hooks remain the same
  useEffect(() => {
    const fetchData = async () => {
      try {
        const result = (await apiClient.get(`courses/${courseId}`)) as any;
        const courseData = (result?.data?.data as CourseData) || null;
        setCourse(courseData);

        if (!courseData) return;

        let foundEpisode: Episode | null = null;
        let foundSeasonIdx = 0;
        courseData.seasons.forEach((season: Season, sIdx: number) => {
          const eIdx = season.episodes.findIndex(
            (ep: Episode) => ep._id === episodeId,
          );
          if (eIdx !== -1) {
            foundEpisode = season.episodes[eIdx];
            foundSeasonIdx = sIdx;
          }
        });

        setActiveEpisode(foundEpisode);
        setActiveSeasonIdx(foundSeasonIdx);
      } catch (error) {
        setCourse(null);
        setActiveEpisode(null);
      }
    };
    if (courseId && episodeId) fetchData();
  }, [courseId, episodeId]);

  useEffect(() => {
    const fetchCommentsCount = async () => {
      try {
        const res = (await apiClient.get(
          `/comments?episodeID=${episodeId}&status=approve`,
        )) as any;
        const total = res?.data?.total ?? 0;
        setCommentsCount(total);
      } catch (e) {
        setCommentsCount(0);
      }
    };

    if (courseId) fetchCommentsCount();
  }, [courseId]);

  useEffect(() => {
    const fetchRelatedCourses = async () => {
      try {
        const result = (await apiClient.get(
          `courses?categoryID=${course?.course?.categoryID?._id}&status=approve&open[categoryID]&open[instructorID]`,
        )) as any;

        const filterRecentCourse = result?.data?.data?.courses.filter(
          (item: any) => item?._id !== course?.course?._id,
        );
        setRecentCourse(filterRecentCourse || []);
      } catch (error) {
        console.error("Error fetching related courses:", error);
      }
    };

    if (course?.course?.instructorID?._id) {
      fetchRelatedCourses();
    }
  }, [course?.course?.instructorID?._id]);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("seenEpisodes") || "[]");
    setSeenEpisodes(stored);
  }, []);

  useEffect(() => {
    const fetchNavigationData = async () => {
      if (!episodeId) return;

      try {
        const result = (await apiClient.get(`episodes/${episodeId}`)) as any;
        const navigationData = result?.data?.data?.navigation;

        if (navigationData) {
          setNavigation({
            previousEpisodeId: navigationData.previousEpisodeId,
            nextEpisodeId: navigationData.nextEpisodeId,
          });
        }
      } catch (error) {
        console.error("Error fetching navigation data:", error);
        setNavigation({ previousEpisodeId: null, nextEpisodeId: null });
      }
    };

    fetchNavigationData();
  }, [episodeId]);

  // Disable context menu and specific keyboard shortcuts (F12, dev tools, view source)
  useEffect(() => {
    const disableContextMenu = (e: Event) => {
      e.preventDefault();
    };

    const handler = (e: KeyboardEvent) => {
      // F12
      if (e.code === "F12") {
        e.preventDefault();
        return;
      }

      // Ctrl + Shift + I / J / C
      if (
        e.ctrlKey &&
        e.shiftKey &&
        (e.code === "KeyI" || e.code === "KeyJ" || e.code === "KeyC")
      ) {
        e.preventDefault();
        return;
      }

      // Ctrl + U
      if (e.ctrlKey && e.code === "KeyU") {
        e.preventDefault();
        return;
      }
    };
    document.addEventListener("contextmenu", disableContextMenu);
    document.addEventListener("keydown", handler, { capture: true });

    return () => {
      document.removeEventListener("contextmenu", disableContextMenu);
      document.removeEventListener("keydown", handler, { capture: true });
    };
  }, []);

  const handleEpisodeSelect = (seasonIdx: number, episodeIdx: number) => {
    const selectedEpisode =
      course?.seasons?.[seasonIdx]?.episodes?.[episodeIdx];
    if (selectedEpisode) {
      router.push(`/course/${courseId}/${selectedEpisode._id}`);
    }
  };

  const formatDuration = (seconds?: number): string => {
    if (!seconds || isNaN(seconds)) return "";
    if (seconds < 60) {
      return `${Math.floor(seconds)} ثانیه`;
    } else {
      return `${Math.round(seconds / 60)} دقیقه`;
    }
  };

  const convertTimestampToDate = (timestamp: any): string => {
    if (!timestamp) return "";

    if (timestamp instanceof Date) {
      return timestamp.toLocaleDateString("fa-IR");
    }

    const numTimestamp = Number(timestamp);
    if (isNaN(numTimestamp)) return "";

    const dateTimestamp =
      numTimestamp < 10000000000 ? numTimestamp * 1000 : numTimestamp;
    return new Date(dateTimestamp).toLocaleDateString("fa-IR");
  };

  // Prepare data
  const chapters: ChapterData[] = (course?.seasons || []).map(
    (season: Season, index: number) => ({
      id: index,
      title: season.title,
      episodes: (season.episodes || []).map((ep: Episode, epIndex: number) => ({
        id: epIndex,
        title: ep.title,
        duration: formatDuration(ep.videoDuration),
        attachments: ep.attachments ? ep.attachments.length : 0,
        seen: ep._id ? seenEpisodes.includes(ep._id) : false,
      })),
    }),
  );

  const convertTimestampToMilliseconds = (timestamp: any): number => {
    if (!timestamp) return 0;
    const numTimestamp = Number(timestamp);
    if (isNaN(numTimestamp)) return 0;

    return numTimestamp < 10000000000 ? numTimestamp * 1000 : numTimestamp;
  };

  if (!course || !activeEpisode) return <LoadingComponents />;
  if (course?.hasFullAccess === false) return <LoadingComponents />;

  const activeEpisodeIdx =
    course?.seasons?.[activeSeasonIdx]?.episodes?.findIndex(
      (ep: Episode) => ep._id === episodeId,
    ) ?? 0;

  const courseFiles: FileItem[] = (course?.course?.attachments || []).map(
    (attachment) => ({
      fileName: attachment.fileName,
      fileUrl: attachment.fileUrl,
      fileSize: (attachment as any).fileSize,
    }),
  );

  const episodeFiles: FileItem[] = (activeEpisode?.attachments || []).map(
    (attachment) => {
      return {
        fileName: attachment.fileName || "",
        fileUrl: attachment.fileUrl,
        fileSize: attachment.fileSize,
      };
    },
  );

  const episodeDataProps = {
    videoUrl: activeEpisode?.video || "",
    commentsCount,
    title: activeEpisode?.title || "",
    category: course?.course?.categoryID?.title || "",
    publishDate: convertTimestampToDate(course?.course?.createdDate),
    duration: formatDuration(activeEpisode?.videoDuration),
    seasonDescription: activeEpisode?.description
      ? `<div class="text-right">${activeEpisode.description}</div>`
      : "",
    learnings: "",
    createdDate: convertTimestampToMilliseconds(course?.course?.createdDate),
    episodeId: activeEpisode?._id || "",
    activeTab,
    onShareClick: () => setIsShareOpen(true),
    seasonIdx: activeSeasonIdx,
    episodeIdx: activeEpisodeIdx,
    navigation,
    courseSlug: course?.course?.slug,
  };

  const routes = [
    { title: "خانه", link: "/" },
    { title: "دوره‌ها", link: "/course" },
    { title: course?.course?.title || "", link: `/course/${courseId}` },
    { title: activeEpisode?.title || "", link: "#" },
  ];

  const commonProps = {
    episodeDataProps,
    chapters,
    onEpisodeSelect: handleEpisodeSelect,
    activeSeasonIdx,
    activeEpisodeIdx,
    episodeFiles,
    courseFiles,
    course,
    episodeId,
    recentCourse,
  };

  return (
    <div className="bg-white lg:bg-bg-light">
      <div className="bg-background py-3 px-4 lg:pr-[72px] lg:mx-auto lg:max-w-[1440px]">
        <BreadcrumbCustom routes={routes} />
      </div>

      <ShareBottomSheet
        open={isShareOpen}
        onClose={() => setIsShareOpen(false)}
        title={course?.course?.title || ""}
        url={typeof window !== "undefined" ? window.location.href : ""}
      />

      {/* Mobile Layout */}
      <div className="block lg:hidden">
        <MobileLayout
          {...commonProps}
          activeTab={activeTab}
          setActiveTab={setActiveTab}
        />
      </div>

      {/* Desktop Layout */}
      <div className="hidden lg:block">
        <DesktopLayout {...commonProps} />
      </div>
    </div>
  );
}
