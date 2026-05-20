"use client";
import {
  ReactNode,
  useState,
  useRef,
  ChangeEvent,
  useCallback,
  useEffect,
} from "react";
import UploadImageIcon from "../icons/UploadImageIcon";
import Image from "next/image";
import TrashIcon from "../icons/TrashIcon";
import axios from "axios";
import { NextPage } from "next";
import { DataFile } from "@/types/UploadFiles";

// Constants for chunked upload
const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000/api/v2";
const DEFAULT_CHUNK_SIZE = 0.9 * 1024 * 1024; // 0.9MB

// Create a dedicated axios instance with the correct base URL
const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

interface Props {
  url?: string;
  title: string;
  titleDescription: string;
  description: ReactNode;
  onImageChange?: (file: File | null, fileUrl?: DataFile) => void;
  maxSizeKB?: number;
  allowedFormats?: string[];
  type: "video" | "image";
  chunkSize?: number;
  setIsLoading?: (loading: boolean) => void;
  IconLogoUploade?: ReactNode;
}

interface UploadProgress {
  totalChunks: number;
  uploadedChunks: number;
  file: File;
  uploadId: string;
  isPaused: boolean;
  isComplete: boolean;
  currentChunkIndex: number;
}

const Cover: NextPage<Props> = ({
  title,
  url,
  titleDescription,
  description,
  onImageChange,
  maxSizeKB = 500,
  allowedFormats = ["jpeg", "jpg", "png"],
  type,
  chunkSize = DEFAULT_CHUNK_SIZE,
  setIsLoading,
  IconLogoUploade,
}) => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [removeFile, setRemoveFile] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [uploadProgress, setUploadProgress] = useState<UploadProgress | null>(
    null,
  );
  useEffect(() => {
    if (url && url !== selectedImage) {
      if (!removeFile) {
        setSelectedImage(url);
      }
    }
  }, [url, selectedImage]);

  const formatFils = allowedFormats
    .map((item) => (item = "." + item))
    .join(",");
  const handleClick = () => {
    // e.preventDefault();
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  // Chunked upload functions
  // Improved initialize upload function
  const initializeUpload = async (file: File): Promise<string> => {
    try {
      const response = await apiClient.post(`/uploads/initialize`, {
        fileName: file.name,
        fileSize: file.size,
        fileType: file.type,
        totalChunks: Math.ceil(file.size / chunkSize),
      });

      if (response.data.status === "success") {
        if (!!setIsLoading) setIsLoading(true);
        return response.data.data.uploadId;
      }
      throw new Error("Failed to initialize upload");
    } catch (error: Error | unknown) {
      console.error("Initialize upload error:", error);
      if (axios.isAxiosError(error)) {
        console.error("Request details:", error.config);
        console.error("Response details:", error.response?.data);
      }
      throw new Error(
        axios.isAxiosError(error)
          ? error.response?.data?.message || "Failed to initialize upload"
          : "Failed to initialize upload",
      );
    }
  };

  // Improved uploadChunk function with better error handling
  const uploadChunk = useCallback(
    async (chunkIndex: number, progress: UploadProgress): Promise<boolean> => {
      if (!progress || progress.isPaused) return false;

      const { file, uploadId } = progress;
      const start = chunkIndex * chunkSize;
      const end = Math.min(file.size, start + chunkSize);
      const chunk = file.slice(start, end);

      const formData = new FormData();
      formData.append("file", new Blob([chunk]), file.name);

      try {
        const response = await apiClient.post(
          `/uploads/${uploadId}/${chunkIndex}`,
          formData,
          {
            headers: {
              "Content-Type": "multipart/form-data",
            },
            timeout: 30000, // 30 seconds timeout
          },
        );

        if (response.data.status === "success") {
          setUploadProgress((prev) =>
            prev
              ? {
                  ...prev,
                  uploadedChunks: prev.uploadedChunks + 1,
                  currentChunkIndex: chunkIndex + 1,
                }
              : null,
          );

          return true;
        }

        console.error(
          `Server returned non-success status for chunk ${chunkIndex}:`,
          response.data,
        );
        return false;
      } catch (error) {
        console.error(`Chunk upload error (${chunkIndex}):`, error);
        if (axios.isAxiosError(error)) {
          console.error("Request details:", error.config);
          console.error("Response details:", error.response?.data);

          if (error.code === "ECONNABORTED") {
            console.error(
              "Request timed out. Network might be slow or unstable.",
            );
          }
        }
        return false;
      }
    },
    [chunkSize],
  );

  // Improved completeUpload function
  const completeUpload = useCallback(
    async (progress: UploadProgress): Promise<void> => {
      if (!progress) return;

      try {
        const response = await apiClient.post(
          `/uploads/${progress.uploadId}/complete`,
        );

        if (response.data.status === "success") {
          setUploadProgress((prev) =>
            prev ? { ...prev, isComplete: true } : null,
          );
          if (!response.data.data.videoduration && type === "video") {
            setError(" دوباره بارگزاری کنید");
            return;
          } else {
            onImageChange?.(response.data.data.fileUrl, {
              fileName: progress.file.name,
              fileSize: progress.file.size,
              fileType: progress.file.type,
              videoduration: response.data.data.videoduration,
              fileUrl: response.data.data.fileUrl,
            });
          }
          if (setIsLoading) setIsLoading(false);
          // onImageChange?.(progress.file, response.data.data.fileUrl);
        }
      } catch (error: Error | unknown) {
        setError(
          axios.isAxiosError(error)
            ? error.response?.data?.message || "Failed to complete upload"
            : "Failed to complete upload",
        );
      }
    },
    [onImageChange],
  );

  // Improved processUpload function with retry mechanism
  const processUpload = useCallback(
    async (progress: UploadProgress) => {
      if (!progress || progress.isPaused || progress.isComplete) return;

      let currentIndex = progress.currentChunkIndex;
      const maxRetries = 3; // Maximum number of retries for each chunk

      while (currentIndex < progress.totalChunks) {
        // Check if upload has been paused
        const latestProgress = uploadProgress;
        if (latestProgress?.isPaused) break;

        let success = false;
        let retries = 0;

        // Try uploading the chunk with retries
        while (!success && retries < maxRetries) {
          success = await uploadChunk(currentIndex, progress);
          if (!success) {
            retries++;

            // Wait a bit before retrying
            await new Promise((resolve) => setTimeout(resolve, 1000));
          }
        }

        if (!success) {
          setError(
            `Failed to upload chunk ${currentIndex} after ${maxRetries} attempts. Please try again.`,
          );
          break;
        }

        currentIndex++;
      }

      // Check if all chunks have been uploaded
      if (currentIndex === progress.totalChunks) {
        await completeUpload(progress);
      }
    },
    [uploadProgress, uploadChunk, completeUpload],
  );

  // Improved file change handler
  const handleFileChange = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const isValid = validateImage(file);

    if (isValid) {
      // Create a local preview URL for the selected file
      const imageUrl = URL.createObjectURL(file);
      setSelectedImage(imageUrl);

      try {
        const totalChunks = Math.ceil(file.size / chunkSize);
        const uploadId = await initializeUpload(file);

        const newUploadProgress: UploadProgress = {
          file,
          uploadId,
          totalChunks,
          uploadedChunks: 0,
          isPaused: false,
          isComplete: false,
          currentChunkIndex: 0,
        };

        // Set the upload progress state for UI updates
        setUploadProgress(newUploadProgress);

        // Start the upload process with the new progress object
        processUpload(newUploadProgress);
      } catch (error: Error | unknown) {
        setError(
          error instanceof Error ? error.message : "An unknown error occurred",
        );
        setSelectedImage(null);
        onImageChange?.(null);
      }
    } else {
      setSelectedImage(null);
      onImageChange?.(null);
    }
  };

  // REMOVE THIS DUPLICATE FUNCTION - Delete the entire function below
  // const processUpload = useCallback(async () => {
  //   if (!uploadProgress || uploadProgress.isPaused || uploadProgress.isComplete)
  //     return;
  //   let currentIndex = uploadProgress.currentChunkIndex;
  //
  //   while (currentIndex < uploadProgress.totalChunks) {
  //     // if (uploadProgress.isPaused) break;
  //
  //     const success = await uploadChunk(currentIndex);
  //     if (!success) {
  //       setError(`Failed to upload chunk ${currentIndex}. Please try again.`);
  //       break;
  //     }
  //
  //     currentIndex++;
  //   }
  //
  //   if (currentIndex === uploadProgress.totalChunks) {
  //     await completeUpload();
  //   }
  // }, [uploadProgress, uploadChunk, completeUpload]);

  // Original validation function
  const validateImage = (file: File): boolean => {
    // Check file size
    if (file.size > maxSizeKB * 1024) {
      setError(`حجم فایل باید کمتر از ${maxSizeKB} کیلوبایت باشد.`);
      return false;
    }

    // Check file format
    if (type === "video" && file.type.split("/")[0] !== type) {
      setError(`فرمت فایل باید ${allowedFormats} باشد.`);
      return false;
    }
    if (type === "image" && file.type.split("/")[0] !== type) {
      setError(`فرمت فایل باید ${allowedFormats} باشد.`);
      return false;
    }

    // Validation passed
    setError(null);
    return true;
  };

  // Modified file change handler to use chunked upload

  const handleRemoveImage = () => {
    setSelectedImage(null);
    setError(null);
    setUploadProgress(null);
    setRemoveFile(true);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
    onImageChange?.(null);
    if (setIsLoading) setIsLoading(false);
  };

  return (
    <div className="">
      <div className="text-sm font-medium">{title}</div>
      <div
        className={`mt-2 rounded-xl ${
          selectedImage ? "" : `${!!IconLogoUploade ? "p-4" : "py-8 lg:py-14"}`
        } border-Primary-6 self-stretch ${!!IconLogoUploade ? "bg-[#DAF2F1]" : "[background:rgba(204,221,227,0.24)]"} border-2 border-dashed  ${!!IconLogoUploade ? "" : "flex flex-col items-center mx-auto gap-3"} cursor-pointer ${
          !selectedImage ? "hover:bg-[rgba(204,221,227,0.4)]" : ""
        }`}
        onClick={handleClick}
      >
        <input
          type="file"
          ref={fileInputRef}
          accept={formatFils}
          onChange={handleFileChange}
          className="hidden"
        />

        {selectedImage ? (
          <div className="relative w-full">
            <div className="relative aspect-video overflow-hidden rounded-lg">
              {type === "video" ? (
                <video
                  controls
                  src={selectedImage ? selectedImage : url}
                  className="w-full h-full object-cover rounded-2xl"
                />
              ) : (
                <Image
                  src={selectedImage ? selectedImage : (url ?? "")}
                  alt="Cover preview"
                  fill
                  className="object-cover"
                  unoptimized={selectedImage.startsWith("blob:")}
                />
              )}

              {/* Upload progress indicator */}
              {uploadProgress && !uploadProgress.isComplete && (
                <div className="absolute bottom-0 left-0 right-0 bg-black bg-opacity-50 text-white p-2">
                  <div className="w-full h-2 bg-gray-300 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-Primary-6 transition-all duration-300"
                      style={{
                        width: `${Math.round(
                          (uploadProgress.uploadedChunks /
                            uploadProgress.totalChunks) *
                            100,
                        )}%`,
                      }}
                    ></div>
                  </div>
                  <div className="text-xs text-center mt-1">
                    {Math.round(
                      (uploadProgress.uploadedChunks /
                        uploadProgress.totalChunks) *
                        100,
                    )}
                    %
                  </div>
                </div>
              )}
            </div>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handleRemoveImage();
              }}
              className="absolute top-2 right-2 border border-Dust-Red-5 bg-white rounded-lg p-2 w-8 h-8 flex items-center justify-center"
            >
              <TrashIcon />
            </button>
          </div>
        ) : (
          <>
            {IconLogoUploade ? (
              <>
                <div onClick={handleClick}></div>
                <div className="flex gap-2 text-Primary-6 text-base font-medium">
                  <span>{IconLogoUploade}</span>
                  {titleDescription}
                </div>
                <div className="text-Neutral-8 text-xs mr-8 font-normal leading-5">
                  {description}
                  <p>فرمت‌های مجاز: JPG, webp, PNG</p>
                </div>
              </>
            ) : (
              <>
                <div onClick={handleClick}>
                  <UploadImageIcon />
                </div>
                <div className="text-Primary-6 text-base font-medium leading-[110%]">
                  {titleDescription}
                </div>
                <div className="text-center text-Neutral-8 text-xs font-normal leading-[110%]">
                  {description}
                </div>
              </>
            )}
          </>
        )}

        {error && <div className="text-red-500 text-xs mt-2">{error}</div>}
      </div>
    </div>
  );
};

export default Cover;
