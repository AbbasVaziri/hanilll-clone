import React from "react";
import { Dialog, DialogContent } from "@/components/ui/dialog";

interface ModalProps {
  children: React.ReactNode;
  hasCloseIcon?: boolean;
  width?: "sm" | "md" | "lg" | "xl" | "full";
  height?: "sm" | "md" | "lg" | "xl" | "full";
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}

const LogInModal: React.FC<ModalProps> = ({
  children,
  width = "lg",
  height,
  open = false,
  onOpenChange,
}) => {
  const getWidthClass = () => {
    switch (width) {
      case "sm":
        return "sm:max-w-sm";
      case "md":
        return "sm:max-w-md";
      case "lg":
        return "sm:max-w-[456px] !max-w-[456px]";
      case "xl":
        return "sm:max-w-xl";
      case "full":
        return "sm:max-w-full";
      default:
        return "sm:max-w-[456px] !max-w-[456px]";
    }
  };

  const getHeightClass = () => {
    if (!height) return "";
    switch (height) {
      case "sm":
        return "max-h-32";
      case "md":
        return "max-h-64";
      case "lg":
        return "max-h-96";
      case "xl":
        return "max-h-[500px]";
      case "full":
        return "max-h-full";
      default:
        return "";
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        className={`${getWidthClass()} ${getHeightClass()} p-4 rounded-2xl`}
      >
        <div
          className={`${height ? "overflow-y-auto" : ""}`}
          onClick={(e) => e.stopPropagation()}
        >
          {children}
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default LogInModal;
