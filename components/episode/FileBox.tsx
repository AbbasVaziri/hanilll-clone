"use client";
import ImportIcon from "../icons/ImportIcon";
import Document from "../icons/Document";
import Link from "next/link";
import { FileItem } from "@/types/Episode";

interface FilesBoxProps {
  episodeFiles: FileItem[];
  courseFiles: FileItem[];
}

const formatFileSize = (size: number | string): string => {
  const sizeInBytes = typeof size === "string" ? parseInt(size, 10) : size;
  if (isNaN(sizeInBytes)) return "";

  const format = (value: number): string => {
    const rounded = parseFloat(value.toFixed(1));
    return rounded % 1 === 0 ? rounded.toFixed(0) : rounded.toFixed(1);
  };

  if (sizeInBytes >= 1024 * 1024) {
    const sizeInMB = sizeInBytes / (1024 * 1024);
    return `${format(sizeInMB)} MB`;
  } else {
    const sizeInKB = sizeInBytes / 1024;
    return `${format(sizeInKB)} KB`;
  }
};

const FilesBox = ({ episodeFiles, courseFiles }: FilesBoxProps) => {
  return (
    <div className="flex flex-col gap-6 w-full p-4">
      {/* فایل این قسمت */}
      <div className="flex flex-col gap-2">
        <div className="bg-Primary-7 text-white text-center rounded-full py-2 text-sm font-medium">
          این قسمت
        </div>
        {episodeFiles.length === 0 ? (
          <div className="text-Neutral-6 text-center text-sm">
            فایلی برای این قسمت وجود ندارد
          </div>
        ) : (
          episodeFiles.map((file, idx) => (
            <div
              key={idx}
              className="bg-Primary-1 flex items-center justify-between rounded-lg px-4 py-3"
            >
              <div className="flex gap-3">
                <Document />
                <div className="flex flex-col">
                  <span className="text-xs font-medium">{file.fileName}</span>
                  {file.fileSize && (
                    <span className="text-xs text-Neutral-8">
                      {formatFileSize(file.fileSize)}
                    </span>
                  )}
                </div>
              </div>
              <Link
                href={file.fileUrl}
                download
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 underline flex items-center gap-1 cursor-pointer"
              >
                <ImportIcon />
              </Link>
            </div>
          ))
        )}
      </div>

      {/* فایل کل دوره */}
      <div className="flex flex-col gap-2">
        <div className="bg-Primary-7 text-white text-center rounded-full py-2 text-sm font-medium">
          کل دوره
        </div>
        {courseFiles.length === 0 ? (
          <div className="text-Neutral-6 text-center text-sm">
            فایلی برای دوره وجود ندارد
          </div>
        ) : (
          courseFiles.map((file, idx) => (
            <div
              key={idx}
              className="bg-Primary-1 flex items-center justify-between rounded-lg px-4 py-3"
            >
              <div className="flex gap-3">
                <Document />
                <div className="flex flex-col">
                  <span className="text-xs font-medium">{file.fileName}</span>
                  {file.fileSize && (
                    <span className="text-xs text-Neutral-8">
                      {formatFileSize(file.fileSize)}
                    </span>
                  )}
                </div>
              </div>
              <Link
                href={file.fileUrl}
                download
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 underline flex items-center gap-1 cursor-pointer"
              >
                <ImportIcon />
              </Link>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default FilesBox;
