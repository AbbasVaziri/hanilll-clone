"use client";
import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import SearchNormal from "../icons/SearchNormal";
import ApiClient from "@/service/ApiService";
import CloseSmall from "../icons/CloseSmall";
import FlashIcon from "../icons/FlashIcon";
import ArrowIcon from "../icons/ArrowIcon";
import Video from "../icons/Video";
import UserSquare from "../icons/UserSquare";
import EventIcon from "../icons/EventIcon";
import SearchSection from "./SearchSection";

const apiClient = new ApiClient();

const useIsMobile = (breakpoint = 1024) => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkScreen = () => {
      setIsMobile(window.innerWidth < breakpoint);
    };

    checkScreen();
    window.addEventListener("resize", checkScreen);
    return () => window.removeEventListener("resize", checkScreen);
  }, [breakpoint]);

  return isMobile;
};

interface Course {
  _id: string;
  title: string;
  slug: string;
}

interface Instructor {
  _id: string;
  username?: string;
  displayName?: string;
  avatar?: string;
}

interface EventItem {
  _id: string;
  title: string;
  slug: string;
}

interface CourseSearchProps {
  className?: string;
  inputClassName?: string;
  dropdownClassName?: string;
  placeholder?: string;
  onFocus?: () => void;
  onBlur?: () => void;
  onClose?: () => void;
}

const defaultSuggestions = ["هوش مصنوعی", "سبک زندگی", "آشپزی"];

