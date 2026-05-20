import React from "react";
import RemoveUploadIcon from "../icons/RemoveUploadIcon";
import { formatFileSize } from "@/lib/fileValidator";
import { getFileIcon } from "@/components/FileUpload/getFileIcon";
import { FileItem as FileItemType } from "@/types/UploadFiles";

type Props = {
  fileItem: FileItemType;
  index: number;
  onRemove: (index: number) => void;
  onDownload: (url: string, filename: string) => void;
};

export const FileListItem: React.FC<Props> = ({
  fileItem,
  index,
  onRemove,
  onDownload,
}) => {
  return (
    <div className="border rounded-lg p-4 flex justify-between items-center cursor-pointer">
      <div
        className="flex items-center gap-3"
        onClick={() =>
          onDownload(
            fileItem?.dataFile?.fileUrl || "",
            fileItem?.dataFile?.fileName || fileItem.file.name,
          )
        }
      >
        <span className="text-2xl">{getFileIcon(fileItem.file.name)}</span>
        <div>
          <p className="font-medium">{fileItem.file.name}</p>
          <p className="text-sm text-gray-500">
            {formatFileSize(
              fileItem.file.size || fileItem.dataFile?.fileSize || 0,
            )}
          </p>
          {fileItem.error && (
            <p className="text-sm text-red-500">{fileItem.error}</p>
          )}
        </div>
      </div>

      {fileItem.uploaded ? (
        <button
          type="button"
          onClick={() => onRemove(index)}
          className="text-red-500 hover:text-red-700"
        >
          <RemoveUploadIcon />
        </button>
      ) : (
        <div className="w-1/3">
          <div className="flex justify-between text-xs mb-1">
            <span>در حال بارگذاری</span>
            <span>{fileItem.progress}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-blue-500 h-2 rounded-full"
              style={{ width: `${fileItem.progress}%` }}
            />
          </div>
        </div>
      )}
    </div>
  );
};
