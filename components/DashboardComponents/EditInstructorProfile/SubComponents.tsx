import React from "react";
import Close from "@/components/icons/Close";
import Linear from "@/components/icons/Linear";
import CourseListItem from "@/components/Course/CourseListItem";

let DndContext: any,
  closestCenter: any,
  KeyboardSensor: any,
  PointerSensor: any,
  useSensor: any,
  useSensors: any;
let arrayMove: any,
  SortableContext: any,
  sortableKeyboardCoordinates: any,
  verticalListSortingStrategy: any;
let useSortable: any, CSS: any;

try {
  const dndCore = require("@dnd-kit/core");
  DndContext = dndCore.DndContext;
  closestCenter = dndCore.closestCenter;
  KeyboardSensor = dndCore.KeyboardSensor;
  PointerSensor = dndCore.PointerSensor;
  useSensor = dndCore.useSensor;
  useSensors = dndCore.useSensors;

  const dndSortable = require("@dnd-kit/sortable");
  arrayMove = dndSortable.arrayMove;
  SortableContext = dndSortable.SortableContext;
  sortableKeyboardCoordinates = dndSortable.sortableKeyboardCoordinates;
  verticalListSortingStrategy = dndSortable.verticalListSortingStrategy;
  useSortable = dndSortable.useSortable;

  const dndUtilities = require("@dnd-kit/utilities");
  CSS = dndUtilities.CSS;
} catch (error) {
  console.warn(
    "@dnd-kit packages not found. Please install them: npm install @dnd-kit/core @dnd-kit/sortable @dnd-kit/utilities",
  );
}

interface Course {
  _id: string;
  title: string;
  description: string;
  imageUrl: string;
  price: number;
  status: string;
  priority: number;
}
export const SelectedTagsDisplay = ({
  selectedTags,
  removeTag,
}: {
  selectedTags: string[];
  removeTag: (tag: string) => void;
}) => {
  if (selectedTags.length === 0) return null;

  return (
    <div className="flex flex-wrap gap-2 mt-2">
      {selectedTags.map((tag, index) => (
        <div
          key={index}
          className="bg-cool-gray-light rounded-lg p-3 text-sm flex items-center gap-1"
        >
          <span>{tag}</span>
          <button
            type="button"
            onClick={() => removeTag(tag)}
            className="w-4 h-4 flex items-center justify-center rounded-full cursor-pointer"
          >
            <Close />
          </button>
        </div>
      ))}
    </div>
  );
};

export const SimpleTagSelector = ({
  tagDropdownRef,
  isDropdownVisible,
  setIsDropdownVisible,
  tagOptions,
  selectedTags,
  handleTagSelection,
}: {
  tagDropdownRef: React.RefObject<HTMLDivElement | null>;
  isDropdownVisible: boolean;
  setIsDropdownVisible: (visible: boolean) => void;
  tagOptions: string[];
  selectedTags: string[];
  handleTagSelection: (tag: string) => void;
}) => {
  return (
    <div className="relative" ref={tagDropdownRef}>
      <button
        type="button"
        onClick={() => setIsDropdownVisible(!isDropdownVisible)}
        className="w-full p-2 border border-Neutral-6 rounded-md text-right bg-white text-Neutral-6 text-xs cursor-pointer"
      >
        برچسب خود را انتخاب کنید
      </button>

      {isDropdownVisible && (
        <div className="absolute z-10 mt-1 w-full bg-white border border-Neutral-6 rounded-md shadow-md max-h-48 overflow-y-auto scrollbar-hide">
          {tagOptions
            .filter((tag) => !selectedTags.includes(tag))
            .map((tag, index) => (
              <div
                key={index}
                onClick={() => handleTagSelection(tag)}
                className="p-2 hover:bg-cool-gray-light cursor-pointer text-xs"
              >
                {tag}
              </div>
            ))}
          {tagOptions.filter((tag) => !selectedTags.includes(tag)).length ===
            0 && (
            <div className="p-2 text-gray-500">همه برچسب‌ها انتخاب شده‌اند</div>
          )}
        </div>
      )}
    </div>
  );
};

// Sortable Course Item Component
const SortableCourseItem = ({
  course,
  index,
}: {
  course: Course;
  index: number;
}) => {
  if (!useSortable || !CSS) {
    return (
      <div
        className={`bg-background ${index !== 0 ? "border-t border-dotted border-Neutral-500" : ""}`}
      >
        <div className="flex items-center px-3 py-2 gap-2">
          <div className="flex items-center justify-center w-8 h-8 text-gray-400">
            <Linear />
          </div>
          <div className="flex-grow">
            <CourseListItem
              _id={course._id}
              title={course.title}
              imageUrl={course.imageUrl}
            />
          </div>
        </div>
      </div>
    );
  }

  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: course._id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`bg-background ${index !== 0 ? "border-t border-dotted border-Neutral-500" : ""}`}
    >
      <div className="flex items-center px-3 py-2 gap-2">
        <div
          {...attributes}
          {...listeners}
          className="flex items-center justify-center w-8 h-8 cursor-grab active:cursor-grabbing"
        >
          <Linear />
        </div>
        <div className="flex-grow">
          <CourseListItem
            _id={course._id}
            title={course.title}
            imageUrl={course.imageUrl}
          />
        </div>
      </div>
    </div>
  );
};

const SimpleCoursesList = ({ courses }: { courses: Course[] }) => (
  <div className="mt-6">
    <h3 className="text-sm font-medium mb-4">اولویت نمایش دوره‌ها</h3>
    <div className="flex flex-col">
      {courses.map((course, index) => (
        <div
          key={course._id}
          className={`bg-background ${index !== 0 ? "border-t border-dotted border-Neutral-500" : ""}`}
        >
          <div className="flex items-center px-3 py-2 gap-2">
            <div className="flex items-center justify-center w-8 h-8 text-gray-400">
              <Linear />
            </div>
            <div className="flex-grow">
              <CourseListItem
                _id={course._id}
                title={course.title}
                imageUrl={course.imageUrl}
              />
            </div>
          </div>
        </div>
      ))}
    </div>
  </div>
);

export const CoursesList = ({
  courses,
  onDragEnd,
}: {
  courses: Course[];
  onDragEnd: (courses: Course[]) => void;
}) => {
  if (courses.length === 0) return null;

  if (!DndContext || !useSortable || !arrayMove) {
    return <SimpleCoursesList courses={courses} />;
  }

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    }),
  );

  const handleDragEnd = (event: any) => {
    const { active, over } = event;

    if (active.id !== over?.id) {
      const oldIndex = courses.findIndex((course) => course._id === active.id);
      const newIndex = courses.findIndex((course) => course._id === over?.id);

      const newCourses = arrayMove(courses, oldIndex, newIndex);
      const updatedCourses = newCourses.map(
        (course: Course, index: number) => ({
          ...course,
          priority: index + 1,
        }),
      );

      onDragEnd(updatedCourses);
    }
  };

  return (
    <div className="mt-6">
      <h3 className="text-sm font-medium mb-4">اولویت نمایش دوره‌ها</h3>
      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragEnd={handleDragEnd}
      >
        <SortableContext
          items={courses.map((course: Course) => course._id)}
          strategy={verticalListSortingStrategy}
        >
          <div className="flex flex-col">
            {courses.map((course, index) => (
              <SortableCourseItem
                key={course._id}
                course={course}
                index={index}
              />
            ))}
          </div>
        </SortableContext>
      </DndContext>
    </div>
  );
};
