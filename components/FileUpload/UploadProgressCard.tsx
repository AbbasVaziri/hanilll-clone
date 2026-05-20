// components/shared/UploadProgressCard.tsx
import React from "react";
import { formatFileSize } from "../../lib/fileValidator";
import { getFileIcon } from "./getFileIcon";

type Props = {
  fileName: string;
  fileSize: number;
  uploadedChunks: number;
  totalChunks: number;
  error?: string | null;
  onPause?: () => void;
  onResume?: () => void;
  onCancel?: () => void;
  isComplete?: boolean;
  onReset?: () => void;
  showControls?: boolean;
};

export const UploadProgressCard: React.FC<Props> = ({
  fileName,
  fileSize,
  uploadedChunks,
  totalChunks,
  error = null,
  onPause,
  onResume,
  onCancel,
  isComplete = false,
  onReset,
  showControls = false,
}) => {
  const percent =
    totalChunks > 0 ? Math.round((uploadedChunks / totalChunks) * 100) : 0;
  return (
    <div className="border rounded-lg p-4 space-y-3">
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-3">
          <span className="text-2xl">{getFileIcon(fileName)}</span>
          <div>
            <p className="font-medium">{fileName}</p>
            <p className="text-sm text-gray-500">{formatFileSize(fileSize)}</p>
            {error && <p className="text-sm text-red-500">{error}</p>}
          </div>
        </div>

        {showControls && !isComplete && (
          <div className="flex gap-2">
            {onPause && (
              <button
                onClick={onPause}
                className="pause-btn bg-yellow-500 text-white py-1 px-3 rounded text-sm mr-2 cursor-pointer"
              >
                توقف
              </button>
            )}
            {onResume && (
              <button
                onClick={onResume}
                className="resume-btn bg-green-500 text-white py-1 px-3 rounded text-sm mr-2 cursor-pointer"
              >
                ادامه
              </button>
            )}
            {onCancel && (
              <button
                onClick={onCancel}
                className="cancel-btn bg-red-500 text-white py-1 px-3 rounded text-sm cursor-pointer"
              >
                لغو
              </button>
            )}
          </div>
        )}

        {showControls && isComplete && <div />}
      </div>

      {!isComplete ? (
        <div>
          <div className="flex justify-between text-xs mb-1">
            <span>در حال بارگذاری</span>
            <span>{percent}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-blue-500 h-2 rounded-full"
              style={{ width: `${percent}%` }}
            />
          </div>
        </div>
      ) : (
        <div className="upload-complete mt-2">
          <p className="success-message text-green-600 font-bold">
            آپلود با موفقیت انجام شد!
          </p>
          <button
            className="new-upload-btn bg-blue-500 text-white py-1 px-3 rounded mt-2 text-sm cursor-pointer"
            onClick={onReset}
          >
            آپلود فایل دیگر
          </button>
        </div>
      )}
    </div>
  );
};
