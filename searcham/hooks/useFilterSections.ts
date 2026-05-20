import { useMemo } from "react";
import { useRouter, ReadonlyURLSearchParams } from "next/navigation";
import { slugify } from "./useSlugMapping";

interface Category {
  _id: string;
  title: string;
}

interface Instructor {
  _id: string;
  displayName: string;
  expertise: string;
}

interface Province {
  _id: string;
  name: string;
  nameFa: string;
}

export const useFilterSections = (
  categories: Category[],
  categoriesLoading: boolean,
  selectedCategories: string[],
  availableInstructors: Instructor[],
  instructorsLoading: boolean,
  selectedInstructors: string[],
  selectedPrice: string | null,
  selectedPrerequisite: string | null,
  searchParams: ReadonlyURLSearchParams,
  router: ReturnType<typeof useRouter>,
  selectedEventType?: string | null,
  selectedTimeRange?: string | null,
  selectedGift?: string | null,
  selectedLocations?: string[],
  availableProvinces?: Province[],
  provincesLoading?: boolean,
) => {
  const courseFilterSections = useMemo(() => {
    const sections = [
      {
        key: "category" as const,
        title: "دسته‌بندی‌ها",
        options: categories.map((cat) => ({
          id: cat._id,
          label: cat.title,
        })),
        selectedOptions: selectedCategories,
        onOptionSelect: (id: string) => {
          const params = new URLSearchParams(searchParams.toString());
          const newCategories = selectedCategories.includes(id)
            ? selectedCategories.filter((catId) => catId !== id)
            : [...selectedCategories, id];

          if (newCategories.length > 0) {
            const categorySlugs = newCategories.map((catId) => {
              const category = categories.find((cat) => cat._id === catId);
              return category ? slugify(category.title) : catId;
            });
            params.set("category", categorySlugs.join(","));
          } else {
            params.delete("category");
          }
          params.set("page", "1");
          router.push(`/search?${params.toString()}`);
        },
        isLoading: categoriesLoading,
        singleSelect: false,
        hasSearch: false,
      },
      {
        key: "instructor" as const,
        title: "مربیان",
        options: availableInstructors.map((instructor) => ({
          id: instructor._id,
          label: instructor.displayName || instructor.expertise || "استاد",
        })),
        selectedOptions: selectedInstructors,
        onOptionSelect: (id: string) => {
          const params = new URLSearchParams(searchParams.toString());
          const newInstructors = selectedInstructors.includes(id)
            ? selectedInstructors.filter((instId) => instId !== id)
            : [...selectedInstructors, id];

          if (newInstructors.length > 0) {
            const instructorSlugs = newInstructors.map((instId) => {
              const instructor = availableInstructors.find(
                (inst) => inst._id === instId,
              );
              const name =
                instructor?.displayName || instructor?.expertise || "استاد";
              return slugify(name);
            });
            params.set("instructor", instructorSlugs.join(","));
          } else {
            params.delete("instructor");
          }
          params.set("page", "1");
          router.push(`/search?${params.toString()}`);
        },
        isLoading: instructorsLoading,
        singleSelect: false,
        hasSearch: true,
      },
      {
        key: "price" as const,
        title: "قیمت",
        options: [
          { id: "free", label: "رایگان" },
          { id: "paid", label: "غیر رایگان" },
        ],
        selectedOptions: selectedPrice ? [selectedPrice] : [],
        onOptionSelect: (id: string) => {
          const params = new URLSearchParams(searchParams.toString());
          const newPrice = selectedPrice === id ? null : id;

          if (newPrice) {
            params.set("price", newPrice);
          } else {
            params.delete("price");
          }
          params.set("page", "1");
          router.push(`/search?${params.toString()}`);
        },
        singleSelect: true,
        hasSearch: false,
      },
      {
        key: "prerequisite" as const,
        title: "پیش‌نیاز",
        options: [
          { id: "has", label: "دارد", displayLabel: "پیش نیاز دارد" },
          { id: "none", label: "ندارد", displayLabel: "پیش نیاز ندارد" },
        ],
        selectedOptions: selectedPrerequisite ? [selectedPrerequisite] : [],
        onOptionSelect: (id: string) => {
          const params = new URLSearchParams(searchParams.toString());
          const newPrerequisite = selectedPrerequisite === id ? null : id;

          if (newPrerequisite) {
            params.set("prerequisite", newPrerequisite);
          } else {
            params.delete("prerequisite");
          }
          params.set("page", "1");
          router.push(`/search?${params.toString()}`);
        },
        singleSelect: true,
        hasSearch: false,
      },
    ];

    return sections;
  }, [
    categories,
    categoriesLoading,
    selectedCategories,
    availableInstructors,
    instructorsLoading,
    selectedInstructors,
    selectedPrice,
    selectedPrerequisite,
    searchParams,
    router,
  ]);

  const eventFilterSections = useMemo(() => {
    const sections = [
      {
        key: "category" as const,
        title: "دسته‌بندی‌ها",
        options: categories.map((cat) => ({
          id: cat._id,
          label: cat.title,
        })),
        selectedOptions: selectedCategories,
        onOptionSelect: (id: string) => {
          const params = new URLSearchParams(searchParams.toString());
          const newCategories = selectedCategories.includes(id)
            ? selectedCategories.filter((catId) => catId !== id)
            : [...selectedCategories, id];

          if (newCategories.length > 0) {
            const categorySlugs = newCategories.map((catId) => {
              const category = categories.find((cat) => cat._id === catId);
              return category ? slugify(category.title) : catId;
            });
            params.set("category", categorySlugs.join(","));
          } else {
            params.delete("category");
          }
          params.set("page", "1");
          router.push(`/search?${params.toString()}`);
        },
        isLoading: categoriesLoading,
        singleSelect: false,
        hasSearch: false,
      },
      {
        key: "price" as const,
        title: "قیمت",
        options: [
          { id: "free", label: "رایگان" },
          { id: "paid", label: "غیر رایگان" },
        ],
        selectedOptions: selectedPrice ? [selectedPrice] : [],
        onOptionSelect: (id: string) => {
          const params = new URLSearchParams(searchParams.toString());
          const newPrice = selectedPrice === id ? null : id;

          if (newPrice) {
            params.set("price", newPrice);
          } else {
            params.delete("price");
          }
          params.set("page", "1");
          router.push(`/search?${params.toString()}`);
        },
        singleSelect: true,
        hasSearch: false,
      },
      {
        key: "eventType" as const,
        title: "نحوه برگزاری",
        options: [
          { id: "all", label: "همه" },
          { id: "online", label: "آنلاین" },
          { id: "offline", label: "حضوری" },
          { id: "hybrid", label: "حضوری و آنلاین" },
        ],
        selectedOptions: selectedEventType ? [selectedEventType] : [],
        onOptionSelect: (id: string) => {
          const params = new URLSearchParams(searchParams.toString());
          const newEventType = selectedEventType === id ? null : id;

          if (newEventType) {
            params.set("eventType", newEventType);
          } else {
            params.delete("eventType");
          }
          params.set("page", "1");
          router.push(`/search?${params.toString()}`);
        },
        singleSelect: true,
        hasSearch: false,
      },
      {
        key: "timeRange" as const,
        title: "زمان برگزاری",
        options: [
          { id: "today", label: "امروز" },
          { id: "week", label: "این هفته" },
          { id: "month", label: "این ماه" },
          { id: "upcoming", label: "آینده" },
        ],
        selectedOptions: selectedTimeRange ? [selectedTimeRange] : [],
        onOptionSelect: (id: string) => {
          const params = new URLSearchParams(searchParams.toString());
          const newTimeRange = selectedTimeRange === id ? null : id;

          if (newTimeRange) {
            params.set("timeRange", newTimeRange);
          } else {
            params.delete("timeRange");
          }
          params.set("page", "1");
          router.push(`/search?${params.toString()}`);
        },
        singleSelect: true,
        hasSearch: false,
      },
      {
        key: "gift" as const,
        title: "دوره هدیه",
        options: [
          { id: "yes", label: "دارد" },
          { id: "no", label: "ندارد" },
        ],
        selectedOptions: selectedGift ? [selectedGift] : [],
        onOptionSelect: (id: string) => {
          const params = new URLSearchParams(searchParams.toString());
          const newGift = selectedGift === id ? null : id;

          if (newGift) {
            params.set("gift", newGift);
          } else {
            params.delete("gift");
          }
          params.set("page", "1");
          router.push(`/search?${params.toString()}`);
        },
        singleSelect: true,
        hasSearch: false,
      },
      {
        key: "location" as const,
        title: "محل برگزاری",
        options:
          availableProvinces?.map((province) => ({
            id: province._id,
            label: province.nameFa || province.name,
          })) || [],
        selectedOptions: selectedLocations || [],
        onOptionSelect: (id: string) => {
          if (!selectedLocations) return;

          const params = new URLSearchParams(searchParams.toString());
          const newLocations = selectedLocations.includes(id)
            ? selectedLocations.filter((locId) => locId !== id)
            : [...selectedLocations, id];

          if (newLocations.length > 0) {
            const locationNames = newLocations.map((locId) => {
              const province = availableProvinces?.find((p) => p._id === locId);
              return province ? province.nameFa || province.name : locId;
            });
            params.set("location", locationNames.join(","));
          } else {
            params.delete("location");
          }
          params.set("page", "1");
          router.push(`/search?${params.toString()}`);
        },
        isLoading: provincesLoading,
        singleSelect: false,
        hasSearch: true,
      },
    ];

    return sections;
  }, [
    categories,
    categoriesLoading,
    selectedCategories,
    selectedPrice,
    selectedEventType,
    selectedTimeRange,
    selectedGift,
    selectedLocations,
    availableProvinces,
    provincesLoading,
    searchParams,
    router,
  ]);

  return {
    courseFilterSections,
    eventFilterSections,
  };
};
