"use client";
import { NextPage } from "next";
import { useState, useEffect } from "react";

interface Props {
  seasons: {
    title: string;
    link: string;
  }[];
  default?: string;
}

const EventSeason: NextPage<Props> = ({
  seasons,
  default: defaultValue = "introduction",
}) => {
  const [isSeason, setIsSeason] = useState<string>(defaultValue);

  useEffect(() => {
    setIsSeason(defaultValue);
  }, [defaultValue]);

  useEffect(() => {
    if (!seasons?.length) {
      setIsSeason("");
      return;
    }

    const currentIsValid = seasons.some((season) => season.link === isSeason);
    if (!currentIsValid) {
      setIsSeason(seasons[0].link);
    }
  }, [isSeason, seasons]);

  useEffect(() => {
    const hash = window.location.hash.replace("#", "");
    if (hash) {
      scrollToSection(hash);
    }
  }, []);

  const scrollToSection = (sectionId: string) => {
    if (!sectionId) return;
    setIsSeason(sectionId);

    window.history.replaceState(null, "", `#${sectionId}`);

    requestAnimationFrame(() => {
      const element = document.getElementById(sectionId);
      if (!element) return;

      const isDesktop = window.innerWidth >= 1024;
      const headerOffset = isDesktop ? 160 : 120;
      const offsetTop =
        element.getBoundingClientRect().top + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetTop,
        behavior: "smooth",
      });
    });
  };

  return (
    <div className="sticky top-[96px] z-40 w-full bg-surface-Primary py-4 px-2 rounded-xl shadow-[0px_4px_16px_rgba(0,0,0,0.15)] lg:top-[100px] lg:p-5">
      <div className="md:hidden block ">
        <div className="flex justify-between overflow-auto basis-1/5.5 gap-4 hide-scrollbar">
          {seasons?.map((season, index) => (
            <div key={index} className="flex">
              <button
                type="button"
                onClick={() => scrollToSection(season.link)}
                className={` cursor-pointer text-xs font-medium w-max ${
                  season.link === isSeason ? "text-[#0FA3B3]" : "text-Neutral-6"
                }`}
              >
                {season.title}
              </button>
            </div>
          ))}
        </div>
      </div>
      <div className="hidden md:flex flex-row justify-start gap-6">
        {seasons?.map((season, index) => (
          <div key={index} className="flex gap-2">
            <button
              type="button"
              onClick={() => scrollToSection(season.link + "D")}
              className={`cursor-pointer ${
                season.link + "D" === isSeason
                  ? "text-Primary-6 text-base font-medium leading-[110%]"
                  : "text-Neutral-6 text-base font-medium leading-[110%] "
              }`}
            >
              {season.title}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default EventSeason;