const CourseSearch: React.FC<CourseSearchProps> = ({
  className = "",
  inputClassName = "",
  dropdownClassName = "",
  placeholder = "دنبال چه دوره/رویدادی میگردی؟",
  onFocus,
  onBlur,
  onClose,
}) => {
  const isMobile = useIsMobile();
  const containerRef = useRef<HTMLFormElement | null>(null);
  const [inputValue, setInputValue] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [Courses, setCourses] = useState<Course[]>([]);
  const [events, setEvents] = useState<EventItem[]>([]);
  const [instructors, setInstructors] = useState<Instructor[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const [isInputFocused, setIsInputFocused] = useState(false);
  const latestLoadedQueryRef = useRef<string>("");
  const router = useRouter();

  useEffect(() => {
    const handler = setTimeout(() => {
      setSearchTerm(inputValue);
    }, 800);
    return () => clearTimeout(handler);
  }, [inputValue]);

  useEffect(() => {
    const v = inputValue.trim();
    if (v.length >= 3) {
      if (v !== latestLoadedQueryRef.current) {
        setIsLoading(true);
      } else {
        setIsLoading(false);
      }
    } else {
      setIsLoading(false);
      setCourses([]);
    }
  }, [inputValue]);

  useEffect(() => {
    if (searchTerm.trim().length < 3) {
      return;
    }

    const fetchSearchResults = async () => {
      setIsLoading(true);
      try {
        const res = await apiClient.get<any>(
          `courses?q.title=${encodeURIComponent(searchTerm)}&status=approve`,
        );
        const courses = res?.data?.data?.courses || [];
        setCourses(courses);
        try {
          const evRes = await apiClient.get<any>(
            `events?q.title=${encodeURIComponent(searchTerm)}`,
          );
          const ev = evRes?.data?.data?.events || [];
          setEvents(ev);
        } catch {
          setEvents([]);
        }
        try {
          const insRes = await apiClient.get<any>(
            `instructors?q.displayName=${encodeURIComponent(searchTerm)}`,
          );
          const ins = insRes?.data?.data?.instructors || [];
          setInstructors(ins);
        } catch {
          setInstructors([]);
        }
        setShowDropdown(true);
        latestLoadedQueryRef.current = searchTerm.trim();
      } catch {
        // failed to fetch search results
        setCourses([]);
        setInstructors([]);
        setEvents([]);
      } finally {
        setIsLoading(false);
      }
    };

    fetchSearchResults();
  }, [searchTerm]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (!containerRef.current) return;
      if (!containerRef.current.contains(e.target as Node)) {
        setShowDropdown(false);
      }
    };

    if (showDropdown) {
      document.addEventListener("click", handleClickOutside);
    }
    return () => document.removeEventListener("click", handleClickOutside);
  }, [showDropdown]);

  const determineActiveTab = (): string => {
    if (Courses.length > 0) {
      return "course";
    }
    if (events.length > 0) {
      return "event";
    }
    if (instructors.length > 0) {
      return "instructor";
    }
    // Default
    return "course";
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = inputValue.trim();
    if (trimmed) {
      const activeTab = determineActiveTab();
      const searchUrl = `/search?tab=${activeTab}&searchparams=${encodeURIComponent(
        trimmed,
      )}`;
      router.push(searchUrl);
      setShowDropdown(false);
      onClose?.();
    }
  };

  const clearAndClose = () => {
    setInputValue("");
    setSearchTerm("");
    setCourses([]);
    setInstructors([]);
    setEvents([]);
    setShowDropdown(false);
    setIsInputFocused(false);
    latestLoadedQueryRef.current = "";
    setIsLoading(false);
    onClose?.();
  };

  const onSuggestionClick = (s: string) => {
    setInputValue(s);
    setSearchTerm(s);
    setShowDropdown(true);
  };

  const renderResults = () => {
    if (isLoading) {
      return (
        <ul className="space-y-4 animate-pulse px-4 pt-4 pb-1">
          {[...Array(6)].map((_, i) => (
            <li key={i} className="flex items-center gap-2">
              <div className="w-6 h-6 bg-Neutral-4 rounded-sm" />
              <div className="flex-1 h-6 bg-Neutral-4 rounded-sm" />
            </li>
          ))}
        </ul>
      );
    }

    if (inputValue.trim().length < 3) {
      return (
        <div className="px-4 pt-4 pb-[10px]">
          <div className="flex gap-2 mb-[20px]">
            <FlashIcon />
            <span className="text-sm text-content-grayDark">
              جستجوهای پرمخاطب
            </span>
          </div>
          <div className="flex flex-wrap gap-2">
            {defaultSuggestions.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => onSuggestionClick(s)}
                className="pb-2 pt-[5px] px-3 flex items-center gap-2 rounded-full border border-gray-200 text-sm text-content-grayDark hover:bg-gray-50"
              >
                <p>{s}</p>
                <ArrowIcon />
              </button>
            ))}
          </div>
        </div>
      );
    }

    const showCourses = Courses.length > 0;
    const showEvents = events && events.length > 0;
    const showInstructors = instructors && instructors.length > 0;

    if (!showCourses && !showEvents && !showInstructors) {
      return (
        <div className="px-4 pt-6 pb-[18px]">
          <div className=" text-sm  mb-10">
            نتیجه‌ای برای جستجوی شما پیدا نشد.
          </div>
          <div className="flex gap-2 mb-[20px]">
            <FlashIcon />
            <span className="text-sm text-content-grayDark">
              جستجوهای پرمخاطب
            </span>
          </div>
          <div className="flex flex-wrap gap-2">
            {defaultSuggestions.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => onSuggestionClick(s)}
                className="pb-2 pt-[5px] px-3 flex items-center gap-2 rounded-full border border-gray-200 text-sm text-content-grayDark hover:bg-gray-50"
              >
                <p>{s}</p>
                <ArrowIcon />
              </button>
            ))}
          </div>
        </div>
      );
    }

    return (
      <div className="max-h-[70vh] overflow-y-auto hide-scrollbar">
        <SearchSection
          title="دوره"
          items={Courses}
          maxItems={3}
          showAllHref={`/search?tab=course&searchparams=${encodeURIComponent(
            inputValue.trim(),
          )}`}
          renderItem={(course: Course) => (
            <Link
              key={course._id}
              href={`/course/${course.slug}`}
              className="flex items-center gap-2 py-[10px] hover:bg-gray-50 rounded-md transition-colors text-sm"
              onClick={() => {
                clearAndClose();
              }}
            >
              <Video />
              <span>{course.title}</span>
            </Link>
          )}
        />

        <SearchSection
          title="رویداد"
          items={events}
          maxItems={3}
          showAllHref={`/search?tab=event&searchparams=${encodeURIComponent(
            inputValue.trim(),
          )}`}
          renderItem={(ev: EventItem) => (
            <Link
              key={ev._id}
              href={`/events/${ev.slug}`}
              className="flex items-center gap-2 py-[10px] hover:bg-gray-50 rounded-md transition-colors text-sm"
              onClick={() => {
                clearAndClose();
              }}
            >
              <EventIcon />
              <span>{ev.title}</span>
            </Link>
          )}
        />

        <SearchSection
          title="مربی"
          items={instructors}
          maxItems={2}
          showAllHref={`/search?tab=instructor&searchparams=${encodeURIComponent(
            inputValue.trim(),
          )}`}
          renderItem={(ins: Instructor) => (
            <Link
              key={ins._id}
              href={`/instructors/${ins.username || ins._id}`}
              className="flex items-center gap-3 py-[10px] hover:bg-gray-50 rounded-md transition-colors"
              onClick={() => {
                clearAndClose();
              }}
            >
              <UserSquare />
              <div className="text-sm">{ins.displayName || ins.username}</div>
            </Link>
          )}
        />
      </div>
    );
  };

  if (isMobile) {
    return (
      <div className="fixed inset-0 bg-white z-50 overflow-y-auto">
        <form
          onSubmit={handleSubmit}
          className="flex items-center gap-3 p-4 pb-3 relative shadow-[0_1px_2px_0_rgba(0,0,0,0.08)]"
        >
          <button
            type="button"
            onClick={() => {
              clearAndClose();
            }}
            className="text-sm text-gray-500 cursor-pointer"
            aria-label="close search"
          >
            <span>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
              >
                <path
                  d="M14.4297 5.92993L20.4997 11.9999L14.4297 18.0699"
                  stroke="#141414"
                  strokeMiterlimit="10"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M3.5 12H20.33"
                  stroke="#141414"
                  strokeMiterlimit="10"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
          </button>
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onFocus={() => {
              setIsInputFocused(true);
              setShowDropdown(true);
            }}
            placeholder={placeholder}
            className={`w-full pr-8 py-2 rounded-full text-sm text-gray-700 placeholder-content-Disabled focus:outline-none ${
              isInputFocused || showDropdown
                ? "border border-Primary-6"
                : "border border-content-Disabled"
            } ${inputClassName}`}
          />
          <button
            type="submit"
            className="absolute right-15 top-8.5 transform -translate-y-1/2 cursor-pointer"
            aria-label="submit search"
          >
            <SearchNormal color="gray" />
          </button>
        </form>

        {renderResults()}
      </div>
    );
  }

  return (
    <form
      ref={containerRef}
      onSubmit={handleSubmit}
      className={`relative ${className}`}
      onClick={(e) => {
        setShowDropdown(true);
        onFocus?.();
        e.stopPropagation();
      }}
    >
      <input
        type="text"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        placeholder={placeholder}
        className={`w-full pr-8 py-2 rounded-full text-sm text-gray-700 placeholder-content-Disabled focus:outline-none ${
          showDropdown
            ? "border border-Primary-6"
            : "border border-content-Disabled"
        } ${inputClassName}`}
        onBlur={onBlur}
      />

      <button
        type="submit"
        className="absolute right-3 top-1/2 transform -translate-y-1/2 cursor-pointer"
        aria-label="submit search"
      >
        <SearchNormal color="gray" />
      </button>

      {showDropdown && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            clearAndClose();
          }}
          className="absolute left-3 top-1/2 transform -translate-y-1/2 cursor-pointer"
          aria-label="close dropdown"
        >
          <CloseSmall />
        </button>
      )}

      {showDropdown && !isMobile && (
        <div
          className={`absolute top-12 w-full bg-white shadow-lg rounded-lg z-50 pb-[6px] ${dropdownClassName} ${
            showDropdown
              ? "border border-Primary-6"
              : "border border-content-Disabled"
          }`}
        >
          {renderResults()}
        </div>
      )}
    </form>
  );
};

export default CourseSearch;
