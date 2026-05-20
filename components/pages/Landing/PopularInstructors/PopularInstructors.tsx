import { InstructorClass } from "@/types/Instructor";
import InstructorCard from "./InstructorCard";
import Link from "next/link";
import LandingChevronLeftIcon from "@/components/icons/LandingChevronLeftIcon";

export default function PopularInstructors({
  instructors: instructorsProp,
}: {
  instructors: unknown[];
}) {
  const instructors = (instructorsProp ?? []) as InstructorClass[];

  return (
    <div className="mt-8 lg:mt-12 mb-8 lg:mb-12 px-4 lg:max-w-[1440px] lg:mx-auto lg:px-18">
      <div className="rounded-3xl overflow-hidden relative">
        <div
          className="absolute inset-0 rounded-3xl bg-[linear-gradient(106.78deg,#003340_14.31%,#0FA3B3_86.93%)] [transform:matrix(-1,0,0,1,0,0)]"
          aria-hidden
        />
        <div className="relative flex flex-col gap-4 lg:gap-8 pt-6 lg:pt-10 pb-10 lg:pb-10 px-6 lg:px-10">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-medium text-white lg:text-2xl lg:font-bold">
              پرمخاطب‌ترین
              <br className="lg:hidden" /> مربی‌های هانیل
            </h3>
            <Link
              href="/instructors"
              className="flex items-center gap-1 text-white text-xs font-medium"
            >
              <span>مشاهده همه</span>
              <LandingChevronLeftIcon className="w-4 h-4" stroke="white" />
            </Link>
          </div>
          <div className="overflow-x-auto hide-scrollbar lg:scroll-none">
            <div className="flex gap-4  lg:gap-6 lg:translate-x-0 lg:grid lg:grid-cols-3">
              {instructors.slice(0, 6).map((instructor) => (
                <InstructorCard
                  key={instructor._id}
                  name={instructor.username}
                  displayName={instructor.displayName}
                  image={instructor.imageUrl}
                  rate={instructor.avgRate}
                  studentsCount={
                    instructor.totalLearners ??
                    instructor.statistics?.totalLearners ??
                    0
                  }
                  description={instructor.expertise}
                  className=""
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
