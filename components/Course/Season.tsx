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

const Season: NextPage<Props> = ({
  seasons,
  default: defaultValue = "introduction",
}) => {
  const [isSeason, setIsSeason] = useState<string>(defaultValue);

  // Check if we need to scroll to a section on initial load (for URL hash navigation)
  useEffect(() => {
    // Get the hash from the URL (if any)
    const hash = window.location.hash.replace("#", "");
    if (hash) {
      // If there's a hash, scroll to that section
      scrollToSection(hash);
      setIsSeason(hash);
    }
  }, []);

  const scrollToSection = (sectionId: string) => {
    setIsSeason(sectionId);

    // Wait a tiny bit to ensure the DOM is ready
    setTimeout(() => {
      const element = document.getElementById(sectionId);
      if (element && isSeason !== sectionId) {
        // Calculate position with offset for the sticky header
        const offsetTop =
          element.getBoundingClientRect().top + window.pageYOffset - 150;

        // Scroll to the element with smooth behavior
        window.scrollTo({
          top: offsetTop,
          behavior: "smooth",
        });
      } else {
      }
    }, 10);
  };

  return (
    <div className="w-full">
      <div className="md:hidden block">
        <div className="flex justify-between overflow-auto basis-1/5.5 gap-4 hide-scrollbar">
          {seasons?.map((season, index) => (
            <div key={index} className={` flex  ${season}`}>
              <button
                onClick={() => scrollToSection(season.link)}
                className={` cursor-pointer text-xs font-medium w-max ${
                  season.link === isSeason ? "text-Primary-7" : "text-Neutral-7"
                }`}
              >
                {season.title}
              </button>
            </div>
          ))}
        </div>
      </div>
      <div className="hidden md:flex flex-row justify-between">
        {seasons?.map((season, index) => (
          <div key={index} className="flex gap-2">
            <button
              onClick={() => scrollToSection(season.link + "D")}
              className={`cursor-pointer ${
                season.link + "D" === isSeason
                  ? "text-Primary-6 text-base font-medium leading-[110%]"
                  : "text-border-Neutral text-base font-medium leading-[110%] "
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

export default Season;
