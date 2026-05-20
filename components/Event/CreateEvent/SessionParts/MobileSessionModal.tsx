"use client";

import React, { useEffect } from "react";

import ButtonForm from "@/components/reusableComponents/Button";
import Close from "@/components/icons/Close";

interface MobileSessionModalProps {
  open: boolean;
  title: string;
  onClose: () => void;
  sessionTypeSelector: React.ReactNode;
  children: React.ReactNode;
  formId: string;
  isSubmitting: boolean;
  onSubmit: () => void;
}

function MobileSessionModal({
  open,
  title,
  onClose,
  sessionTypeSelector,
  children,
  formId,
  isSubmitting,
  onSubmit,
}: MobileSessionModalProps) {
  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
      document.body.style.position = "fixed";
      document.body.style.width = "100%";
    } else {
      document.body.style.overflow = "";
      document.body.style.position = "";
      document.body.style.width = "";
    }

    return () => {
      document.body.style.overflow = "";
      document.body.style.position = "";
      document.body.style.width = "";
    };
  }, [open]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-white z-[70] flex flex-col">
      {/* Header - Fixed */}
      <div className="flex-shrink-0 border-b border-border-Secondary !px-0">
        <div className="flex items-center justify-between px-4 pt-4 pb-4">
          <h2 className="text-right text-base font-medium text-lg text-gray-900">
            {title}
          </h2>
          <button
            onClick={onClose}
            className="flex items-center justify-center w-8 h-8 rounded-full hover:bg-gray-100"
          >
            <Close />
          </button>
        </div>
        {sessionTypeSelector ? <div>{sessionTypeSelector}</div> : null}
      </div>

      {/* Content - Scrollable با padding برای فضای دکمه‌های پایین */}
      <div
        className="flex-1 overflow-y-auto pb-24"
        style={{
          WebkitOverflowScrolling: "touch",
          overscrollBehavior: "contain",
        }}
      >
        {children}
      </div>

      <div className="flex-shrink-0 fixed bottom-0 left-0 right-0 bg-surface-AccentLight border-t border-border-Secondary p-4 flex gap-4">
        <ButtonForm
          type="border"
          text="انصراف"
          buttonType="button"
          onClick={onClose}
          className="flex-1 justify-center"
        />
        <ButtonForm
          type="primary"
          text="ذخیره"
          buttonType="submit"
          form={formId}
          disabled={isSubmitting}
          className="flex-1 justify-center"
          onClick={onSubmit}
        />
      </div>
    </div>
  );
}

export default MobileSessionModal;
