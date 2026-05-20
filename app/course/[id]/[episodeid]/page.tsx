"use client";

import { useEffect } from "react";
import { useParams } from "next/navigation";
import ProtectedRoute from "@/components/Auth/ProtectedRoute";
import EpisodePage from "@/components/episode/EpisodePage";
import { useFetchMetaData } from "@/components/hooks/useFetchMetaData";
import LoadingComponents from "@/components/Utils/Loading";
import { useMetadata } from "@/providers/MetadataProvider";

type Episode = { _id?: string; id?: string; slug?: string; title: string };
type Season = { episodes?: Episode[] | null };
type Course = {
  _id: string;
  title: string;
  description?: string;
  seasons?: Season[] | null;
};

function pickEpisodeId(params: Record<string, string>): string {
  return params.episodeid ?? params.episodeId ?? params.eid ?? "";
}

function findEpisode(
  seasons: Season[] | null | undefined,
  needle: string,
): Episode | undefined {
  if (!seasons || !needle) return undefined;
  for (const s of seasons) {
    const eps = Array.isArray(s?.episodes) ? (s.episodes as Episode[]) : [];
    const hit = eps.find((ep) => {
      const epId = ep._id ?? ep.id;
      const epSlug = ep.slug;
      return (
        String(epId) === String(needle) ||
        (epSlug && String(epSlug) === String(needle))
      );
    });
    if (hit) return hit;
  }
  return undefined;
}

export default function Page() {
  const params = useParams() as Record<string, string>;
  const courseId = params.id ?? params.courseId ?? "";
  const episodeKey = pickEpisodeId(params);

  const { setMetadata } = useMetadata();

  const {
    data: item,
    loading,
    error,
  } = useFetchMetaData<any>({
    endpoint: "courses",
    slug: courseId,
    defaultTitle: "قسمت | هانیل",
    defaultDesc: "مشاهده قسمت دوره در هانیل.",
  });

  const data = (item ?? {}) as { course?: Course; seasons?: Season[] };
  const course: Course | undefined = data?.course;
  const seasonsFromCourse = (course?.seasons ?? []) as Season[];
  const seasonsFromRoot = (data?.seasons ?? []) as Season[];
  const seasons = seasonsFromCourse.length
    ? seasonsFromCourse
    : seasonsFromRoot;
  const episode = findEpisode(seasons, episodeKey);

  useEffect(() => {
    let newTitle = "قسمت | هانیل";
    let newDesc = "مشاهده قسمت دوره در هانیل.";

    if (!item && !loading) {
      newTitle = "دوره یافت نشد | هانیل";
      newDesc = "دوره‌ای با این شناسه پیدا نشد.";
    } else if (loading) {
      newTitle = "قسمت | هانیل";
      newDesc = "مشاهده قسمت دوره در هانیل.";
    } else if (!course) {
      newTitle = "دوره یافت نشد | هانیل";
      newDesc = "دوره‌ای با این شناسه پیدا نشد.";
    } else if (!episode) {
      newTitle = `قسمت یافت نشد - ${course.title} | هانیل`;
      newDesc =
        course.description ||
        `قسمتی با این شناسه در دوره «${course.title}» پیدا نشد.`;
    } else {
      newTitle = `${episode.title} - ${course.title} | هانیل`;
      newDesc = course.description || `دوره آموزشی ${course.title} در هانیل.`;
    }

    setMetadata(newTitle, newDesc);
  }, [item, loading, course, episode, setMetadata]);

  if (loading) return <LoadingComponents />;
  if (error)
    return (
      <p className=" w-screen h-[50dvh] flex items-center justify-center">
        {String(error)}
      </p>
    );

  return (
    <ProtectedRoute>
      <EpisodePage />
    </ProtectedRoute>
  );
}
