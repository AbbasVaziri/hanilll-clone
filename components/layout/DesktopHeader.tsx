"use client";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { useDispatch } from "react-redux";
import { AppDispatch } from "@/store/store";
import { setInfoCount } from "@/store/notifCount";
import { setCartCount, fetchCartCount } from "@/store/cartCount";
import { fetchCategories } from "@/store/categorySlice";
import { useAuthSlice } from "@/components/hooks/useAuthSlice";
import LogInModal from "../Auth/LogInModal";
import LogInForm from "../Auth/LogInForm";
import LogoSection from "./DesktopHeader/LogoSection";
import NavigationSection from "./DesktopHeader/Navigation";
import SearchSection from "./DesktopHeader/SearchBar";
import IconsSection from "./DesktopHeader/IconsSection";

const DesktopHeader = () => {
  const pathname = usePathname();
  const [isCategoriesOpen, setIsCategoriesOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const dispatch = useDispatch<AppDispatch>();
  const { user, isAuthenticated, isInstructor, logout } = useAuthSlice();
  const redirectUrlRef = useRef("");

  useEffect(() => {
    if (isAuthenticated) dispatch(fetchCartCount());
    else dispatch(setCartCount(0));
  }, [isAuthenticated, dispatch]);

  useEffect(() => {
    if (isAuthenticated) {
      dispatch(setInfoCount(user?.unreadMessages ?? 0));
    } else {
      dispatch(setInfoCount(0));
    }
  }, [isAuthenticated, user?.unreadMessages, dispatch]);

  useEffect(() => {
    dispatch(fetchCategories());
  }, [dispatch]);

  useEffect(() => {
    setIsCategoriesOpen(false);
    setIsUserMenuOpen(false);
  }, [pathname]);

  const handleGlobalClick = () => {
    setIsCategoriesOpen(false);
    setIsUserMenuOpen(false);
    setIsLoginModalOpen(false);
  };

  return (
    <header
      className="hidden lg:flex w-full h-[88px] fixed top-0 left-0 bg-white shadow-sm border-Primary z-50"
      onClick={handleGlobalClick}
    >
      <div className="w-full h-[88px] max-w-[1440px] xl:mx-auto flex items-center py-5 px-[66px] relative">
        <div className="w-full flex items-center justify-between">
          {/* Logo Section */}
          <LogoSection />

          {/* Navigation Section */}
          <NavigationSection
            isCategoriesOpen={isCategoriesOpen}
            setIsCategoriesOpen={setIsCategoriesOpen}
            setIsUserMenuOpen={setIsUserMenuOpen}
          />

          {/* Search Section */}
          <SearchSection
            isAuthenticated={isAuthenticated}
            isInstructor={isInstructor}
            setIsLoginModalOpen={setIsLoginModalOpen}
            redirectUrlRef={redirectUrlRef}
          />

          {/* Icons Section */}
          <IconsSection
            isAuthenticated={isAuthenticated}
            user={user}
            setIsLoginModalOpen={setIsLoginModalOpen}
            logout={logout}
          />
        </div>
      </div>

      {/* Login Modal */}
      <LogInModal
        open={isLoginModalOpen}
        onOpenChange={setIsLoginModalOpen}
        height="xl"
      >
        <LogInForm
          onSuccess={() => setIsLoginModalOpen(false)}
          onClose={() => setIsLoginModalOpen(false)}
          redirectUrl={redirectUrlRef.current}
        />
      </LogInModal>
    </header>
  );
};

export default DesktopHeader;
