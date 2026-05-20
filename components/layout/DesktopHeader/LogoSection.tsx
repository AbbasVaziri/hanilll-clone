import Link from "next/link";
import Logo from "@/components/icons/Logo";
import LogoText from "@/components/icons/LogoText";

interface LogoSectionProps {
  onStopPropagation?: () => void;
}

const LogoSection = ({ onStopPropagation }: LogoSectionProps) => {
  return (
    <Link
      href="/"
      className="flex items-center gap-1"
      onClick={(e) => {
        e.stopPropagation();
        onStopPropagation?.();
      }}
    >
      <Logo />
      <LogoText />
    </Link>
  );
};

export default LogoSection;
