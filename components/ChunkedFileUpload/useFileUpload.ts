import { useState, useRef, useCallback } from "react";
import { UploadProgress } from "./types";
import ApiClient from "@/service/ApiService";

const DEFAULT_CHUNK_SIZE = 5 * 1024 * 1024; // 5MB

export const useFileUpload = (
  uploadEndpoint: string,
  finalizeEndpoint: string,
  chunkSize = DEFAULT_CHUNK_SIZE,
) => {
  const [progress, setProgress] = useState<UploadProgress | null>(null);
  const [error, setError] = useState<any>(null);
  const abortControllerRef = useRef<AbortController | null>(null);

  // Create API client instance
  const apiClient = new ApiClient();

  const uploadChunk = useCallback(
    async (
      chunkIndex: number,
      uploadProgress: UploadProgress,
    ): Promise<boolean> => {
      const { file, fileId, totalChunks } = uploadProgress;
      const start = chunkIndex * chunkSize;
      const end = Math.min(file.size, start + chunkSize);
      const chunk = file.slice(start, end);

      const formData = new FormData();
      formData.append("chunk", chunk);
      formData.append("chunkIndex", chunkIndex.toString());
      formData.append("fileId", fileId);
      formData.append("fileName", file.name);
      formData.append("totalChunks", totalChunks.toString());

      try {
        await apiClient.uploadFile(
          uploadEndpoint,
          formData,
          undefined,
          {
            "Content-Type": "multipart/form-data",
          },
          false,
        );
        return true;
      } catch (err) {
        setError({
          code: "CHUNK_UPLOAD_ERROR",
          message: "Failed to upload chunk",
        });
        return false;
      }
    },
    [uploadEndpoint, chunkSize],
  );

  const startUpload = useCallback(
    async (file: File) => {
      const fileId = `${Date.now()}-${file.name}`;
      const totalChunks = Math.ceil(file.size / chunkSize);

      setProgress({
        file,
        fileId,
        totalChunks,
        uploadedChunks: 0,
        isPaused: false,
        isComplete: false,
        currentChunkIndex: 0,
        failedChunks: [],
      });

      return fileId;
    },
    [chunkSize],
  );

  const pauseUpload = useCallback(() => {
    abortControllerRef.current?.abort();
    setProgress((prev) => (prev ? { ...prev, isPaused: true } : null));
  }, []);

  const resumeUpload = useCallback(() => {
    setProgress((prev) => (prev ? { ...prev, isPaused: false } : null));
  }, []);

  return {
    progress,
    error,
    startUpload,
    pauseUpload,
    resumeUpload,
    uploadChunk,
  };
};
