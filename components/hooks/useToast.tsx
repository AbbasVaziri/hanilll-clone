// hooks/use-toast.ts
"use client";

import { toast } from "sonner";
import type { ToastT } from "sonner";
import SuccessToastIcon from "../icons/SuccessToastIcon";
import ErrorToastIcon from "../icons/ErrorToastIcon";
import InfoToastIcon from "../icons/InfoToastIcon";
import WarningToastIcon from "../icons/WarningToastIcon";

export type ToastOptions = {
  type?: "success" | "error" | "warning" | "info" | "default";
  duration?: number;
  position?: ToastT["position"];
  description?: string;
  action?: {
    label: string;
    onClick: () => void;
  };
  dismissible?: boolean;
  icon?: React.ReactNode;
};

export function useToast() {
  const getDefaultIcon = (type: ToastOptions["type"]) => {
    switch (type) {
      case "success":
        return <SuccessToastIcon />;
      case "error":
        return <ErrorToastIcon />;
      case "warning":
        return <WarningToastIcon />;
      case "info":
        return <InfoToastIcon />;
      default:
        return null;
    }
  };

  const showToast = (message: string, options?: ToastOptions) => {
    const {
      type = "default",
      duration = 5000,
      position = "top-center",
      description,
      action,
      dismissible = false,
      icon,
    } = options || {};
    const toastOptions = {
      duration,
      position,
      description,
      action,
      dismissible,
      icon: icon || getDefaultIcon(type),
    };

    switch (type) {
      case "success":
        return toast.success(message, toastOptions);
      case "error":
        return toast.error(message, toastOptions);
      case "warning":
        return toast.warning(message, toastOptions);
      case "info":
        return toast.info(message, toastOptions);
      default:
        return toast(message, toastOptions);
    }
  };

  return {
    toast: showToast,
    success: (message: string, options?: Omit<ToastOptions, "type">) =>
      showToast(message, { ...options, type: "success" }),
    error: (message: string, options?: Omit<ToastOptions, "type">) =>
      showToast(message, { ...options, type: "error" }),
    warning: (message: string, options?: Omit<ToastOptions, "type">) =>
      showToast(message, { ...options, type: "warning" }),
    info: (message: string, options?: Omit<ToastOptions, "type">) =>
      showToast(message, { ...options, type: "info" }),
    dismiss: toast.dismiss,
  };
}
