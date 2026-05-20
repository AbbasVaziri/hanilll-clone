import { useState, useEffect, useRef } from "react";
import { Tag } from "../types";
import ApiClient from "@/service/ApiService";

const apiClient = new ApiClient();

export const useTagSelection = () => {
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [selectedTagIds, setSelectedTagIds] = useState<string[]>([]);
  const [tags, setTags] = useState<Tag[]>([]);
  const [tagOptions, setTagOptions] = useState<string[]>([]);
  const [isDropdownVisible, setIsDropdownVisible] = useState(false);
  const tagDropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fetchTags = async () => {
      try {
        const response = await apiClient.get<{
          status: string;
          data?: { tags: Tag[] };
          message?: string;
        }>("tags");

        if (response?.data?.status === "success" && response.data.data?.tags) {
          setTags(response.data.data.tags);
          const tagTitles = response.data.data.tags.map(
            (tag: Tag) => tag.title,
          );
          setTagOptions(tagTitles);
        }
        // else {
        //   setTags([]);
        //   setTagOptions([]);
        // }
      } catch (error) {
        // setTags([]);
        // setTagOptions([]);
      }
    };

    fetchTags();
  }, []);

  useEffect(() => {
    if (selectedTags.length > 0 && tags.length > 0) {
      const tagIds = selectedTags
        .map((tagTitle) => {
          const selectedTag = tags.find((tag) => tag.title === tagTitle);
          return selectedTag ? selectedTag._id : null;
        })
        .filter((id) => id !== null) as string[];

      setSelectedTagIds(tagIds);
    } else {
      setSelectedTagIds([]);
    }
  }, [selectedTags, tags]);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        tagDropdownRef.current &&
        !tagDropdownRef.current.contains(event.target as Node)
      ) {
        setIsDropdownVisible(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleTagSelection = (value: string) => {
    if (value && !selectedTags.includes(value)) {
      setSelectedTags((prev) => [...prev, value]);
    }
    setIsDropdownVisible(false);
  };

  const removeTag = (tagToRemove: string) => {
    setSelectedTags((prev) => prev.filter((tag) => tag !== tagToRemove));
  };

  return {
    selectedTags,
    selectedTagIds,
    tagOptions,
    isDropdownVisible,
    setIsDropdownVisible,
    tagDropdownRef,
    handleTagSelection,
    removeTag,
  };
};
