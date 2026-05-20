import { useState, useRef } from "react";
import { UploadResult } from "@/components/pages/profile/types/user";

export const useImageUpload = () => {
  const [uploadState, setUploadState] = useState<string>("idle");
  const [uploadResult, setUploadResult] = useState<UploadResult | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const chunkedFileUploadRef = useRef<any>(null);

  const handleProfileImageUpload = (fileUrl: string) => {
    setUploadState("complete");
    setUploadResult({
      fileUrl: fileUrl,
      timestamp: new Date().toISOString(),
      status: "success",
    });
    return fileUrl;
  };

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

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) {
      const chunkedFileUploadInput = document.querySelector(
        '.chunked-file-upload input[type="file"]',
      );
      if (chunkedFileUploadInput) {
        const dataTransfer = new DataTransfer();
        dataTransfer.items.add(e.target.files[0]);
        (chunkedFileUploadInput as HTMLInputElement).files = dataTransfer.files;
        const event = new Event("change", { bubbles: true });
        chunkedFileUploadInput.dispatchEvent(event);
      }
    }
  };

  const resetUpload = () => {
    setUploadState("idle");
    setUploadResult(null);
  };

  return {
    uploadState,
    uploadResult,
    fileInputRef,
    chunkedFileUploadRef,
    handleProfileImageUpload,
    handleEditPictureClick,
    handleFileInputChange,
    resetUpload,
  };
};
