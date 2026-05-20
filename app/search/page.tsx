"use client";

import { Suspense, useEffect } from "react";
import SearchPage from "@/searcham/SearchPage";
import { useMetadata } from "@/providers/MetadataProvider";

function SearchPageContent() {
  const { setMetadata } = useMetadata();

  useEffect(() => {
    setMetadata("جستجو | هانیل", "جستجو در دوره‌ها، مربیان و رویدادهای هانیل");
  }, [setMetadata]);

  return <SearchPage showHeader={true} showTabs={true} filterSections={[]} />;
}

export default function Search() {
  return (
    <Suspense
      fallback={
        <div className="bg-bg-background">
          <div className="fixed inset-0 flex items-center justify-center bg-white bg-opacity-80 z-50">
            <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-Primary-6"></div>
          </div>
        </div>
      }
    >
      <SearchPageContent />
    </Suspense>
  );
}
