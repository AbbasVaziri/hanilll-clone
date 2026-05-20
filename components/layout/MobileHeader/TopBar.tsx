import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import { useSelector } from "react-redux";
import { RootState } from "@/store/store";
import { getAuthToken } from "@/utils/cookies";
import MenuIcon from "@/components/icons/MenuIcon";
import NotificationBring from "@/components/icons/NotificationBring";
import SearchNormal from "@/components/icons/SearchNormal";
import BagIcon from "@/components/icons/BagIcon";
import Logo from "@/components/icons/Logo";
import LogoText from "@/components/icons/LogoText";

interface MobileHeaderTopBarProps {
  onMenuToggle: () => void;
  onSearchToggle: () => void;
  isAuthenticated: boolean;
}

const TopBar = ({
  onMenuToggle,
  onSearchToggle,
  isAuthenticated,
}: MobileHeaderTopBarProps) => {
  const router = useRouter();
  const pathname = usePathname();
  const notifCount = useSelector((state: RootState) => state.notifCount.value);
  const cartCount = useSelector((state: RootState) => state.cartCount.value);

  const topIcons = [
    {
      label: "اعلان‌ها",
      icon: <NotificationBring />,
      path: "/dashboard/student?tab=messages",
      requireAuth: true,
    },
    {
      label: "جستجو",
      icon: <SearchNormal />,
      action: "search",
    },
    {
      label: "سبد خرید",
      icon: <BagIcon />,
      path: "/order",
    },
  ];

  const handleIconClick = (item: any) => {
    if (item.action === "search") {
      onSearchToggle();
      return;
    }

    const token = getAuthToken();
    if (!token && item.requireAuth) {
      router.push("/login?redirect=" + encodeURIComponent(pathname));
    } else if (item.path) {
      router.push(item.path);
    }
  };

  const renderIcon = (item: any) => {
    let iconEl = item.icon;

    if (item.label === "اعلان‌ها" && notifCount > 0) {
      iconEl = (
        <span className="relative">
          {item.icon}
          <span className="absolute -top-2 -right-3 w-4 h-4 px-1 rounded-full bg-Primary-6 text-white text-[10px] flex items-center justify-center">
            {notifCount > 99 ? "99+" : notifCount}
          </span>
        </span>
      );
    }

    if (item.label === "سبد خرید" && cartCount > 0) {
      iconEl = (
        <span className="relative inline-block">
          {item.icon}
          <span className="absolute -top-2 -right-3 w-4 h-4 px-1 rounded-full bg-Primary-6 text-white text-[10px] leading-none flex items-center justify-center">
            {cartCount > 99 ? "99+" : cartCount}
          </span>
        </span>
      );
    }

    return iconEl;
  };

  return (
    <div className="w-full shadow-sm flex items-center px-4 py-4 justify-between bg-white">
      <div className="flex items-center gap-3">
        <button aria-label="منو" onClick={onMenuToggle}>
          <MenuIcon />
        </button>
        <Link href="/" className="flex items-center w-21 h-8">
          <Logo />
          <LogoText />
        </Link>
      </div>

      <div className="flex items-center gap-2">
        {topIcons
          .filter((item) => !item.requireAuth || isAuthenticated)
          .map((item, index) => (
            <button
              key={index}
              aria-label={item.label}
              onClick={() => handleIconClick(item)}
              className="relative flex w-8 h-8 p-[6px] justify-center items-center aspect-square rounded-full bg-Neutral-3"
            >
              {renderIcon(item)}
            </button>
          ))}
      </div>
    </div>
  );
};

export default TopBar;
