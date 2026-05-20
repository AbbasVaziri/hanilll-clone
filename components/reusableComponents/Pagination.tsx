import { ChevronLeft, ChevronRight, MoreHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";

interface PaginationProps {
  totalItems?: number;
  totalPages?: number;
  itemsPerPage?: number;
  currentPage: number;
  onPageChange: (page: number) => void;
}

const toPersianNumber = (num: number): string => {
  const persianDigits = ["۰", "۱", "۲", "۳", "۴", "۵", "۶", "۷", "۸", "۹"];
  return num
    .toString()
    .replace(/\d/g, (digit) => persianDigits[parseInt(digit)]);
};

export default function Pagination({
  totalItems: _totalItems,
  totalPages,
  itemsPerPage: _itemsPerPage,
  currentPage,
  onPageChange,
}: PaginationProps) {
  const computedTotalPages = Math.max(1, totalPages ?? 1);
  if (computedTotalPages <= 1) {
    return null;
  }

  const generatePaginationItems = () => {
    const items = [];
    const rangeStart = Math.max(2, currentPage - 1);
    const rangeEnd = Math.min(computedTotalPages - 1, currentPage + 1);

    items.push(
      <Button
        key="1"
        variant={currentPage === 1 ? "default" : "outline"}
        size="icon"
        className={`cursor-pointer w-8 h-8 rounded-lg ${
          currentPage === 1 ? "bg-Primary-6 text-white" : "bg-white"
        }`}
        onClick={() => onPageChange(1)}
      >
        {toPersianNumber(1)}
      </Button>,
    );

    if (rangeStart > 2) {
      items.push(
        <Button
          key="dots-1"
          variant="outline"
          size="icon"
          className="w-8 h-8 rounded-lg"
          disabled
        >
          <MoreHorizontal className="h-4 w-4" />
        </Button>,
      );
    }

    for (let i = rangeStart; i <= rangeEnd; i++) {
      if (i !== 1 && i !== computedTotalPages) {
        items.push(
          <Button
            key={i}
            variant={currentPage === i ? "default" : "outline"}
            size="icon"
            className={`cursor-pointer w-8 h-8 rounded-lg ${
              currentPage === i ? "bg-Primary-6 text-white" : "bg-white"
            }`}
            onClick={() => onPageChange(i)}
          >
            {toPersianNumber(i)}
          </Button>,
        );
      }
    }

    if (rangeEnd < computedTotalPages - 1) {
      items.push(
        <Button
          key="dots-2"
          variant="outline"
          size="icon"
          className="w-8 h-8 rounded-lg"
          disabled
        >
          <MoreHorizontal className="h-4 w-4" />
        </Button>,
      );
    }

    if (computedTotalPages > 1) {
      items.push(
        <Button
          key={computedTotalPages}
          variant={currentPage === computedTotalPages ? "default" : "outline"}
          size="icon"
          className={`cursor-pointer w-8 h-8 rounded-lg ${
            currentPage === computedTotalPages
              ? "bg-Primary-6 text-white"
              : "bg-white"
          }`}
          onClick={() => onPageChange(computedTotalPages)}
        >
          {toPersianNumber(computedTotalPages)}
        </Button>,
      );
    }

    return items;
  };

  return (
    <div className="flex flex-col items-center gap-2">
      <div className="flex items-center gap-2">
        <Button
          variant="outline"
          size="icon"
          className="w-8 h-8 rounded-lg bg-white cursor-pointer"
          onClick={() => onPageChange(Math.max(1, currentPage - 1))}
          disabled={currentPage === 1}
        >
          <ChevronRight className="h-4 w-4" />
        </Button>

        {generatePaginationItems()}

        <Button
          variant="outline"
          size="icon"
          className="w-8 h-8 rounded-lg bg-white cursor-pointer"
          onClick={() =>
            onPageChange(Math.min(computedTotalPages, currentPage + 1))
          }
          disabled={currentPage === computedTotalPages}
        >
          <ChevronLeft className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}
