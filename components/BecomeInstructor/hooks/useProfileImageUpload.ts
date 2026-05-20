import { useState } from "react";
import { UploadResultType } from "../types";

export const useProfileImageUpload = () => {
  const [profileImage, setProfileImage] = useState<string>("");
  const [uploadState, setUploadState] = useState<string>("idle");
  const [uploadResult, setUploadResult] = useState<UploadResultType | null>(
    null,
  );
  const [profileImageError, setProfileImageError] = useState("");
  const [fileSizeError, setFileSizeError] = useState("");

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleProfileImageError = (errorMessage: string) => {
    setProfileImageError(errorMessage);
    scrollToTop();
  };

  const clearProfileImageError = () => {
    setProfileImageError("");
    setFileSizeError("");
  };

  const handleProfileImageUpload = (fileUrl: string) => {
    setProfileImage(fileUrl);
    setUploadState("complete");
    setUploadResult({
      fileUrl: fileUrl,
      timestamp: new Date().toISOString(),
      status: "success",
    });
    clearProfileImageError();
  };

  const resetProfileImage = () => {
    setProfileImage("");
    setUploadState("idle");
    setUploadResult(null);
    clearProfileImageError();
  };

  const handleUploadError = (
    errorType: "size" | "type" | "network" | "general",
    errorMessage: string,
  ) => {
    if (errorType === "size") {
      setFileSizeError("حجم فایل باید کمتر از 10 مگابایت باشد");
      scrollToTop();
    } else if (errorType === "network") {
      setFileSizeError("خطای آپلود عکس،سایز فایل بیش از حد مجاز است");
      scrollToTop();
    } else if (errorType === "type") {
      setFileSizeError(
        "فرمت فایل نامعتبر است. فقط فایل‌های JPEG، PNG و JPG مجاز هستند",
      );
      scrollToTop();
    } else {
      if (
        errorMessage.includes("حجم فایل") ||
        errorMessage.includes("بیش از حد مجاز") ||
        errorMessage.includes("413")
      ) {
        setFileSizeError("حجم فایل باید کمتر از 10 مگابایت باشد");
      } else {
        setFileSizeError(errorMessage || "خطا در آپلود فایل");
      }
      scrollToTop();
    }
  };

  return {
    profileImage,
    uploadState,
    uploadResult,
    profileImageError,
    fileSizeError,
    setFileSizeError,
    handleProfileImageError,
    clearProfileImageError,
    handleProfileImageUpload,
    resetProfileImage,
    handleUploadError,
  };
};
