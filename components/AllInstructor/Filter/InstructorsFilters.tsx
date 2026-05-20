import React, { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { RootState, AppDispatch } from "@/store/store";
import { fetchCategories } from "@/store/categorySlice";

interface Props {
  selectedCategories: string[];
  onCategoryChange: (id: string) => void;
  onResetFilters: () => void;
  onCategoriesLoad: (categories: { id: string; label: string }[]) => void;
}

export default function InstructorsFilters({
  selectedCategories,
  onCategoryChange,
  onResetFilters,
  onCategoriesLoad,
}: Props) {
  const { categories: reduxCategories } = useSelector(
    (state: RootState) => state.category,
  );
  const dispatch = useDispatch<AppDispatch>();

  useEffect(() => {
    // Fetch categories
    const fetchCategoriesData = async () => {
      try {
        dispatch(fetchCategories());
      } catch (error) {
        console.error("خطا در گرفتن دسته‌بندی‌ها:", error);
      }
    };
    fetchCategoriesData();
  }, [dispatch]);

  useEffect(() => {
    if (reduxCategories.length > 0) {
      const transformedCategories = reduxCategories.map((cat) => ({
        id: cat._id,
        label: cat.title,
      }));
      onCategoriesLoad(transformedCategories);
    }
  }, [reduxCategories]);

  return (
    <aside className="hidden lg:block w-[324px] shrink-0">
      <div className="border border-Neutral-6 rounded-xl bg-white">
        <div className="flex items-center justify-between px-4 py-5 border-b border-Neutral-6">
          <span className="text-lg font-medium">فیلترها</span>
          <button
            className="text-Primary-6 text-xs cursor-pointer"
            onClick={onResetFilters}
          >
            بازنشانی
          </button>
        </div>
        <div className="p-4">
          <h3 className="text-base font-medium pb-2">دسته‌بندی‌ها</h3>
          <div className="text-xs flex flex-col">
            {reduxCategories.map((cat) => (
              <label
                key={cat._id}
                className="flex items-center gap-2 font-normal py-3"
              >
                <input
                  type="checkbox"
                  checked={selectedCategories.includes(cat._id)}
                  onChange={() => onCategoryChange(cat._id)}
                  className="accent-Primary-6 w-4 h-4 rounded-lg cursor-pointer border border-Neutral-6"
                />
                <span>{cat.title}</span>
              </label>
            ))}
          </div>
        </div>
      </div>
    </aside>
  );
}
