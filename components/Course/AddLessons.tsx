import React, { useState, useEffect, useCallback, useRef } from "react";
import ButtonForm from "@/components/reusableComponents/Button";
import AddSectionDrawer from "./AddSectionDrawer";
import TrashIcon from "../icons/TrashIcon";
import { FormInput } from "../reusableComponents/Input";
import { useForm } from "react-hook-form";
import { season } from "@/types/CreateCourse";
import { episode } from "@/types/course";
import LessonIcon from "../icons/LessonIcon";
import EditLessonIcon from "../icons/EditLessonIcon";
import ApiClient from "@/service/ApiService";

interface AddseasonsProps {
  initialseasons: season[];
  onChange: (seasons: season[]) => void;
}

const apiClient = new ApiClient();

const Addseasons: React.FC<AddseasonsProps> = ({
  initialseasons,
  onChange,
}) => {
  const [lessons, setLessons] = useState<season[]>([]);
  const { control } = useForm();
  const [expandedChapters, setExpandedChapters] = useState<number[]>([0]); // First chapter expanded by default
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [currentChapterIndex, setCurrentChapterIndex] = useState<number | null>(
    null,
  );
  const [currentSectionIndex, setCurrentSectionIndex] = useState<number | null>(
    null,
  );
  const hasInitialized = useRef(false);
  const [isEditing, setIsEditing] = useState(false);

  // Add useEffect to properly handle initialseasons changes
  useEffect(() => {
    if (!hasInitialized.current && initialseasons?.length) {
      setLessons(initialseasons);
      setExpandedChapters([0]);
      hasInitialized.current = true;
    }
  }, [initialseasons]);

  const toggleChapter = (index: number) => {
    if (expandedChapters.includes(index)) {
      setExpandedChapters(expandedChapters.filter((i) => i !== index));
    } else {
      setExpandedChapters([...expandedChapters, index]);
    }
  };

  const addNewChapter = () => {
    const newChapter: season = {
      title: `فصل ${lessons.length + 1}`,
      order: lessons.length + 1,
      episodes: [],
    };

    const updatedseasons = [...lessons, newChapter];
    setLessons(updatedseasons);
    onChange(updatedseasons);

    // Expand the newly added chapter
    setExpandedChapters([...expandedChapters, lessons.length]);
  };

  const openAddSectionDrawer = (chapterIndex: number) => {
    setCurrentChapterIndex(chapterIndex);
    setCurrentSectionIndex(null);
    setIsEditing(false);
    setIsDrawerOpen(true);
  };

  const openEditSectionDrawer = (
    chapterIndex: number,
    sectionIndex: number,
  ) => {
    setCurrentChapterIndex(chapterIndex);
    setCurrentSectionIndex(sectionIndex);
    setIsEditing(true);
    setIsDrawerOpen(true);
  };

  // const deleteSection = (chapterIndex: number, sectionIndex: number) => {
  //   const updatedseasons = [...lessons];
  //   const newepisodes = [...updatedseasons[chapterIndex].episodes];
  //   newepisodes.splice(sectionIndex, 1);
  //   updatedseasons[chapterIndex] = {
  //     ...updatedseasons[chapterIndex],
  //     episodes: newepisodes,
  //   };
  //   setLessons(updatedseasons);
  //   onChange(updatedseasons);
  // };

  const deleteSection = useCallback(
    async (chapterIndex: number, sectionIndex: number) => {
      const chapter = lessons[chapterIndex];
      const section = chapter.episodes[sectionIndex];

      try {
        let updatedEpisodes = [...chapter.episodes];
        let deletedId = null;

        if (section._id) {
          deletedId = section._id;
          await apiClient.delete(`/episodes/${section._id}`);
        }
        updatedEpisodes.splice(sectionIndex, 1);

        updatedEpisodes = updatedEpisodes.map((ep, idx) => ({
          ...ep,
          order: idx + 1,
        }));

        const originalEpisodes = chapter.episodes;
        const episodesToUpdate = updatedEpisodes
          .map((newEp, idx) => {
            const oldEp = originalEpisodes[idx];
            if (oldEp && newEp.order !== oldEp.order && newEp._id) {
              return { id: newEp._id, order: newEp.order };
            }
            return null;
          })
          .filter(Boolean);

        await Promise.all(
          episodesToUpdate.map(({ id, order }: any) =>
            apiClient.patch(`/episodes/${id}`, { order }),
          ),
        );

        // 4. آپدیت local state
        setLessons((prev) => {
          const newLessons = [...prev];
          newLessons[chapterIndex] = {
            ...newLessons[chapterIndex],
            episodes: updatedEpisodes,
          };
          onChange(newLessons);
          return newLessons;
        });
      } catch (error: any) {
        console.error("Failed to delete section:", error);
      }
    },
    [lessons, onChange],
  );

  const handleSectionSave = (sectionData: episode) => {
    if (currentChapterIndex === null) return;

    const updatedseasons = [...lessons];

    if (isEditing && currentSectionIndex !== null) {
      // Edit existing section
      const updatedepisodes = [...updatedseasons[currentChapterIndex].episodes];
      updatedepisodes[currentSectionIndex] = {
        ...updatedepisodes[currentSectionIndex],
        ...sectionData,
      };
      updatedseasons[currentChapterIndex] = {
        ...updatedseasons[currentChapterIndex],
        episodes: updatedepisodes,
      };
    } else {
      // Add new section
      const newSection: episode = {
        ...sectionData,
        order: (updatedseasons[currentChapterIndex]?.episodes?.length || 0) + 1,
      };
      updatedseasons[currentChapterIndex] = {
        ...updatedseasons[currentChapterIndex],
        episodes: updatedseasons[currentChapterIndex]?.episodes
          ? [...updatedseasons[currentChapterIndex].episodes, newSection]
          : [newSection],
      };
    }
    setLessons(updatedseasons);
    onChange(updatedseasons);
    setIsDrawerOpen(false);

    // Force update to ensure UI reflects changes
    setTimeout(() => {
      setLessons([...updatedseasons]);
    }, 0);
  };

  const updateChapterTitle = (chapterIndex: number, newTitle: string) => {
    const updatedseasons = [...lessons];
    updatedseasons[chapterIndex] = {
      ...updatedseasons[chapterIndex],
      title: newTitle,
    };
    setLessons(updatedseasons);
    onChange(updatedseasons);
  };
  return (
    <div className="space-y-4">
      {lessons.map((chapter, chapterIndex) => (
        <div key={chapterIndex} className="border rounded-lg overflow-hidden">
          <div
            className="flex justify-between items-center p-4 cursor-pointer"
            onClick={() => toggleChapter(chapterIndex)}
          >
            <div className="flex items-center">
              {/* {expandedChapters.includes(chapterIndex) ? 
                <ChevronUpIcon className="h-5 w-5 ml-2" /> : 
                <ChevronDownIcon className="h-5 w-5 ml-2" />
              } */}
              <span className="font-medium">{chapter.title}</span>
            </div>
            {chapterIndex > 0 && (
              <div
                className="h-5 w-5 text-red-500 cursor-pointer"
                onClick={(e) => {
                  e.stopPropagation();
                  const updatedseasons = [...lessons];
                  updatedseasons.splice(chapterIndex, 1);
                  setLessons(updatedseasons);
                  onChange(updatedseasons);
                }}
              >
                <TrashIcon />
              </div>
            )}
          </div>

          {expandedChapters.includes(chapterIndex) && (
            <div className="p-4 border-t">
              <div className="mb-4">
                <FormInput
                  label="عنوان فصل"
                  maxLength={60}
                  isLength={true}
                  placeholder="عنوان فصل"
                  inputProps={{
                    control: control,
                    name: `seasonTitle${chapterIndex}`,
                    defaultValue: chapter.title,
                    rules: {
                      required: "عنوان فصل الزامی است",
                      onChange: (e: React.ChangeEvent<HTMLInputElement>) =>
                        updateChapterTitle(chapterIndex, e.target.value),
                    },
                  }}
                />
              </div>

              {chapter.episodes?.map((episode, episodeIndex) => (
                <div
                  key={episodeIndex}
                  className="flex justify-between items-center p-3 even:bg-Neutral-2"
                >
                  <div className="flex items-center gap-2">
                    {/* <span className="text-Primary-8 ml-2">
                      {episode.isFree ? "رایگان" : ""}
                    </span> */}
                    <div className="">
                      <LessonIcon />
                    </div>
                    <span>{episode.title}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div
                      className="h-4 w-4 text-gray-500 cursor-pointer"
                      onClick={() =>
                        openEditSectionDrawer(chapterIndex, episodeIndex)
                      }
                    >
                      <EditLessonIcon />
                    </div>
                    <div
                      className="cursor-pointer"
                      onClick={() => deleteSection(chapterIndex, episodeIndex)}
                    >
                      <TrashIcon />
                    </div>
                  </div>
                </div>
              ))}

              <ButtonForm
                type="border"
                className="w-32 mt-4 mr-auto block"
                onClick={() => openAddSectionDrawer(chapterIndex)}
              >
                <div className="flex items-center gap-2 justify-center">
                  <span className="text-lg mt-1">+</span>
                  <span>قسمت جدید</span>
                </div>
              </ButtonForm>
            </div>
          )}
        </div>
      ))}

      <ButtonForm
        type="primary"
        className="w-32 mt-4 ml-auto block"
        onClick={addNewChapter}
      >
        <div className="flex items-center justify-center gap-2">
          <span className="text-lg">+</span>
          <span>فصل جدید</span>
        </div>
      </ButtonForm>

      {isDrawerOpen && (
        <AddSectionDrawer
          isOpen={isDrawerOpen}
          onClose={() => setIsDrawerOpen(false)}
          onSave={handleSectionSave}
          initialData={
            isEditing &&
            currentChapterIndex !== null &&
            currentSectionIndex !== null
              ? lessons[currentChapterIndex].episodes[currentSectionIndex]
              : undefined
          }
          isEditing={isEditing}
        />
      )}
    </div>
  );
};

export default Addseasons;
