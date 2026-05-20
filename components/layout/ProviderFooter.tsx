"use client";

import { usePathname } from "next/navigation";
import Footer from "./Footer";
import BottomNavigation from "./Navigation";

const ProviderFooter = () => {
  const pathname = usePathname();
  const noFooterRoutes = [
    "/dashboard",
    "/login",
    "/register",
    "/become-instructor",
    "/order",
    "/course/createcourse",
    "/events/createevent",
  ];
  const isNoFooter = noFooterRoutes.some((route) => pathname.startsWith(route));

  const showFooter = !isNoFooter;

  const noHeaderRoutes = ["/login", "/register"];
  const isNoHeader = noHeaderRoutes.some((route) => pathname.startsWith(route));
  const showHeader = !isNoHeader;

  const isSingleEventPage =
    pathname.startsWith("/events/") &&
    pathname !== "/events" &&
    pathname !== "/events/createevent";

  return (
    <>
      <footer>{showFooter && <Footer />}</footer>
      <div className="lg:hidden">{showHeader && <BottomNavigation />}</div>
    </>
  );
};

export default ProviderFooter;
