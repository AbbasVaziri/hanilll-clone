"use client";

import React, { useRef } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import Trash3 from "@/components/icons/Trash3";
import EditPicture from "@/components/icons/EditPicture";
import ChunkedFileUpload from "@/components/ChunkedFileUpload/ChunkedFileUpload";
import {
  ChunkedFileUploadRefType,
  ErrorType,
} from "@/types/EditInstructorProfile";

interface ProfileImageUploaderProps {
  profileImage: string;
  profileImageError: string;
  fileSizeError: string;
  onUploadComplete: (fileUrl: string) => void;
  onUploadStart?: () => void;
  onError: (errorType: ErrorType, errorMessage: string) => void;
  onClearImage: () => void;
  onClearErrors: () => void;
}

const ProfileImageUploader: React.FC<ProfileImageUploaderProps> = ({
  profileImage,
  profileImageError,
  fileSizeError,
  onUploadComplete,
  onUploadStart,
  onError,
  onClearImage,
  onClearErrors,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const chunkedFileUploadRef = useRef<ChunkedFileUploadRefType>(null);

  const handleEditPictureClick = () => {
    const fileInput = document.querySelector(
      '.chunked-file-upload input[type="file"]',
    );
    if (fileInput) {
      (fileInput as HTMLInputElement).click();
    } else if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  const handleTrashClick = () => {
    onClearImage();
    onClearErrors();
  };

  return (
    <div className="flex justify-center lg:justify-start mb-6 max-w-[488px] mx-auto">
      <div className="relative mb-6">
        <Avatar className="w-28 h-28 border-2 border-gray-200">
          <AvatarImage
            src={profileImage || "/profile-avatar.jpg"}
            alt="نمایه کاربر"
          />
          <AvatarFallback>کاربر</AvatarFallback>
        </Avatar>

        <div className="absolute bottom-0 right-0 flex space-x-14">
          <button
            type="button"
            className="bg-white rounded-full p-1 shadow-md"
            onClick={handleTrashClick}
          >
            <Trash3 />
          </button>
          <button
            type="button"
            className="bg-white rounded-full p-1 shadow-md"
            onClick={handleEditPictureClick}
          >
            <EditPicture />
          </button>
        </div>
      </div>

      {/* Hidden file input for fallback */}
      <input
        type="file"
        ref={fileInputRef}
        className="hidden"
        accept="image/jpeg,image/png,image/jpg"
        onChange={(e) => {
          if (e.target.files?.[0]) {
            const chunkedFileUploadInput = document.querySelector(
              '.chunked-file-upload input[type="file"]',
            );
            if (chunkedFileUploadInput) {
              const dataTransfer = new DataTransfer();
              dataTransfer.items.add(e.target.files[0]);
              (chunkedFileUploadInput as HTMLInputElement).files =
                dataTransfer.files;
              const event = new Event("change", { bubbles: true });
              chunkedFileUploadInput.dispatchEvent(event);
            }
          }
        }}
      />

      {/* Desktop upload component */}
      <div className="hidden">
        <h3 className="font-medium text-gray-700 mb-2">آپلود تصویر پروفایل</h3>
        <ChunkedFileUpload
          ref={chunkedFileUploadRef}
          onUploadComplete={onUploadComplete}
          onUploadStart={onUploadStart}
          maxFileSize={20 * 1024 * 1024}
          allowedFileTypes={["image/jpeg", "image/png", "image/jpg"]}
          className="mb-4 chunked-file-upload"
          onError={onError}
        />
      </div>
    </div>
  );
};

export default ProfileImageUploader;
