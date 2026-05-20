"use client";

import React from "react";
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent,
} from "@dnd-kit/core";
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import Linear from "@/components/icons/Linear";
import CourseListItem from "@/components/Course/CourseListItem";
import { Course } from "@/types/EditInstructorProfile";

interface CoursesPriorityListProps {
  courses: Course[];
  onCoursesReorder: (courses: Course[]) => void;
}

interface SortableCourseItemProps {
  course: Course;
  index: number;
}

const SortableCourseItem: React.FC<SortableCourseItemProps> = ({
  course,
  index,
}) => {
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
      className={`bg-background ${index !== 0 ? "border-b border-dotted border-Neutral-500 stroke-width-1" : ""}`}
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

const CoursesPriorityList: React.FC<CoursesPriorityListProps> = ({
  courses,
  onCoursesReorder,
}) => {
  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    }),
  );

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    if (active.id !== over?.id) {
      const oldIndex = courses.findIndex((course) => course._id === active.id);
      const newIndex = courses.findIndex((course) => course._id === over?.id);

      const newCourses = arrayMove(courses, oldIndex, newIndex);
      const updatedCourses = newCourses.map((course, index) => ({
        ...course,
        priority: index + 1,
      }));

      onCoursesReorder(updatedCourses);
    }
  };

  if (courses.length === 0) return null;

  return (
    <div className="mt-6">
      <h3 className="text-sm font-medium mb-4">اولویت نمایش دوره‌ها</h3>
      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragEnd={handleDragEnd}
      >
        <SortableContext
          items={courses.map((course) => course._id)}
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

export default CoursesPriorityList;
