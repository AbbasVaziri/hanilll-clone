import React, { useState, useEffect, useCallback } from "react";
import { useForm } from "react-hook-form";
import ButtonForm from "@/components/reusableComponents/Button";
import DocumentUploader from "./DocumentUploader";
import RemoveIcon from "../icons/RemoveIcon";
import { FormInput } from "../reusableComponents/Input";
import RTLTipTapEditor from "./RTLTipTapEditor";
import Cover from "../reusableComponents/Cover";
import { Switch } from "../ui/switch";
import { Label } from "../ui/label";
import { episode } from "@/types/course";
import { DataFile } from "@/types/UploadFiles";

interface AddSectionDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (sectionData: episode) => void;
  initialData?: episode;
  isEditing: boolean;
}

const AddSectionDrawer: React.FC<AddSectionDrawerProps> = ({
  isOpen,
  onClose,
  onSave,
  initialData,
  isEditing,
}) => {
  const { control, setValue, watch } = useForm();
  const [videoFile, setVideoFile] = useState<DataFile | null>(null);
  const [descriptionHtml, setDescriptionHtml] = useState("");
  const [attachments, setAttachments] = useState<DataFile[]>([]);
  const [isFree, setIsFree] = useState(false);
  const [loadingVideo, setLoadingVideo] = useState(false);

  useEffect(() => {
    if (!initialData) return;

    setValue("sectionTitle", initialData.title);
    setDescriptionHtml(initialData.description || "");
    setIsFree(initialData.free);
    setAttachments(initialData.attachments || []);
  }, [initialData, setValue]);

  const onSubmit = useCallback(() => {
    const videoUrl = videoFile?.fileUrl ?? initialData?.video ?? "";
    const videoDuration =
      videoFile?.videoduration ?? initialData?.videoDuration ?? 0;

    const sectionData: episode = {
      _id: initialData?._id,
      title: watch("sectionTitle"),
      description: descriptionHtml,
      video: videoUrl,
      videoDuration,
      attachments,
      free: isFree,
      order: initialData?.order ?? 1,
    };

    onSave(sectionData);
    onClose();
  }, [
    videoFile,
    initialData,
    descriptionHtml,
    attachments,
    isFree,
    onSave,
    onClose,
  ]);

  const handleVideoChange = useCallback(
    (file: File | null, fileUrl?: DataFile) => {
      setVideoFile(fileUrl ?? null);
    },
    [],
  );

  const handleFileUploaded = useCallback((_: string, file: DataFile) => {
    setAttachments((prev) => [...prev, file]);
  }, []);

  const handleFileRemoved = useCallback((fileName: string) => {
    setAttachments((prev) => prev.filter((file) => file.fileName !== fileName));
  }, []);

  if (!isOpen) return null;

  const sectionTitle = watch("sectionTitle");

  return (
    <div className="fixed inset-0 z-50 bg-black/60 flex justify-center items-start pb-16 lg:pb-0">
      <div className="bg-white w-full h-full overflow-y-auto lg:absolute max-w-[677px] lg:rounded-2xl lg:my-2">
        <div className="p-4 border-b flex justify-between items-center sticky top-0 bg-white z-10">
          <h2 className="text-lg font-medium">
            {isEditing ? "ویرایش قسمت" : "قسمت جدید"}
          </h2>
          <button onClick={onClose}>
            <RemoveIcon />
          </button>
        </div>

        <div className="p-4 space-y-6">
          <FormInput
            label="عنوان قسمت"
            isRedRequirement
            maxLength={60}
            isLength
            placeholder="عنوان قسمت"
            inputProps={{
              control,
              name: "sectionTitle",
              rules: { required: "عنوان دوره الزامی است" },
            }}
          />

          <div>
            <div className="mb-2 text-sm font-medium">توضیحات متنی قسمت</div>
            <RTLTipTapEditor
              content={descriptionHtml}
              onChange={setDescriptionHtml}
              placeholder="توضیحات دوره را اینجا وارد کنید..."
            />
          </div>

          <Cover
            title="بارگذاری ویدئو"
            titleDescription="برای بارگذاری ویدئو این قسمت اینجا کلیک کنید."
            url={initialData?.video}
            description={
              <div className="flex flex-col gap-2">
                <p>حجم فایل کمتر از ۴۰۰ مگابایت</p>
                <p>فرمت مجاز: mp4</p>
              </div>
            }
            type="video"
            allowedFormats={["mp4"]}
            maxSizeKB={400000}
            onImageChange={handleVideoChange}
            setIsLoading={setLoadingVideo}
          />

          <DocumentUploader
            title="بارگذاری پیوست"
            description="برای بارگذاری پیوست این قسمت اینجا کلیک کنید."
            allowedFormats={["pdf", "doc", "docx"]}
            maxSizeMB={1}
            initialFiles={attachments}
            useRealUpload
            chunkSize={1024}
            chunkThreshold={50}
            onFileUploaded={handleFileUploaded}
            onFileRemoved={handleFileRemoved}
            setIsLoading={setLoadingVideo}
          />

          <div className="rounded-2xl bg-background p-4 space-y-3">
            <div className="flex items-center gap-2">
              <Switch
                checked={isFree}
                onCheckedChange={setIsFree}
                className="checked:!bg-Primary-6"
              />
              <Label className="text-xs">این قسمت رایگان باشد</Label>
            </div>
            <p className="text-xs text-Neutral-8 leading-[160%]">
              با فعال‌سازی این گزینه، این قسمت بصورت رایگان برای همه قابل مشاهده
              است.
            </p>
          </div>
        </div>

        <div className="flex gap-2 p-4 border-t sticky bottom-0 bg-white">
          <ButtonForm
            type="border"
            text="انصراف"
            onClick={onClose}
            className="w-1/2"
          />
          <ButtonForm
            type="primary"
            text="ذخیره"
            onClick={onSubmit}
            className="w-1/2"
            disabled={!sectionTitle || loadingVideo}
          />
        </div>
      </div>
    </div>
  );
};

export default AddSectionDrawer;
