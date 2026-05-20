export interface ResponseFile {
  status: string;
  message: string;
  data: DataFile;
}

export interface DataFile {
  fileUrl: string;
  fileName?: string;
  fileSize?: number;
  fileType?: string;
  videoduration?: number | null;
  uploadId?: string;
}

export interface UploadProgress {
  totalChunks: number;
  uploadedChunks: number;
  file: File;
  // `fileId` kept for backward compatibility; some modules use `uploadId` instead.
  fileId?: string;
  uploadId?: string;
  isPaused: boolean;
  isComplete: boolean;
  currentChunkIndex: number;
  failedChunks: number[];
}

// // Alias used by the hook/shared code
// export type ChunkUploadProgress = UploadProgress;

// Representation of an item shown in the uploader UI (DocumentUploader uses this shape)
export interface FileItem {
  file: File;
  progress: number;
  uploaded: boolean;
  error?: string;
  isChunked?: boolean;
  uploadId?: string;
  totalChunks?: number;
  uploadedChunks?: number;
  isPaused?: boolean;
  currentChunkIndex?: number;
  isComplete?: boolean;
  dataFile?: DataFile;
}

// Shape returned when initializing an upload on the server
export interface UploadInitResponse {
  status: string;
  message?: string;
  data: {
    uploadId: string;
    totalChunks?: number;
  };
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
