import { useState, useEffect } from "react";

interface Category {
  _id: string;
  title: string;
}

interface Instructor {
  _id: string;
  displayName: string;
  expertise: string;
}

const slugify = (text: string) => {
  return text
    .toString()
    .toLowerCase()
    .replace(/\s+/g, "-")
    .replace(/[^\u0100-\uFFFF\w\-]/g, "-")
    .replace(/\-\-+/g, "-")
    .replace(/^-+/, "")
    .replace(/-+$/, "");
};

export const useSlugMapping = (
  categories: Category[],
  availableInstructors: Instructor[],
) => {
  const [categoryNameMap, setCategoryNameMap] = useState<
    Record<string, string>
  >({});
  const [categoryIdMap, setCategoryIdMap] = useState<Record<string, string>>(
    {},
  );
  const [instructorNameMap, setInstructorNameMap] = useState<
    Record<string, string>
  >({});
  const [instructorIdMap, setInstructorIdMap] = useState<
    Record<string, string>
  >({});

  useEffect(() => {
    const catNameMap: Record<string, string> = {};
    const catIdMap: Record<string, string> = {};

    categories.forEach((category) => {
      catNameMap[category._id] = category.title;
      catIdMap[slugify(category.title)] = category._id;
    });

    setCategoryNameMap(catNameMap);
    setCategoryIdMap(catIdMap);

    const instNameMap: Record<string, string> = {};
    const instIdMap: Record<string, string> = {};

    availableInstructors.forEach((instructor) => {
      const name = instructor.displayName || instructor.expertise || "استاد";
      instNameMap[instructor._id] = name;
      instIdMap[slugify(name)] = instructor._id;
    });

    setInstructorNameMap(instNameMap);
    setInstructorIdMap(instIdMap);
  }, [categories, availableInstructors]);

  return {
    categoryNameMap,
    categoryIdMap,
    instructorNameMap,
    instructorIdMap,
  };
};

export { slugify };
