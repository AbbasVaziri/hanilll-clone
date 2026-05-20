"use client";

import { NextPage } from "next";
import React, { useState, useRef, useEffect } from "react";
import axios from "axios";
import { DataFile, FileItem as FileItemType } from "@/types/UploadFiles";
import { FileValidator } from "@/lib/fileValidator";
import { useDispatch, useSelector } from "react-redux";
import { useChunkedUpload } from "@/components/hooks/useChunkedUpload";
import { setUpdateData } from "@/store/CreateCourse";
import { RootState } from "@/store/store";
import { Attachment } from "@/types/course";
import { useToast } from "../hooks/useToast";
import { UploadProgressCard } from "@/components/FileUpload/UploadProgressCard";
import { UploadArea } from "@/components/FileUpload/UploadArea";
import { FileList } from "@/components/FileUpload/FileList";
import { useDocumentFileHandlers } from "../hooks/useDocumentFileHandlers";

const DEFAULT_CHUNK_SIZE = 0.9 * 1024 * 1024;
const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL ||
  (typeof window !== "undefined" ? window.location.origin : "");
const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: { "Content-Type": "application/json" },
});

interface Props {
  title?: string;
  description?: string;
  maxSizeMB?: number;
  allowedFormats?: string[];
  onChange?: (files: File[]) => void;
  initialFiles?: DataFile[];
  chunkThreshold?: number;
  chunkSize?: number;
  onFileUploaded?: (fileUrl: string, file: DataFile) => void;
  onFileRemoved?: (fileName: string) => void;
  useRealUpload?: boolean;
  setIsLoading?: (loading: boolean) => void;
}

const DocumentUploader: NextPage<Props> = ({
  title = "بارگذاری پیوست (اختیاری)",
  description = "برای بارگذاری پیوست این قسمت اینجا کلیک کنید.",
  maxSizeMB = 1,
  allowedFormats = ["pdf", "doc", "docx"],
  onChange,
  initialFiles = [],
  chunkThreshold = 50,
  chunkSize = DEFAULT_CHUNK_SIZE,
  onFileUploaded,
  onFileRemoved,
  useRealUpload = false,
  setIsLoading,
}) => {
  const { error: errorToast } = useToast();
  const dispatch = useDispatch();
  const courseState = useSelector((s: RootState) => s.createCourse);

  const [files, setFiles] = useState<FileItemType[]>(
    initialFiles.map((f) => ({
      file: new File([new Blob()], f.fileName || "untitled", {
        type: f.fileType,
      }),
      progress: 100,
      uploaded: true,
      isChunked: (f.fileSize ?? 0) > chunkThreshold * 1024 * 1024,
      isComplete: true,
      dataFile: f,
    })),
  );

  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const latestFileUrlRef = useRef<string | null>(null);
  const handledUploadsRef = useRef<Set<string>>(new Set());
  const {
    progress,
    error: hookError,
    initialize,
  } = useChunkedUpload({
    apiClient,
    chunkSize,
    onComplete: (fileUrl: string) => {
      latestFileUrlRef.current = fileUrl;
    },
    setIsLoading,
  });

  useEffect(() => {
    if (hookError) setError(hookError);
  }, [hookError]);

  useEffect(() => {
    if (!progress || !progress.isComplete) return;
    const key =
      progress.uploadId || `${progress.file.name}-${progress.file.size}`;
    if (handledUploadsRef.current.has(key)) return;
    const fileUrl = latestFileUrlRef.current;
    if (!fileUrl) return;
    handledUploadsRef.current.add(key);

    const completedFile = progress.file;
    const newFile = {
      file: completedFile,
      progress: 100,
      uploaded: true,
      isChunked: true,
      isComplete: true,
    };
    setFiles((prev) => [...prev, newFile]);

    const dataFile: DataFile = {
      fileName: completedFile.name,
      fileSize: completedFile.size,
      fileType: completedFile.type || "",
      fileUrl,
    };

    if (onFileUploaded) onFileUploaded(fileUrl, dataFile);

    dispatch(
      setUpdateData({
        ...courseState,
        attachments: courseState.attachments
          ? [...courseState.attachments, dataFile as Attachment]
          : [dataFile as Attachment],
      }),
    );

    if (onChange) onChange([...files.map((f) => f.file), completedFile]);
    if (setIsLoading) setIsLoading(false);
  }, [
    progress,
    courseState,
    dispatch,
    files,
    onChange,
    onFileUploaded,
    setIsLoading,
  ]);

  const validateFile = (file: File): boolean => {
    const err = FileValidator.validate(file, maxSizeMB, allowedFormats || []);
    if (err) {
      setError(err);
      errorToast(err);
      return false;
    }
    return true;
  };

  const hookParams: any = {
    files,
    setFiles,
    onChange,
    onFileUploaded,
    onFileRemoved,
    addAttachment: (df: DataFile) =>
      dispatch(
        setUpdateData({
          ...courseState,
          attachments: courseState.attachments
            ? [...courseState.attachments, df as Attachment]
            : [df as Attachment],
        }),
      ),
    removeAttachment: (fileName: string) =>
      dispatch(
        setUpdateData({
          ...courseState,
          attachments: courseState.attachments?.filter(
            (a) => a.fileName !== fileName,
          ),
        }),
      ),
    validateFile,
    initialize,
    useRealUpload,
    fileInputRef,
    setError,
  };

  const {
    handleRemoveFile,
    handleDownload,
    clearSimulations,
    handleFileChange,
  } = useDocumentFileHandlers(hookParams) as any;

  const handleClick = () => {
    if (progress) {
      if (progress.isComplete) fileInputRef.current?.click();
    } else {
      fileInputRef.current?.click();
    }
  };

  // Clear any running simulated upload intervals when component unmounts
  useEffect(() => {
    return () => {
      clearSimulations();
    };
  }, [clearSimulations]);

  useEffect(() => {
    if (files.length < 1 && initialFiles?.length >= 1) {
      setFiles(
        initialFiles.map((df) => ({
          file: new File([new Blob()], df.fileName || "untitled", {
            type: df.fileType,
          }),
          progress: 100,
          uploaded: true,
          isComplete: true,
          dataFile: df,
        })),
      );
    }
  }, [initialFiles, files.length]);

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2">
        <h3 className="text-sm font-medium">{title}</h3>
        <span className="text-gray-500 text-sm">{/* Icon */}</span>
      </div>

      <UploadArea
        description={description}
        maxSizeMB={maxSizeMB}
        allowedFormats={allowedFormats}
        fileInputRef={fileInputRef}
        onClick={handleClick}
        onFileChange={handleFileChange}
      />

      {progress && !progress.isComplete && (
        <UploadProgressCard
          fileName={progress.file.name}
          fileSize={progress.file.size}
          uploadedChunks={progress.uploadedChunks}
          totalChunks={progress.totalChunks}
          error={error}
          showControls={false}
          isComplete={progress.isComplete}
        />
      )}

      {files.length > 0 && (
        <FileList
          files={files}
          onRemove={handleRemoveFile}
          onDownload={handleDownload}
        />
      )}
    </div>
  );
};

export default DocumentUploader;
