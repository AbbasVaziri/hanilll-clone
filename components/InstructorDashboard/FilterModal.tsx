import CourseFilters from "@/components/reusableComponents/Filters/CourseFilters";

interface FilterModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedStatus: string[];
  selectedCategories: string[];
  onStatusSelect: (statusId: string) => void;
  onCategorySelect: (categoryId: string) => void;
  onResetAll: () => void;
  categories: { _id: string; title: string }[];
}

export { STATUS_OPTIONS };

const STATUS_OPTIONS = [
  { id: "pending", label: "در حال بررسی" },
  { id: "approve", label: "منتشر شده" },
  { id: "reject", label: "تایید نشده" },
  { id: "hidden", label: "عدم نمایش" },
  { id: "draft", label: "پیش نویس" },
];

export default function FilterModal({
  isOpen,
  onClose,
  selectedStatus,
  selectedCategories,
  onStatusSelect,
  onCategorySelect,
  onResetAll,
  categories,
}: FilterModalProps) {
  const filterSections = [
    {
      key: "status" as const,
      title: "وضعیت",
      options: STATUS_OPTIONS,
      selectedOptions: selectedStatus,
      onOptionSelect: onStatusSelect,
      singleSelect: false,
      hasSearch: false,
    },
    {
      key: "category" as const,
      title: "دسته بندی",
      options: categories.map((category) => ({
        id: category._id,
        label: category.title,
      })),
      selectedOptions: selectedCategories,
      onOptionSelect: onCategorySelect,
      singleSelect: false,
      hasSearch: false,
    },
  ];

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 flex items-center justify-center bg-black/30"
      onClick={onClose}
    >
      <div
        className="w-[375px] h-[600px] mt-20 bg-white rounded-lg shadow-lg pointer-events-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <CourseFilters
          title="فیلترها"
          sections={filterSections}
          onClose={onClose}
          onResetAll={onResetAll}
        />
      </div>
    </div>
  );
}
