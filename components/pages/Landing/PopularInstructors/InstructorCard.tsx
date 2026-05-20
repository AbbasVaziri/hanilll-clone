import Star from "@/components/icons/Star";
import Image from "next/image";
import Link from "next/link";

export default function InstructorCard({
  name,
  displayName,
  image,
  rate,
  studentsCount,
  description,
  className,
}: {
  name: string;
  displayName: string;
  image: string;
  rate: number;
  studentsCount: number;
  description: string;
  className?: string;
}) {
  return (
    <Link
      href={`instructors/${name}`}
      className={`bg-white rounded-2xl p-2 flex items-center gap-2 lg:gap-3 min-w-[250px] max-w-[250px] lg:max-w-none lg:w-full ${className}`}
    >
      <div className="w-[85px] h-[85px] lg:w-24 lg:h-24">
        <Image
          src={image}
          alt="instructor"
          width={85}
          height={85}
          className="rounded-lg min-w-[85px] min-h-[85px] lg:min-w-[96px] lg:min-h-24 w-full h-full object-cover"
        />
      </div>
      <div className="flex flex-col h-full w-full gap-4 lg:gap-6 justify-center">
        <div className="flex flex-col gap-[6px]">
          <h3 className="text-xs lg:text-base font-normal leading-[110%]">
            {displayName}
          </h3>
          <p className="text-xs lg:text-sm font-light lg:font-normal leading-4">
            {description}
          </p>
        </div>
        <div className="flex items-center gap-1">
          <span className="flex items-center gap-1 text-xs font-light">
            <Star />
            <p>{rate}</p>
          </span>
          <div className="h-1 w-1 bg-content-pastelPink rounded-[1px]" />
          <span className="text-xs font-light flex items-center gap-1">
            <p>{studentsCount.toLocaleString()}</p>
            <p>دانشجو</p>
          </span>
        </div>
      </div>
    </Link>
  );
}
