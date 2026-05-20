export interface UploadProgress {
  totalChunks: number;
  uploadedChunks: number;
  file: File;
  fileId: string;
  isPaused: boolean;
  isComplete: boolean;
  currentChunkIndex: number;
  failedChunks: number[];
}

export interface ChunkedFileUploadProps {
  onUploadComplete: (fileUrl: string) => void;
  onError?: (
    errorType: "size" | "type" | "network" | "general",
    errorMessage: string,
  ) => void;
  maxFileSize?: number;
  allowedFileTypes?: string[];
  chunkSize?: number;
  uploadEndpoint?: string;
  finalizeEndpoint?: string;
  buttonLabel?: string;
  className?: string;
}
