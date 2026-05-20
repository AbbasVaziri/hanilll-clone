import React, { useState } from "react";
import ImportIcon from "../icons/ImportIcon";
import Document from "../icons/Document";
import Vuesax from "../icons/Vuesax";
import Link from "next/link";
import { FileItem } from "@/types/Episode";

interface DesktopFileBoxProps {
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

const DesktopFileBox: React.FC<DesktopFileBoxProps> = ({
  episodeFiles,
  courseFiles,
}) => {
  const [activeTab, setActiveTab] = useState<"course" | "episode">("course");
  const files = activeTab === "course" ? courseFiles : episodeFiles;

  return (
    <div className="bg-white  rounded-2xl px-9 py-10 w-full">
      <div className="flex justify-between items-center mb-7">
        <span className="flex items-center gap-2 text-lg">
          <Vuesax />
          فایل‌ها
        </span>
      </div>
      <div className="flex mb-4 rounded-lg overflow-hidden border border-mint-light ">
        <button
          className={`flex-1 py-2 rounded-lg text-center text-sm transition-colors cursor-pointer ${activeTab === "episode" ? "bg-Primary-7 text-white" : "bg-background text-Neutral-7"}`}
          onClick={() => setActiveTab("episode")}
        >
          این قسمت
        </button>
        <button
          className={`flex-1 h-12 py-2 rounded-lg text-center text-sm transition-colors cursor-pointer ${activeTab === "course" ? "bg-Primary-7  text-white" : "bg-background text-Neutral-7"}`}
          onClick={() => setActiveTab("course")}
        >
          کل دوره
        </button>
      </div>
      <div className="flex flex-col gap-3">
        {files.length === 0 ? (
          <div className="text-gray-400 text-center py-6">فایلی وجود ندارد</div>
        ) : (
          files.map((file, idx) => (
            <div
              key={idx}
              className="flex items-center justify-between bg-Primary-1 rounded-lg px-4 py-3"
            >
              <div className="flex gap-2 items-center">
                <Document />
                <div className="flex flex-col">
                  <span className="text-[15px] font-medium">
                    {file.fileName}
                  </span>
                  {file.fileSize && (
                    <span className="text-[13px] text-Neutral-8">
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

export default DesktopFileBox;
