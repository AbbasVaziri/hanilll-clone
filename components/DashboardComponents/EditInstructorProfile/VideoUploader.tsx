"use client";

import React, { useState } from "react";
import Cover from "@/components/reusableComponents/Cover";
import {
  VideoUploadResultType,
  UploadState,
} from "@/types/EditInstructorProfile";

interface VideoUploaderProps {
  videoUploadState: UploadState;
  videoUploadResult: VideoUploadResultType | null;
  onUploadComplete: (fileUrl: string) => void;
  onUploadStart?: () => void;
  onUploadFailure: (errorMessage: string) => void;
  onClearUpload: () => void;
}

const VideoUploader: React.FC<VideoUploaderProps> = ({
  videoUploadState,
  videoUploadResult,
  onUploadComplete,
  onUploadStart,
  onUploadFailure,
  onClearUpload,
}) => {
  const [coverImage, setCoverImage] = useState<File | null>(null);

  const handleImageChange = (
    file: File | null,
    fileData?: { fileUrl: string },
  ) => {
    if (file) {
      onClearUpload();

      const maxSizeBytes = 200 * 1024 * 1024; // 200MB
      if (file.size > maxSizeBytes) {
        onUploadFailure("حجم فایل باید کمتر از 200 مگابایت باشد");
        return;
      }

      setCoverImage(file);
    }

    if (fileData) {
      onUploadComplete(fileData.fileUrl);
    }

    if (!file && !fileData) {
      setCoverImage(null);
      onClearUpload();
    }
  };

  const getStatusMessage = () => {
    switch (videoUploadState) {
      case "uploading":
        return <p className="text-blue-500">در حال آپلود ویدیو...</p>;
      case "complete":
        return (
          <p className="text-green-500">آپلود ویدیو با موفقیت انجام شد!</p>
        );
      case "error":
        return (
          <p className="text-red-500">
            خطا در آپلود ویدیو. لطفا دوباره تلاش کنید.
          </p>
        );
      default:
        return null;
    }
  };

  return (
    <div className="mb-4">
      <h3 className="font-medium text-sm text-gray-700 mb-2">
        فیلم روایت (اختیاری)
      </h3>
      <Cover
        title=""
        titleDescription="برای بارگذاری فیلم روایت اینجا کلیک کنید."
        description={
          <div className="flex flex-col gap-3">
            <p>حجم فایل باید کمتر از 200 مگابایت باشد.</p>
            <p>(فرمت‌های مجاز: MP4، WEBM)</p>
            {getStatusMessage()}
          </div>
        }
        onImageChange={(file, fileData) => {
          handleImageChange(file, fileData as any);
        }}
        setIsLoading={(loading) => {
          if (loading) onUploadStart?.();
        }}
        maxSizeKB={200000}
        allowedFormats={["mp4", "webm"]}
        type="video"
        url={videoUploadResult?.fileUrl}
      />
    </div>
  );
};

export default VideoUploader;
