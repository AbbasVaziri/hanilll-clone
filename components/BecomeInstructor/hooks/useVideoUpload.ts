import { useState } from "react";
import { VideoUploadResultType } from "../types";

export const useVideoUpload = () => {
  const [coverImage, setCoverImage] = useState<File | null>(null);
  const [videoUploadState, setVideoUploadState] = useState<string>("idle");
  const [videoUploadResult, setVideoUploadResult] =
    useState<VideoUploadResultType | null>(null);
  const [isVideoUploading, setIsVideoUploading] = useState(false);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const clearVideoUploadError = () => {
    setVideoUploadState("idle");
    setVideoUploadResult(null);
    setCoverImage(null);
  };

  const handleVideoUploadError = (errorMessage: string) => {
    setVideoUploadState("error");
    scrollToTop();
  };

  const handleVideoUpload = (fileUrl: string) => {
    setVideoUploadState("complete");
    setVideoUploadResult({
      fileUrl: fileUrl,
      timestamp: new Date().toISOString(),
      status: "success",
    });
  };

  const handleVideoUploadFailure = (errorMessage: string) => {
    setVideoUploadState("error");
    setVideoUploadResult(null);
    setCoverImage(null);
    handleVideoUploadError(errorMessage);
  };

  const handleVideoChange = (
    file: File | null,
    fileData?: { fileUrl: string },
  ) => {
    if (file) {
      clearVideoUploadError();

      const maxSizeBytes = 200 * 1024 * 1024; // 200MB
      if (file.size > maxSizeBytes) {
        handleVideoUploadFailure("حجم فایل باید کمتر از 200 مگابایت باشد");
        return;
      }

      setCoverImage(file);
      setVideoUploadState("uploading");
      setIsVideoUploading(true);
    }

    if (fileData) {
      handleVideoUpload(fileData.fileUrl);
      setIsVideoUploading(false);
    }

    if (!file && !fileData) {
      setVideoUploadState("idle");
      setVideoUploadResult(null);
      setCoverImage(null);
      setIsVideoUploading(false);
    }
  };

  return {
    coverImage,
    videoUploadState,
    videoUploadResult,
    isVideoUploading,
    setCoverImage,
    setIsVideoUploading,
    handleVideoChange,
    clearVideoUploadError,
  };
};
