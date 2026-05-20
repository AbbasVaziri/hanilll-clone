import React, {
  forwardRef,
  useCallback,
  useEffect,
  useRef,
  useState,
  RefObject,
} from "react";
import { useChunkedUpload } from "@/components/hooks/useChunkedUpload";
import { FileValidator } from "@/lib/fileValidator";
import { UploadProgressCard } from "@/components/FileUpload/UploadProgressCard";

const DEFAULT_CHUNK_SIZE = 0.9 * 1024 * 1024;

interface ChunkedFileUploadProps {
  onUploadComplete: (fileUrl: string) => void;
  onUploadStart?: () => void;
  onError?: (
    errorType: "size" | "type" | "network" | "general",
    errorMessage: string,
  ) => void;
  maxFileSize?: number;
  allowedFileTypes?: string[];
  chunkSize?: number;
  className?: string;
  ref?: RefObject<any>;
}

const ChunkedFileUpload = forwardRef<any, ChunkedFileUploadProps>(
  (
    {
      onUploadComplete,
      onUploadStart,
      onError,
      maxFileSize = 10 * 1024 * 1024,
      allowedFileTypes = [],
      chunkSize = DEFAULT_CHUNK_SIZE,
      className = "",
    },
    _ref,
  ) => {
    const [localError, setLocalError] = useState<string | null>(null);
    const fileInputRef = useRef<HTMLInputElement | null>(null);

    // use shared hook
    const {
      progress,
      error: hookError,
      initialize,
      process: processUpload,
      pause,
      resume,
      reset,
    } = useChunkedUpload({
      baseURL: process.env.NEXT_PUBLIC_API_URL || "",
      chunkSize,
      onComplete: (fileUrl) => {
        onUploadComplete?.(fileUrl);
      },
    });

    useEffect(() => {
      if (hookError) {
        setLocalError(hookError);
        onError?.("network", hookError);
      }
    }, [hookError, onError]);

    // validate and start upload (replace previous initializeUpload/handleFileChange)
    const handleFile = useCallback(
      async (file: File) => {
        const sizeErr = FileValidator.validateSize(file, maxFileSize);
        if (sizeErr) {
          setLocalError(sizeErr);
          onError?.("size", sizeErr);
          return;
        }
        if (allowedFileTypes && allowedFileTypes.length > 0) {
          const looksLikeMime = allowedFileTypes.some((t) => t.includes("/"));
          let typeErr: string | null = null;
          if (looksLikeMime) {
            if (!allowedFileTypes.includes(file.type)) {
              typeErr = `فرمت فایل نامعتبر است. فرمت‌های مجاز: ${allowedFileTypes.join(
                ", ",
              )}`;
            }
          } else {
            typeErr = FileValidator.validateExtension(file, allowedFileTypes);
          }
          if (typeErr) {
            setLocalError(typeErr);
            onError?.("type", typeErr);
            return;
          }
        }

        try {
          onUploadStart?.();
          setLocalError(null);
          await initialize(file);

          processUpload();
        } catch (err: any) {
          const msg = err?.message || "Failed to start upload";
          setLocalError(msg);
          onError?.("general", msg);
        }
      },
      [
        allowedFileTypes,
        maxFileSize,
        initialize,
        onError,
        onUploadStart,
        processUpload,
      ],
    );

    const pauseUpload = useCallback(() => {
      pause();
    }, [pause]);

    const resumeUpload = useCallback(() => {
      resume();
      processUpload();
    }, [resume, processUpload]);

    const cancelUpload = useCallback(() => {
      reset();
      setLocalError(null);
    }, [reset]);

    // file input handler (wire to UI file input)
    const onFileInputChange = useCallback(
      (e: React.ChangeEvent<HTMLInputElement>) => {
        const f = e.target.files?.[0];
        if (f) handleFile(f);
        // reset input so same file can be selected again later
        if (fileInputRef.current) fileInputRef.current.value = "";
      },
      [handleFile],
    );

    // Render: use UploadProgressCard for shared UI
    return (
      <div className={`chunked-file-upload ${className}`}>
        <input
          ref={fileInputRef}
          type="file"
          onChange={onFileInputChange}
          accept={allowedFileTypes?.join(",")}
          className="hidden"
        />

        {/* show progress card when an upload is active */}
        {progress && (
          <UploadProgressCard
            fileName={progress.file.name}
            fileSize={progress.file.size}
            uploadedChunks={progress.uploadedChunks}
            totalChunks={progress.totalChunks}
            error={localError}
            isComplete={progress.isComplete}
            showControls={true}
            onPause={pauseUpload}
            onResume={resumeUpload}
            onCancel={cancelUpload}
            onReset={cancelUpload}
          />
        )}
      </div>
    );
  },
);

ChunkedFileUpload.displayName = "ChunkedFileUpload";

export default ChunkedFileUpload;
