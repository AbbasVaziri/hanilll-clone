"use client";

import { useMemo, useEffect } from "react";
import { useParams, useSearchParams } from "next/navigation";
import { useFetchMetaData } from "@/components/hooks/useFetchMetaData";
import { useMetadata } from "@/providers/MetadataProvider";
import LoadingComponents from "@/components/Utils/Loading";
import CategoriesContent from "@/components/Course/CategoriesContent";

function slugify(text: string): string {
  return text.replace(/\s+/g, "-").trim();
}

export default function Page() {
  const { slug } = useParams<{ slug: string }>();
  const search = useSearchParams();
  const decoded = slug ? decodeURIComponent(slug) : "";

  const { data, loading, error } = useFetchMetaData<any>({
    endpoint: "categories",
    defaultTitle: "دوره‌ها | هانیل",
    defaultDesc: "لیست دوره‌های آموزشی در هانیل.",
  });

  const { setMetadata } = useMetadata();

  const categories = useMemo(
    () => (data && (data as any).categories) || [],
    [data],
  );
  const match = useMemo(
    () => categories.find((cat: any) => slugify(cat.title) === decoded),
    [categories, decoded],
  );

  useEffect(() => {
    if (match) {
      setMetadata(
        `همه دوره‌های ${match.title} | هانیل`,
        `${match.description}`,
      );
    }
  }, [match, setMetadata]);

  if (loading) return <LoadingComponents />;
  if (error)
    return (
      <p className=" w-screen h-[50dvh] flex items-center justify-center">
        {String(error)}
      </p>
    );

  return (
    <div>
      <CategoriesContent searchParams={Object.fromEntries(search.entries())} />
    </div>
  );
}
