interface SelectedTagsDisplayProps {
  selectedTags: string[];
  onRemove: (tag: string) => void;
}

export const SelectedTagsDisplay = ({
  selectedTags,
  onRemove,
}: SelectedTagsDisplayProps) => {
  if (selectedTags.length === 0) return null;

  return (
    <div className="flex flex-wrap gap-2 mt-2">
      {selectedTags.map((tag, index) => (
        <div
          key={index}
          className="bg-cool-gray-light rounded-lg p-3 text-sm flex items-center gap-1"
        >
          <span>{tag}</span>
          <button
            type="button"
            onClick={() => onRemove(tag)}
            className="w-4 h-4 flex items-center justify-center rounded-full"
          >
            ×
          </button>
        </div>
      ))}
    </div>
  );
};
