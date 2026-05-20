import React from "react";
import DocumentUploder from "../icons/DocumentUploder";

type Props = {
  description: string;
  maxSizeMB: number;
  allowedFormats: string[];
  fileInputRef: React.RefObject<HTMLInputElement | null>;
  onClick: () => void;
  onFileChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
};

export const UploadArea: React.FC<Props> = ({
  description,
  maxSizeMB,
  allowedFormats,
  fileInputRef,
  onClick,
  onFileChange,
}) => {
  return (
    <>
      <div
        className="border-2 border-dashed border-Primary-6 [background:rgba(204,221,227,0.24)] rounded-lg p-6 text-center cursor-pointer bg-blue-50"
        onClick={onClick}
      >
        <div className="flex flex-col items-center justify-center gap-2">
          <p className="text-Primary-6 flex gap-1 items-center">
            <DocumentUploder />
            {description}
          </p>
          <p className="text-sm text-gray-500">
            حجم فایل باید کمتر از {maxSizeMB} مگابایت باشد.
          </p>
          <p className="text-sm text-gray-500">
            فرمت‌های مجاز: {allowedFormats.join(", ")}
          </p>
        </div>
      </div>

      <input
        type="file"
        ref={fileInputRef}
        onChange={onFileChange}
        accept={allowedFormats.map((format) => `.${format}`).join(",")}
        className="hidden"
      />
    </>
  );
};
