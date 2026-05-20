import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import CloseCirle from "@/components/icons/Close";
import Logo from "@/components/icons/Logo";
import LogoText from "@/components/icons/LogoText";
import ButtonForm from "@/components/reusableComponents/Button";
import MenuContent from "./MenuContent";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  isAuthenticated: boolean;
  isInstructor: boolean;
  onLogout: () => void;
}

const HamburgerMenu = ({
  isOpen,
  onClose,
  isAuthenticated,
  isInstructor,
  onLogout,
}: MobileMenuProps) => {
  const router = useRouter();
  const pathname = usePathname();

  const handleLoginClick = () => {
    onClose();
    router.push("/login?redirect=" + encodeURIComponent(pathname));
  };

  const handleBecomeInstructor = () => {
    onClose();
    router.push("/become-instructor");
  };

  return (
    <>
      {/* BACKDROP */}
      {isOpen && (
        <div className="fixed inset-0 z-30 bg-backdrop" onClick={onClose} />
      )}

      {/* MODAL MENU*/}
      <div
        className={`flex flex-col fixed top-0 left-0 w-full bg-white z-60 transition-transform duration-700 rounded-b-2xl ${
          isOpen ? "translate-y-0" : "-translate-y-full"
        }`}
      >
        {/* LOGO */}
        <div className="h-16 flex items-center gap-2 p-4 border-2 border-gray-100">
          <button onClick={onClose} aria-label="بستن">
            <CloseCirle />
          </button>
          <Link href="/" className="flex items-center w-21 h-8 gap-1">
            <Logo />
            <LogoText />
          </Link>
        </div>

        {/* Scrollable content */}
        <div className="max-h-[90vh] overflow-y-auto px-0 pb-22">
          <MenuContent
            isOpen={isOpen}
            onClose={onClose}
            isAuthenticated={isAuthenticated}
            isInstructor={isInstructor}
            onLogout={onLogout}
          />
        </div>

        {/* Fixed bottom button */}
        <div className="sticky bottom-0 left-0 w-full bg-white pt-2 pb-4 flex justify-center z-10 rounded-b-2xl">
          {!isAuthenticated ? (
            <ButtonForm
              type="primary"
              text="ورود/ثبت‌نام"
              className="w-full mx-4 h-9 text-3 !rounded-lg"
              onClick={handleLoginClick}
            />
          ) : null}
          {isAuthenticated && !isInstructor && (
            <ButtonForm
              type="primary"
              text="مربی شوید"
              className="w-full mx-4 h-9 text-3 !rounded-lg"
              onClick={handleBecomeInstructor}
            />
          )}
        </div>
      </div>
    </>
  );
};

export default HamburgerMenu;
