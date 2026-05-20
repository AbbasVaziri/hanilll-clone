"use client";
import React, { useState, useRef } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import SearchNormal from "../icons/SearchNormal";
import Profile2user from "../icons/Profile2user";
import ApiClient from "@/service/ApiService";
import { InstructorClass } from "@/types/Instructor";

interface SearchProps {
  onResults: (results: InstructorClass[]) => void;
}

const apiClient = new ApiClient();

export default function Search({ onResults }: SearchProps) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<InstructorClass[]>([]);
  const [showDropdown, setShowDropdown] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);
  const router = useRouter();
  const searchParams = useSearchParams();
  const inputRef = useRef<HTMLInputElement>(null);
  const debounceTimeout = useRef<NodeJS.Timeout | null>(null);

  const updateURL = React.useCallback(
    (query: string) => {
      const params = new URLSearchParams(searchParams.toString());

      if (query.trim()) {
        params.set("search", query.trim().replace(/\s+/g, "-"));
      } else {
        params.delete("search");
      }

      router.replace(`/instructors?${params.toString()}`, { scroll: false });
    },
    [router, searchParams],
  );

  const handleSearch = async (value: string) => {
    setQuery(value);
    if (value.length > 2) {
      setShowDropdown(true);
    }

    if (debounceTimeout.current) {
      clearTimeout(debounceTimeout.current);
    }

    debounceTimeout.current = setTimeout(async () => {
      if (value.length > 2) {
        setIsLoading(true);
        setHasSearched(false);
        try {
          const res = await apiClient.get<any>(
            `instructors?q.displayName=${value}`,
          );
          setResults(res?.data?.data?.instructors || []);
        } catch (err) {
          setResults([]);
        } finally {
          setIsLoading(false);
          setHasSearched(true);
        }
      } else {
        setResults([]);
        setHasSearched(false);
      }
    }, 1000);
  };

  const handleIconClick = () => {
    updateURL(query.trim());
    setShowDropdown(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      updateURL(query.trim());
      setShowDropdown(false);
    }
  };

  const handleResultClick = React.useCallback(
    (item: InstructorClass) => {
      updateURL(item.displayName.replace(/\s+/g, "-"));
      setShowDropdown(false);
    },
    [updateURL],
  );

  React.useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        inputRef.current &&
        !inputRef.current.contains(event.target as Node) &&
        !(event.target as HTMLElement).closest(".dropdown")
      ) {
        setShowDropdown(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div className="relative w-full text-Neutral-700 xl:w-[300px]">
      <input
        type="text"
        ref={inputRef}
        value={query}
        placeholder="جستجو"
        onChange={(e) => handleSearch(e.target.value)}
        onKeyDown={handleKeyDown}
        className="w-full pr-12 pl-4 py-3 rounded-lg border border-Neutral-500 text-right placeholder:text-Neutral/500 focus:outline-none focus:border-Neutral/500"
      />
      <span
        className="absolute right-4 top-1/2 -translate-y-1/2 cursor-pointer text-Neutral-700"
        onClick={handleIconClick}
      >
        <SearchNormal />
      </span>
      {showDropdown && (
        <div className="absolute z-10  text-gray-900 bg-white border border-Neutral-500 rounded-lg mt-2 pb-2 w-full min-h-20 overflow-y-auto">
          <div className=" px-4 pt-4 pb-2 ">مربی</div>
          <hr className="border border-Neutral-500 mx-2 mb-2" />
          {isLoading && query.length > 2 ? (
            <ul className="space-y-3 animate-pulse px-4 ">
              {[2, 3].map((i) => (
                <li key={i} className="flex items-center gap-3">
                  <div className="w-6 h-6 bg-gray-300 rounded-full" />
                  <div className="flex-1 h-4 bg-gray-200 rounded-md" />
                </li>
              ))}
            </ul>
          ) : !isLoading && hasSearched && results.length === 0 ? (
            <div className="px-4 py-3 text-center text-gray-500">
              مربی یافت نشد
            </div>
          ) : results.length > 0 ? (
            results.slice(0, 5).map((item) => (
              <div
                key={item._id}
                className="flex  gap-2 px-4 py-3 items-center hover:bg-gray-100 cursor-pointer text-right"
                onMouseDown={() => handleResultClick(item)}
              >
                <Profile2user />
                {item.displayName}
              </div>
            ))
          ) : null}
        </div>
      )}
    </div>
  );
}
