import Cover from "@/components/reusableComponents/Cover";

interface VideoUploadSectionProps {
  videoUploadState: string;
  videoUploadResult: { fileUrl: string } | null;
  onVideoChange: (file: File | null, fileData?: { fileUrl: string }) => void;
  setIsLoading: (loading: boolean) => void;
}

export const VideoUploadSection = ({
  videoUploadState,
  videoUploadResult,
  onVideoChange,
  setIsLoading,
}: VideoUploadSectionProps) => {
  return (
    <div className="flex flex-col gap-6">
      <div className="mb-4">
        <h3 className="font-medium text-sm text-gray-700 mb-2">
          فیلم روایت (اختیاری)
        </h3>
        <Cover
          title=""
          titleDescription="برای بارگذاری فیلم روایت اینجا کلیک کنید."
          description={
            <div className="flex flex-col gap-3">
              <p>حجم فایل باید کمتر از 200 مگابایت باشد.</p>
              <p>(فرمت‌های مجاز: MP4، WEBM)</p>

              {videoUploadState === "uploading" && (
                <p className="text-blue-500">در حال آپلود ویدیو...</p>
              )}
              {videoUploadState === "complete" && (
                <p className="text-green-500">
                  آپلود ویدیو با موفقیت انجام شد!
                </p>
              )}
              {videoUploadState === "error" && (
                <p className="text-red-500">
                  خطا در آپلود ویدیو. لطفا دوباره تلاش کنید.
                </p>
              )}
              {videoUploadState === "idle" && (
                <p className="text-gray-500">
                  برای بارگذاری فیلم روایت اینجا کلیک کنید.
                </p>
              )}
            </div>
          }
          onImageChange={onVideoChange}
          maxSizeKB={200000}
          allowedFormats={["mp4", "webm"]}
          type="video"
          url={videoUploadResult?.fileUrl}
          setIsLoading={setIsLoading}
        />
      </div>
    </div>
  );
};
