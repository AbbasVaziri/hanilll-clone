import React from "react";

type Props<T> = {
  title: string;
  items: T[];
  renderItem: (item: T) => React.ReactNode;
  showAllHref?: string;
  maxItems?: number;
  className?: string;
  headerPaddingTop?: string;
};

function SearchSection<T>({
  title,
  items,
  renderItem,
  showAllHref,
  maxItems = 3,
  className = "",
}: Props<T>) {
  if (!items || items.length === 0) return null;

  return (
    <div className={className}>
      <div className="flex items-center gap-4 p-4">
        <span className="text-sm">{title}</span>
        <hr className="flex-1 border border-b-content-Disabled" />
      </div>

      <div className="px-4">
        {items.slice(0, maxItems).map((it, idx) => (
          <div key={(it as any)?._id ?? idx} className="">
            {renderItem(it)}
          </div>
        ))}

        {showAllHref && items.length > maxItems && (
          <div className="pt-2">
            <a
              href={showAllHref}
              className="w-full pt-2 pb-[10px] text-xs text-Primary-6 hover:bg-Primary-50 transition-colors font-medium block"
            >
              <div className="flex items-center gap-[10px]">
                <p>نمایش همه</p>
              </div>
            </a>
          </div>
        )}
      </div>
    </div>
  );
}

export default SearchSection;
