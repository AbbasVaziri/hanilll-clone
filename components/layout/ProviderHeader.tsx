"use client";
import { usePathname } from "next/navigation";
import { useMediaQuery } from "react-responsive";
import MobileHeader from "./MobileHeader";
import DesktopHeader from "./DesktopHeader";

const ProviderHeader = () => {
  const pathname = usePathname();
  const isMobile = useMediaQuery({ maxWidth: 1023 });

  const noHeaderRoutes = ["/login", "/register"];
  const isNoHeader = noHeaderRoutes.some((route) => pathname.startsWith(route));

  const showHeader = !isNoHeader;

  return (
    <>
      {showHeader && (
        <>
          <div className="lg:hidden h-16">{isMobile && <MobileHeader />}</div>
          <div className="lg:block hidden h-[88px]">
            {!isMobile && <DesktopHeader />}
          </div>
        </>
      )}
    </>
  );
};

export default ProviderHeader;
