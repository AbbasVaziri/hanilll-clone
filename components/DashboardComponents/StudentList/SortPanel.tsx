import Close from "@/components/icons/Close";
import { SORT_OPTIONS, SortOption } from "@/types/StudentList";

const SortPanel = ({
  selectedOption,
  onSelect,
  onClose,
}: {
  selectedOption: SortOption;
  onSelect: (option: SortOption) => void;
  onClose: () => void;
}) => (
  <div className="fixed inset-0 z-[9999] bg-backdrop flex flex-col justify-end">
    <div className="bg-white rounded-t-2xl shadow-lg">
      <div className="flex justify-between border-b px-4 pt-6">
        <h2 className="text-lg font-medium text-right mb-4">
          مرتب سازی بر اساس
        </h2>
        <div onClick={onClose} className="cursor-pointer">
          <Close />
        </div>
      </div>
      <div className="space-y-4 px-4 py-7">
        {[
          { value: SORT_OPTIONS.PROGRESS, label: "درصد پیشرفت" },
          { value: SORT_OPTIONS.ENROLLMENT_DATE, label: "تاریخ ثبت‌نام" },
        ].map(({ value, label }) => (
          <label
            key={value}
            className="flex items-center gap-2 text-md cursor-pointer"
          >
            <input
              type="radio"
              name="sortOption"
              value={value}
              checked={selectedOption === value}
              onChange={() => {
                onSelect(value);
                onClose();
              }}
              className="form-radio h-4 w-4 text-Primary-6 accent-Primary-6"
            />
            <span>{label}</span>
          </label>
        ))}
      </div>
    </div>
  </div>
);

export default SortPanel;
