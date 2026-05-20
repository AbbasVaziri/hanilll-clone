"use client";
import React, { useState, useEffect, useCallback } from "react";
import { useMetadata } from "@/providers/MetadataProvider";
import SortComponent from "@/components/reusableComponents/Sort/Sort";
import Breadcrumb from "@/components/AllInstructor/Breadcrumb";
import { useSearchParams, useRouter } from "next/navigation";
import BreadcrumbCustom from "../reusableComponents/BreadcrumbCustom";
import InstructorsFilters from "./Filter/InstructorsFilters";
import MobileFiltersModal from "./Filter/MobileFiltersModal";
import MobileFilterBar from "./Filter/MobileFilterBar";
import InstructorsSearchAndSort from "./InstructorsSearchAndSort";
import InstructorsContent from "./InstructorsContent";
import { InstructorClass } from "@/types/Instructor";

export default function InstructorsPage() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const initialPage = Number(searchParams.get("page")) || 1;
  const [page, setPage] = useState(initialPage);

  const initialSort = searchParams.get("sort") || "popular";
  const [sort, setSort] = useState(initialSort);
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [showSortModal, setShowSortModal] = useState(false);
  const [showFilterModal, setShowFilterModal] = useState(false);
  const [searchResults, setSearchResults] = useState<InstructorClass[] | null>(
    null,
  );
  const [categories, setCategories] = useState<{ id: string; label: string }[]>(
    [],
  );

  const sortOptions = [
    { id: "popular", label: "محبوب‌ترین" },
    { id: "newest", label: "جدیدترین" },
    { id: "oldest", label: "قدیمی‌ترین" },
  ];

  useEffect(() => {
    if (categories.length === 0) return;

    const params = new URLSearchParams();

    const selectedLabels = categories
      .filter((cat) => selectedCategories.includes(cat.id))
      .map((cat) => cat.label.replace(/\s+/g, "-"));

    if (selectedLabels.length > 0) {
      params.set("category", selectedLabels.join(","));
    }

    if (sort !== "popular") {
      params.set("sort", sort);
    }

    if (page > 1) {
      params.set("page", page.toString());
    }

    router.replace(`?${params.toString()}`, { scroll: false });
  }, [page, sort, selectedCategories, categories]);

  const handleCategoryChange = useCallback((id: string) => {
    setSelectedCategories((prev) => {
      const newCategories = prev.includes(id)
        ? prev.filter((cat) => cat !== id)
        : [...prev, id];

      return newCategories;
    });
  }, []);

  const handleResetFilters = useCallback(() => {
    setSelectedCategories([]);
    setPage(1);
  }, []);

  const handleCategoriesLoad = useCallback(
    (loadedCategories: { id: string; label: string }[]) => {
      setCategories(loadedCategories);
    },
    [],
  );

  const handleClearCategories = useCallback(() => {
    setSelectedCategories([]);
  }, []);

  const handlePageReset = useCallback(() => {
    setPage(1);
  }, []);

  useEffect(() => {
    const categoryParam = searchParams.get("category");
    if (categoryParam && categories.length > 0) {
      const labelsFromUrl = categoryParam.split(",");
      const normalizedLabels = labelsFromUrl.map((label) =>
        label.replace(/-/g, " "),
      );

      const ids = categories
        .filter((cat) => normalizedLabels.includes(cat.label))
        .map((cat) => cat.id);

      setSelectedCategories(ids);
    }
  }, [categories, searchParams]);

  const routes = [
    { title: "خانه", link: "/" },
    { title: "مربیان", link: "/course" },
  ];

  const { setMetadata, resetMetadata } = useMetadata();
  useEffect(() => {
    setMetadata("همه مربیان | هانیل", "");
    return () => {
      resetMetadata();
    };
  }, [setMetadata, resetMetadata]);

  return (
    <div>
      <div className="bg-background max-w-[1440px] pt-3 pb-4 px-4 lg:px-[72px] mx-auto lg:hidden">
        <Breadcrumb href="/" label="مربیان" />
      </div>
      <div className="hidden lg:block bg-gray-100 pb-3 w-full ">
        <div className="max-w-[1440px] mx-auto px-4  lg:px-20 pt-3">
          <BreadcrumbCustom routes={routes} />
        </div>
      </div>

      <div className="min-h-screen rounded-t-4xl lg:rounded-t-none">
        <div className="max-w-[1440px] mx-auto rounded-t-4xl pt-6 lg:pb-[111px] lg:px-[72px] px-4 pb-[29px] flex gap-6">
          <InstructorsFilters
            selectedCategories={selectedCategories}
            onCategoryChange={handleCategoryChange}
            onResetFilters={handleResetFilters}
            onCategoriesLoad={handleCategoriesLoad}
          />
          <main className="flex-1 overflow-x-auto hide-scrollbar">
            <InstructorsSearchAndSort
              onSortChange={setSort}
              onSearchResults={setSearchResults}
              onClearCategories={handleClearCategories}
              onPageReset={handlePageReset}
            />
            <MobileFilterBar
              selectedCategories={selectedCategories}
              categories={categories}
              onShowSort={() => setShowSortModal(true)}
              onShowFilters={() => setShowFilterModal(true)}
              onCategoryRemove={handleCategoryChange}
            />

            <MobileFiltersModal
              isOpen={showFilterModal}
              onClose={() => setShowFilterModal(false)}
              categories={categories}
              selectedCategories={selectedCategories}
              onCategoryChange={handleCategoryChange}
              onResetFilters={handleResetFilters}
            />
            {showSortModal && (
              <div className="z-60">
                <SortComponent
                  options={sortOptions}
                  selectedOption={sort}
                  onOptionSelect={(id) => setSort(id)}
                  onClose={() => setShowSortModal(false)}
                />
              </div>
            )}
            <div className="lg:pt-6">
              <InstructorsContent
                searchResults={searchResults}
                selectedCategories={selectedCategories}
                sort={sort}
                currentPage={page}
                onPageChange={setPage}
              />
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}
