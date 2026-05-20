import React, { useState, useEffect } from "react";
import { X } from "lucide-react";
import { Label } from "@radix-ui/react-label";
import { Input } from "@/components/ui/input";
import Cover from "@/components/reusableComponents/Cover";
import Modal from "@/components/reusableComponents/Modal";
import UploadIconLogo from "@/components/icons/UploadIconLogo";
import { DataFile } from "@/types/UploadFiles";
import { Companion } from "@/types/event";
import ButtonForm from "@/components/reusableComponents/Button";

interface ResponsiveCompanionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: {
    name: string;
    link?: string;
    logo?: string;
  }) => Promise<void>;
  editingCompanion?: Companion | null;
  loading?: boolean;
}

interface FormContentProps {
  isMobile: boolean;
  name: string;
  setName: (value: string) => void;
  link: string;
  setLink: (value: string) => void;
  logo: string | undefined;
  handleLogoUpload: (file: File | null, data?: DataFile) => void;
  loading?: boolean;
  formError: string | null;
}

const FormContent: React.FC<FormContentProps> = ({
  isMobile,
  name,
  setName,
  link,
  setLink,
  logo,
  handleLogoUpload,
  loading,
  formError,
}) => (
  <div className={isMobile ? "space-y-4" : "p-2 flex flex-col gap-2"}>
    <div>
      <Label htmlFor="companion-name">نام</Label>
      <Input
        id="companion-name"
        placeholder="نام"
        value={name}
        onChange={(e) => setName(e.target.value)}
        disabled={loading}
        className={isMobile ? "mt-1" : ""}
      />
    </div>

    <div>
      <Label htmlFor="companion-link">لینک (اختیاری)</Label>
      <Input
        id="companion-link"
        placeholder="لینک"
        value={link}
        onChange={(e) => setLink(e.target.value)}
        disabled={loading}
        className={isMobile ? "mt-1" : ""}
      />
    </div>

    <div>
      <Cover
        type="image"
        title="لوگو"
        maxSizeKB={500}
        IconLogoUploade={<UploadIconLogo />}
        description="حجم فایل باید کمتر از 500 کیلوبایت باشد."
        titleDescription="برای بارگذاری لوگو اینجا کلیک کنید"
        onImageChange={handleLogoUpload}
        url={logo}
      />
    </div>

    {formError && <p className="text-sm text-red-500 mt-2">{formError}</p>}
  </div>
);

const ResponsiveCompanionModal: React.FC<ResponsiveCompanionModalProps> = ({
  isOpen,
  onClose,
  onSubmit,
  editingCompanion,
  loading,
}) => {
  const [name, setName] = useState("");
  const [link, setLink] = useState("");
  const [logo, setLogo] = useState<string | undefined>(undefined);
  const [formError, setFormError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  const isFormValid = name.trim().length > 0;
  const title = editingCompanion ? "ویرایش همراه" : "ایجاد همراه";

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1024);
    };

    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  useEffect(() => {
    if (editingCompanion) {
      setName(editingCompanion.name || "");
      setLink(editingCompanion.link || "");
      setLogo(editingCompanion.logo);
    } else {
      setName("");
      setLink("");
      setLogo(undefined);
    }
    setFormError(null);
    setIsSubmitting(false);
  }, [editingCompanion, isOpen]);

  const handleLogoUpload = (file: File | null, data?: DataFile) => {
    const url = data?.fileUrl;
    setLogo(url || undefined);
  };

  const handleClose = () => {
    if (!loading && !isSubmitting) {
      onClose();
    }
  };

  const handleSubmit = async () => {
    if (!name.trim()) {
      setFormError("نام همراه الزامی است");
      return;
    }

    try {
      setFormError(null);
      setIsSubmitting(true);
      await onSubmit({ name, link: link || undefined, logo });
      // handleClose();
    } catch (err) {
      setFormError("خطا در ثبت اطلاعات همراه");
    } finally {
      setIsSubmitting(false);
    }
  };

  useEffect(() => {
    if (isOpen && isMobile) {
      document.body.style.overflow = "hidden";
    } else if (isMobile) {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen, isMobile]);

  if (!isOpen) return null;

  // Mobile Drawer View
  if (isMobile) {
    return (
      <div className="fixed inset-0 z-50 flex flex-col">
        {/* Backdrop */}
        <div
          className="absolute inset-0 bg-black/50"
          onClick={loading ? undefined : handleClose}
        />

        {/* Drawer Panel */}
        <div className="relative flex flex-col bg-white rounded-t-3xl mt-auto max-h-[90vh] animate-in slide-in-from-bottom">
          {/* Handle Bar */}
          <div className="flex justify-center pt-3 pb-2"></div>

          {/* Header */}
          <div className="flex items-center justify-between px-6 pb-4 border-b">
            <h2 className="text-lg font-medium">{title}</h2>
            <button
              onClick={handleClose}
              disabled={loading}
              className="p-1 rounded-full hover:bg-gray-100 transition-colors disabled:opacity-50"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Scrollable Content */}
          <div className="flex-1 overflow-y-auto px-6 py-4">
            <FormContent
              isMobile={isMobile}
              name={name}
              setName={setName}
              link={link}
              setLink={setLink}
              logo={logo}
              handleLogoUpload={handleLogoUpload}
              loading={loading}
              formError={formError}
            />
          </div>

          {/* Footer Buttons */}
          <div className="flex gap-3 p-4 pt-4 z-50 bg-[#DAF2F1]">
            <ButtonForm
              onClick={handleClose}
              disabled={loading}
              type="border"
              className="flex-1 py-2 border border-[#0d8a9a]  rounded-xl text-gray-700 font-medium transition-colors hover:bg-gray-50 disabled:opacity-50"
            >
              انصراف
            </ButtonForm>
            <ButtonForm
              onClick={handleSubmit}
              disabled={loading || !isFormValid || isSubmitting}
              className="flex-1 py-2 bg-[#0FA3B3]  text-white rounded-xl font-medium transition-colors hover:bg-[#0d8a9a] disabled:opacity-50"
            >
              {isSubmitting ? (
                <span className="flex items-center justify-center gap-2">
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  در حال ارسال...
                </span>
              ) : editingCompanion ? (
                "به‌روزرسانی"
              ) : (
                "ذخیره"
              )}
            </ButtonForm>
          </div>
        </div>
      </div>
    );
  }

  // Desktop Modal View
  return (
    <Modal
      title={title}
      hasCloseIcon={true}
      height="xs"
      width="md"
      mode="createEvent"
      open={isOpen}
      onOpenChange={handleClose}
      onClick={handleSubmit}
      closeOnInteractOutside={false}
      isSubmitting={isSubmitting || !isFormValid}
    >
      <FormContent
        isMobile={isMobile}
        name={name}
        setName={setName}
        link={link}
        setLink={setLink}
        logo={logo}
        handleLogoUpload={handleLogoUpload}
        loading={loading}
        formError={formError}
      />
    </Modal>
  );
};

export default ResponsiveCompanionModal;
