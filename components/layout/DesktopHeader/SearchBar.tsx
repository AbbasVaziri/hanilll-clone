import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import CourseSearch from "@/components/layout/Search";

interface SearchSectionProps {
  isAuthenticated: boolean;
  isInstructor: boolean;
  setIsLoginModalOpen: (value: boolean) => void;
  redirectUrlRef: React.MutableRefObject<string>;
}

const SearchSection = ({
  isAuthenticated,
  isInstructor,
  setIsLoginModalOpen,
  redirectUrlRef,
}: SearchSectionProps) => {
  const router = useRouter();

  const handleBecomeInstructor = (e: React.MouseEvent) => {
    e.stopPropagation();

    if (!isAuthenticated) {
      setIsLoginModalOpen(true);
      redirectUrlRef.current = "/become-instructor";
    } else {
      router.push("/become-instructor");
    }
  };

  return (
    <div className="w-full max-w-[514px] flex items-center gap-2 justify-end mx-2">
      <CourseSearch
        className="w-full max-w-[400px]"
        inputClassName="!pr-9 py-2 text-sm h-10"
        dropdownClassName="right-0"
        onClose={() => {}}
      />

      {!isInstructor && (
        <Button
          variant="outline"
          className="w-[106px] h-10 !rounded-4xl !bg-white !border !border-Primary-6 !text-Primary-6 cursor-pointer hover:!bg-Primary-1"
          onClick={handleBecomeInstructor}
        >
          مربی شو
        </Button>
      )}
    </div>
  );
};

export default SearchSection;
