import { useState } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import MainMenu from "./MainMenu";
import StudentProfile from "./StudentProfile";
import LearningProfile from "./LearningProfile";
import TeachingProfile from "./TeachingProfile";
import Logout from "../../icons/Logout";
import CreateEventModal from "@/components/reusableComponents/CreateEventModal/CreateEventModal";

interface MobileMenuContentProps {
  isOpen: boolean;
  onClose: () => void;
  isAuthenticated: boolean;
  isInstructor: boolean;
  onLogout: () => void;
}

const MenuContent = ({
  isOpen,
  onClose,
  isAuthenticated,
  isInstructor,
  onLogout,
}: MobileMenuContentProps) => {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const tab = searchParams.get("tab");
  const [isLearningProfileOpen, setIsLearningProfileOpen] = useState(false);
  const [isTeachingProfileOpen, setIsTeachingProfileOpen] = useState(false);
  const [isCoursesOpen, setIsCoursesOpen] = useState(false);
  const [isEventsOpen, setIsEventsOpen] = useState(false);
  const [isCreateEventModalOpen, setIsCreateEventModalOpen] = useState(false);

  return (
    <div className="w-full flex flex-col gap-1">
      {/* Main Menu */}
      <MainMenu pathname={pathname} onClose={onClose} />

      {/* Student Profile Menu */}
      {isOpen && isAuthenticated && !isInstructor && (
        <StudentProfile
          pathname={pathname}
          tab={tab}
          onClose={onClose}
          onLogout={onLogout}
        />
      )}

      {/* Instructor Menu */}
      {isOpen && isAuthenticated && isInstructor && (
        <>
          {/* Learning Profile Accordion */}
          <LearningProfile
            pathname={pathname}
            tab={tab}
            onClose={onClose}
            isOpen={isLearningProfileOpen}
            setIsOpen={setIsLearningProfileOpen}
          />

          {/* Teaching Profile Accordion */}
          <TeachingProfile
            pathname={pathname}
            tab={tab}
            onClose={onClose}
            isOpen={isTeachingProfileOpen}
            setIsOpen={setIsTeachingProfileOpen}
            isCoursesOpen={isCoursesOpen}
            setIsCoursesOpen={setIsCoursesOpen}
            isEventsOpen={isEventsOpen}
            setIsEventsOpen={setIsEventsOpen}
            onOpenCreateEventModal={() => setIsCreateEventModalOpen(true)}
          />

          {/* Logout Button */}
          <button
            onClick={onLogout}
            className="flex items-center gap-2 w-full p-4 text-sm text-surface-negative"
          >
            <Logout />
            <span>خروج از حساب کاربری</span>
          </button>
        </>
      )}

      {/* Create Event Modal */}
      <CreateEventModal
        isOpen={isCreateEventModalOpen}
        onClose={() => setIsCreateEventModalOpen(false)}
      />
    </div>
  );
};

export default MenuContent;
