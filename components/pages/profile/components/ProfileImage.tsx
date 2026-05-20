import React from "react";
import Image from "next/image";
import ChunkedFileUpload from "@/components/ChunkedFileUpload/ChunkedFileUpload";
import EditPicture from "@/components/icons/EditPicture";
import Trash3 from "@/components/icons/Trash3";
import { useImageUpload } from "@/components/pages/profile/hooks/useImageUpload";
import {
  ALLOWED_FILE_TYPES,
  MAX_FILE_SIZE,
} from "@/components/pages/profile/constants/formConstants";

interface ProfileImageProps {
  imageUrl: string;
  onImageChange: (imageUrl: string) => void;
}

const ProfileImage: React.FC<ProfileImageProps> = ({
  imageUrl,
  onImageChange,
}) => {
  const {
    fileInputRef,
    chunkedFileUploadRef,
    handleProfileImageUpload,
    handleEditPictureClick,
    handleFileInputChange,
    resetUpload,
  } = useImageUpload();

  const handleImageUpload = (fileUrl: string) => {
    handleProfileImageUpload(fileUrl);
    onImageChange(fileUrl);
  };

  const handleImageDelete = () => {
    onImageChange("");
    resetUpload();
  };

  return (
    <div className="flex justify-center md:justify-start mb-6">
      <div className="relative">
        <div className="h-28 w-28 rounded-full bg-gray-200 flex items-center justify-center overflow-hidden relative">
          {imageUrl ? (
            <Image
              src={imageUrl}
              alt="تصویر پروفایل"
              fill
              sizes="96px"
              className="rounded-full object-cover"
              priority
            />
          ) : (
            <Image
              src="/api/placeholder/100/100"
              alt="تصویر پروفایل"
              fill
              sizes="96px"
              className="rounded-full object-cover"
              priority
            />
          )}
        </div>
        <div className="absolute bottom-0 right-0 flex space-x-14">
          <button
            className="bg-white rounded-full p-1 shadow-md cursor-pointer"
            onClick={handleImageDelete}
          >
            <Trash3 />
          </button>
          <button
            className="bg-white rounded-full p-1 shadow-md cursor-pointer"
            onClick={handleEditPictureClick}
          >
            <EditPicture />
          </button>
        </div>
      </div>

      <input
        type="file"
        ref={fileInputRef}
        className="hidden"
        accept={ALLOWED_FILE_TYPES.join(",")}
        onChange={handleFileInputChange}
      />

      <div className="hidden">
        <ChunkedFileUpload
          ref={chunkedFileUploadRef}
          onUploadComplete={handleImageUpload}
          maxFileSize={MAX_FILE_SIZE}
          allowedFileTypes={ALLOWED_FILE_TYPES}
          className="mb-4 chunked-file-upload"
        />
      </div>
    </div>
  );
};

export default ProfileImage;
