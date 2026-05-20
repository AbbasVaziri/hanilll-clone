import { useRef, ChangeEvent, RefObject } from "react";
import type { Dispatch, SetStateAction } from "react";
import { DataFile, FileItem as FileItemType } from "@/types/UploadFiles";

type AddAttachmentFn = (df: DataFile) => void;
type RemoveAttachmentFn = (fileName: string) => void;

export function useDocumentFileHandlers(params: {
  files: FileItemType[];
  setFiles: Dispatch<SetStateAction<FileItemType[]>>;
  onChange?: (files: File[]) => void;
  onFileUploaded?: (fileUrl: string, file: DataFile) => void;
  onFileRemoved?: (fileName: string) => void;
  addAttachment?: AddAttachmentFn;
  removeAttachment?: RemoveAttachmentFn;
  simulateIntervalMs?: number;
  validateFile?: (file: File) => boolean;
  initialize?: (file: File) => Promise<void>;
  useRealUpload?: boolean;
  fileInputRef?: RefObject<HTMLInputElement>;
  setError?: (err: string | null) => void;
}) {
  const {
    files,
    setFiles,
    onChange,
    onFileUploaded,
    onFileRemoved,
    addAttachment,
    removeAttachment,
    simulateIntervalMs = 300,
  } = params;

  const intervalsRef = useRef<Set<number>>(new Set());

  const { validateFile, initialize, useRealUpload, fileInputRef, setError } =
    params as any;

  const simulateUpload = (fileIndex: number) => {
    let p = 0;
    const intervalId = window.setInterval(() => {
      p += Math.floor(Math.random() * 10) + 5;
      if (p >= 100) {
        p = 100;
        clearInterval(intervalId);
        intervalsRef.current.delete(intervalId);

        setFiles((prev) => {
          const copy = [...prev];
          if (fileIndex < copy.length) {
            copy[fileIndex] = {
              ...copy[fileIndex],
              progress: 100,
              uploaded: true,
              isComplete: true,
            };
          }
          return copy;
        });

        setTimeout(() => {
          const f = files[fileIndex]?.file;
          if (!f) return;
          const dataFile: DataFile = {
            fileName: f.name,
            fileSize: f.size,
            fileType: f.type,
            fileUrl: URL.createObjectURL(f),
          };
          if (onFileUploaded) onFileUploaded(dataFile.fileUrl, dataFile);
          if (addAttachment) addAttachment(dataFile);
          if (onChange) onChange(files.map((x) => x.file));
        }, 0);
      } else {
        setFiles((prev) => {
          const copy = [...prev];
          if (fileIndex < copy.length)
            copy[fileIndex] = {
              ...copy[fileIndex],
              progress: p,
            } as FileItemType;
          return copy;
        });
      }
    }, simulateIntervalMs);
    intervalsRef.current.add(intervalId);
  };

  const handleRemoveFile = (index: number) => {
    const fileToRemove = files[index];
    if (!fileToRemove) return;
    if (onFileRemoved && fileToRemove.file)
      onFileRemoved(fileToRemove.file.name);
    if (removeAttachment && fileToRemove.file)
      removeAttachment(fileToRemove.file.name);

    const updated = files.filter((_, i) => i !== index);
    setFiles(updated);
    if (onChange) onChange(updated.map((f) => f.file));
  };

  const handleDownload = (url: string, filename?: string) => {
    const a = document.createElement("a");
    a.href = url;
    a.download = filename || "download";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  const clearSimulations = () => {
    intervalsRef.current.forEach((id) => clearInterval(id));
    intervalsRef.current.clear();
  };

  const handleFileChange = async (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const file = e.target.files[0];
      if (validateFile && !validateFile(file)) return;

      try {
        if (useRealUpload && initialize) {
          await initialize(file);
        } else {
          const newFile: FileItemType = {
            file,
            progress: 0,
            uploaded: false,
            isChunked: false,
            isComplete: false,
          };
          const updated = [...files, newFile];
          setFiles(updated);
          const fileIndex = updated.length - 1;
          simulateUpload(fileIndex);
          if (onChange) onChange(updated.map((f) => f.file));
        }
        if (setError) setError(null);
      } catch (err) {
        if (setError)
          setError(
            err instanceof Error ? err.message : "An unknown error occurred",
          );
      }

      if (fileInputRef && fileInputRef.current) fileInputRef.current.value = "";
    }
  };

  return {
    simulateUpload,
    handleRemoveFile,
    handleDownload,
    clearSimulations,
    handleFileChange,
  } as const;
}
