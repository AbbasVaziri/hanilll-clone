"use client";

import { useState, useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useAuthSlice } from "@/components/hooks/useAuthSlice";
import { useSelector, useDispatch } from "react-redux";
import { RootState, AppDispatch } from "@/store/store";
import { setCartCount, fetchCartCount } from "@/store/cartCount";
import { setInfoCount } from "@/store/notifCount";
import TopBar from "./MobileHeader/TopBar";
import HamburgerMenu from "./MobileHeader/HamburgerMenu";
import CourseSearch from "./Search";

const MobileHeader = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showSearchModal, setShowSearchModal] = useState(false);
  const router = useRouter();
  const pathname = usePathname();
  const { user, isAuthenticated, isInstructor, logout } = useAuthSlice();
  const dispatch = useDispatch<AppDispatch>();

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

  const handleLogout = () => {
    logout();
    setIsMenuOpen(false);
    router.push("/");
  };

  return (
    <header className="block lg:hidden w-full h-16 fixed top-0 left-0 z-60">
      <TopBar
        onMenuToggle={() => setIsMenuOpen(true)}
        onSearchToggle={() => setShowSearchModal(true)}
        isAuthenticated={isAuthenticated}
      />

      {showSearchModal && (
        <CourseSearch onClose={() => setShowSearchModal(false)} />
      )}

      <HamburgerMenu
        isOpen={isMenuOpen}
        onClose={() => setIsMenuOpen(false)}
        isAuthenticated={isAuthenticated}
        isInstructor={isInstructor}
        onLogout={handleLogout}
      />
    </header>
  );
};

export default MobileHeader;
