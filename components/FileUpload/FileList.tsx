import React from "react";
import { FileListItem } from "./FileListItem";
import { FileItem as FileItemType } from "@/types/UploadFiles";

type Props = {
  files: FileItemType[];
  onRemove: (index: number) => void;
  onDownload: (url: string, filename: string) => void;
};

export const FileList: React.FC<Props> = ({ files, onRemove, onDownload }) => {
  return (
    <div className="space-y-3">
      {files.map((f, idx) => (
        <FileListItem
          key={idx}
          index={idx}
          fileItem={f}
          onRemove={onRemove}
          onDownload={onDownload}
        />
      ))}
    </div>
  );
};
