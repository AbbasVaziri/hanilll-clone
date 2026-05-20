import Link from "next/link";
import ArrowLeft from "../icons/ArrowLeft";
import ArrowRight from "../icons/ArrowRight";

const Breadcrumb = ({ href, label }: { href: string; label: string }) => {
  return (
    <Link
      href={href}
      className="flex items-center gap-2  bg-Neutral-3 text-sm lg:text-lg font-medium w-fit"
    >
      <ArrowRight />
      <span className="ml-2">{label}</span>
    </Link>
  );
};

export default Breadcrumb;
