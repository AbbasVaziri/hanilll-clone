import { RefObject } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import Trash3 from "@/components/icons/Trash3";
import EditPicture from "@/components/icons/EditPicture";
import ChunkedFileUpload from "@/components/ChunkedFileUpload/ChunkedFileUpload";
import { ChunkedFileUploadRefType } from "../types";

interface ProfileImageSectionProps {
  profileImage: string;
  uploadState: string;
  profileImageError: string;
  fileSizeError: string;
  onUploadComplete: (fileUrl: string) => void;
  onReset: () => void;
  onError: (
    errorType: "size" | "type" | "network" | "general",
    errorMessage: string,
  ) => void;
  onEditClick: () => void;
  chunkedFileUploadRef: RefObject<ChunkedFileUploadRefType | null>;
  fileInputRef: RefObject<HTMLInputElement | null>;
}

export const ProfileImageSection = ({
  profileImage,
  uploadState,
  profileImageError,
  fileSizeError,
  onUploadComplete,
  onReset,
  onError,
  onEditClick,
  chunkedFileUploadRef,
  fileInputRef,
}: ProfileImageSectionProps) => {
  return (
    <>
      <div className="flex justify-center lg:justify-start mb-6">
        <div className="relative">
          <Avatar className="w-28 h-28 border-2 border-gray-200">
            <AvatarImage
              src={profileImage || "/profile-avatar.jpg"}
              alt="نمایه کاربر"
            />
            <AvatarFallback>کاربر</AvatarFallback>
          </Avatar>

          <div className="absolute bottom-0 right-0 flex space-x-14">
            <button
              className="bg-white rounded-full p-1 shadow-md cursor-pointer"
              onClick={onReset}
            >
              <Trash3 />
            </button>
            <button
              className="bg-white rounded-full p-1 shadow-md cursor-pointer"
              onClick={onEditClick}
            >
              <EditPicture />
            </button>
          </div>
        </div>
      </div>

      {(profileImageError || fileSizeError) && (
        <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-md">
          {profileImageError && (
            <p className="text-sm text-red-600 mb-1">{profileImageError}</p>
          )}
          {fileSizeError && (
            <p className="text-sm text-red-600">{fileSizeError}</p>
          )}
        </div>
      )}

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

      <div className="grid gap-y-6 gap-x-[26px] lg:grid-cols-2 mt-6">
        <div className="hidden lg:col-span-2">
          <h3 className="font-medium text-gray-700 mb-2">
            آپلود تصویر پروفایل
          </h3>
          <ChunkedFileUpload
            ref={chunkedFileUploadRef}
            onUploadComplete={onUploadComplete}
            maxFileSize={10 * 1024 * 1024}
            allowedFileTypes={["image/jpeg", "image/png", "image/jpg"]}
            className="mb-4 chunked-file-upload"
            onError={onError}
          />

          {uploadState === "idle" && !profileImageError && !fileSizeError && (
            <p className="text-sm text-gray-500 mt-2">
              لطفا تصویر پروفایل را آپلود کنید
            </p>
          )}
          {uploadState === "uploading" && (
            <p className="text-sm text-blue-500 mt-2">در حال آپلود تصویر...</p>
          )}
          {uploadState === "complete" && (
            <p className="text-sm text-green-500 mt-2">
              آپلود تصویر با موفقیت انجام شد!
            </p>
          )}
          {uploadState === "error" && (
            <p className="text-sm text-red-500 mt-2">خطا در آپلود تصویر</p>
          )}
        </div>
      </div>
    </>
  );
};
