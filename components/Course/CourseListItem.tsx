import Image from "next/image";
import { useState } from "react";

interface CourseListItemProps {
  _id: string;
  title: string;
  imageUrl: string;
}

const CourseListItem: React.FC<CourseListItemProps> = ({
  _id,
  title,
  imageUrl,
}) => {
  const [imageError, setImageError] = useState(false);
  return (
    <div className="flex items-center justify-between w-full">
      <div className="flex items-center gap-3">
        <Image
          src={
            imageError
              ? "/course-placeholder.jpg"
              : imageUrl || "/course-placeholder.jpg"
          }
          alt={title}
          width={40}
          height={40}
          className="w-10 h-10 rounded-md object-cover"
          onError={() => setImageError(true)}
        />
        <span className="text-sm font-medium">{title}</span>
      </div>
    </div>
  );
};

export default CourseListItem;
