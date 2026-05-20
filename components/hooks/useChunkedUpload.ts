import { useCallback, useEffect, useState, useRef } from "react";
import axios, { AxiosInstance } from "axios";

export interface ChunkUploadProgress {
  file: File;
  uploadId: string;
  totalChunks: number;
  uploadedChunks: number;
  isPaused: boolean;
  isComplete: boolean;
  currentChunkIndex: number;
}

interface UseChunkedUploadOptions {
  baseURL?: string;
  chunkSize?: number;
  timeoutMs?: number;
  apiClient?: AxiosInstance;
  onComplete?: (fileUrl: string) => void;
  setIsLoading?: (loading: boolean) => void;
  onError?: (
    errorType: "size" | "type" | "network" | "general",
    errorMessage: string,
  ) => void;
  maxFileSize?: number;
}

export const useChunkedUpload = ({
  baseURL,
  chunkSize = 0.9 * 1024 * 1024,
  timeoutMs = 30000,
  apiClient,
  onError,
  maxFileSize,
  onComplete,
  setIsLoading,
}: UseChunkedUploadOptions) => {
  const client = apiClient ?? axios.create({ baseURL: baseURL ?? "" });
  const [progress, setProgress] = useState<ChunkUploadProgress | null>(null);
  const [error, setError] = useState<string | null>(null);
  const isProcessingRef = useRef(false);

  const initialize = useCallback(
    async (file: File) => {
      try {
        const resp = await client.post("/uploads/initialize", {
          fileName: file.name,
          fileSize: file.size,
          fileType: file.type,
          totalChunks: Math.ceil(file.size / chunkSize),
        });

        if (resp.data?.status === "success") {
          setIsLoading?.(true);
          const uploadId = resp.data.data.uploadId;
          setProgress({
            file,
            uploadId,
            totalChunks: Math.ceil(file.size / chunkSize),
            uploadedChunks: 0,
            isPaused: false,
            isComplete: false,
            currentChunkIndex: 0,
          });
          setError(null);
          return uploadId;
        }
        throw new Error(resp.data?.message || "initialize failed");
      } catch (err: any) {
        const errorMessage = err?.message || "خطا در ارتباط با سرور";

        if (
          errorMessage.includes("حجم فایل") ||
          errorMessage.includes("بیش از حد مجاز") ||
          errorMessage.includes("413")
        ) {
          const sizeErrorMessage = `حجم فایل باید کمتر از ${(maxFileSize ?? 10 * 1024 * 1024) / (1024 * 1024)} مگابایت باشد`;
          setError(sizeErrorMessage);
          onError?.("size", sizeErrorMessage);
        } else if (
          errorMessage.toLowerCase().includes("network") ||
          errorMessage.toLowerCase().includes("اتصال") ||
          errorMessage.includes("ERR_FAILED")
        ) {
          setError("خطای اینترنت. لطفا اتصال خود را بررسی کنید");
          onError?.("network", "خطای اینترنت. لطفا اتصال خود را بررسی کنید");
        } else {
          setError(errorMessage);
          onError?.("general", errorMessage);
        }

        throw err;
      }
    },
    [client, chunkSize, setIsLoading, onError, maxFileSize],
  );

  const uploadChunk = useCallback(
    async (chunkIndex: number): Promise<boolean> => {
      if (!progress || progress.isPaused) return false;
      const { file, uploadId } = progress;
      const start = chunkIndex * chunkSize;
      const end = Math.min(file.size, start + chunkSize);
      const chunk = file.slice(start, end);
      const formData = new FormData();
      formData.append("file", new Blob([chunk]), file.name);

      try {
        const resp = await client.post(
          `/uploads/${uploadId}/${chunkIndex}`,
          formData,
          {
            headers: { "Content-Type": "multipart/form-data" },
            timeout: timeoutMs,
          },
        );
        if (resp.data?.status === "success") {
          setProgress((prev) =>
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
        setError("Server returned non-success for chunk");
        return false;
      } catch (err: any) {
        setError(err?.message || "Chunk upload failed");
        return false;
      }
    },
    [progress, chunkSize, client, timeoutMs],
  );

  const complete = useCallback(async (): Promise<void> => {
    if (!progress) return;
    try {
      const resp = await client.post(`/uploads/${progress.uploadId}/complete`);
      if (resp.data?.status === "success") {
        setProgress((prev) => (prev ? { ...prev, isComplete: true } : null));
        setIsLoading?.(false);
        setError(null);
        onComplete?.(resp.data.data.fileUrl);
      } else {
        throw new Error(resp.data?.message || "complete failed");
      }
    } catch (err: any) {
      setError(err?.message || "Failed to complete upload");
    }
  }, [progress, client, onComplete, setIsLoading]);

  const process = useCallback(
    async (maxRetries = 3) => {
      if (
        !progress ||
        progress.isPaused ||
        progress.isComplete ||
        isProcessingRef.current
      )
        return;
      isProcessingRef.current = true;
      let idx = progress.currentChunkIndex;
      while (idx < progress.totalChunks) {
        if (!progress || progress.isPaused) break;
        let ok = false;
        let tries = 0;
        while (!ok && tries < maxRetries) {
          ok = await uploadChunk(idx);
          if (!ok) {
            tries++;
            await new Promise((r) => setTimeout(r, 1000));
          }
        }
        if (!ok) {
          setError(
            `Failed to upload chunk ${idx} after ${maxRetries} attempts. Please try again`,
          );
          break;
        }
        idx++;
      }
      if (idx === progress.totalChunks) await complete();
      isProcessingRef.current = false;
    },
    [progress, uploadChunk, complete],
  );

  useEffect(() => {
    if (
      progress &&
      !progress.isPaused &&
      !progress.isComplete &&
      progress.uploadedChunks === 0
    ) {
      process();
    }
  }, [progress, process]);

  const pause = () => setProgress((p) => (p ? { ...p, isPaused: true } : null));
  const resume = () =>
    setProgress((p) => (p ? { ...p, isPaused: false } : null));
  const reset = () => {
    setProgress(null);
    setError(null);
  };

  return {
    progress,
    error,
    initialize,
    uploadChunk,
    complete,
    process,
    pause,
    resume,
    reset,
    client,
  };
};
