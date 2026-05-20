"use client";

import Link from "next/link";
import Image from "next/image";

export default function HanilStorySection() {
  return (
    <div className="mt-8 lg:mt-12 mb-8 lg:mb-12 px-4 lg:px-0">
      <div className="rounded-3xl overflow-hidden flex flex-col lg:flex-row lg:min-h-[400px] relative lg:p-10">
        <div
          className="absolute inset-0 z-0 rounded-3xl bg-[linear-gradient(106.78deg,#003340_14.31%,#0FA3B3_86.93%)] [transform:matrix(-1,0,0,1,0,0)]"
          aria-hidden
        />
        <div className="order-1 lg:order-1 relative overflow-hidden shrink-0 w-full lg:w-[348px] h-[343px] lg:h-[348px] rounded-3xl">
          <Image
            src="/images/HeroSlider/hero.png"
            alt="داستان هانیل"
            fill
            className="object-cover object-center"
          />
        </div>
        <div className="flex-1 order-2 lg:order-2 relative flex flex-col justify-center p-6 lg:p-0 lg:pr-10 items-stretch text-right">
          {/* <span className="inline-block w-fit rounded-full bg-white/90 text-[#0FA3B3] border border-[#0FA3B3] px-4 py-1.5 text-[14px] font-bold mb-4">
            هانیل کنارته تا
          </span> */}
          <h2 className="text-xl lg:text-[34px] font-bold leading-relaxed mb-4 text-white">
            جایی برای یادگیری، همراهی و ساختن حال خوب
          </h2>
          <p className="text-sm lg:text-base  leading-loose text-white/95 mb-6 max-w-xl">
            همون‌جایی که یه تغیر بزرگ تو زندگیت اتفاق افتاده
            <br />
            دانشگاه قبول شدی، ازدواج کردی یا بچه‌دار شدی و داری چالش‌های سختی رو
            از سر می‌گذرونی هانیل کنارته تا بتونی به بهترین شکل از پس نقش‌های
            مختلفت بربیای... .
          </p>
          <Link
            href="https://hanil.life/blog/about-us/"
            className="self-start inline-flex items-center justify-center rounded-xl bg-surface-Accent text-white font-medium px-6 py-3 w-fit"
          >
            داستان هانیل
          </Link>
        </div>
      </div>
    </div>
  );
}
