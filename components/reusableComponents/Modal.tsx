import React from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogClose,
} from "@/components/ui/dialog";
import Close from "../icons/Close";
import ButtonForm from "./Button";
import { cn } from "@/lib/utils";

interface ModalProps {
  title?: string;
  children: React.ReactNode;
  hasCloseIcon?: boolean;
  width?: "xs" | "sm" | "md" | "lg" | "xl" | "2xl" | "3xl" | "full";
  height?: "xs" | "sm" | "md" | "lg" | "xl" | "full";
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  closeIconClass?: string;
  dialogTitleClass?: string;
  dialogHeaderClass?: string;
  className?: string;
  mode?: "normal" | "createEvent";
  onClick?: () => any;
  formId?: string;
  onCancel?: () => void;
  isSubmitting?: boolean;
  titleSubmitButton?: string;
  headerContent?: React.ReactNode;
  dir?: "ltr" | "rtl";
  disableContentGap?: boolean;
  zIndex?: string;
  closeOnInteractOutside?: boolean;
}

const Modal: React.FC<ModalProps> = ({
  title,
  children,
  hasCloseIcon = true,
  width = "lg",
  height,
  open = false,
  onOpenChange,
  closeIconClass,
  dialogTitleClass,
  dialogHeaderClass,
  className,
  mode,
  onClick,
  formId,
  onCancel,
  isSubmitting,
  titleSubmitButton,
  headerContent,
  dir = "rtl",
  disableContentGap = false,
  zIndex,
  closeOnInteractOutside = true,
}) => {
  const baseResponsiveWidth = "w-full max-w-[calc(100vw-2rem)]";

  const getWidthClass = () => {
    switch (width) {
      case "xs":
        return `${baseResponsiveWidth} sm:w-xs sm:max-w-xs`;
      case "sm":
        return `${baseResponsiveWidth} sm:w-sm sm:max-w-sm`;
      case "md":
        return `${baseResponsiveWidth} sm:w-md sm:max-w-md`;
      case "lg":
        return `${baseResponsiveWidth} sm:w-lg sm:max-w-lg`;
      case "xl":
        return `${baseResponsiveWidth} sm:w-xl sm:!max-w-xl`;
      case "2xl":
        return `${baseResponsiveWidth} sm:w-2xl sm:!max-w-2xl`;
      case "3xl":
        return `${baseResponsiveWidth} sm:w-3xl sm:!max-w-3xl`;
      case "full":
        return "w-full !max-w-full";
      default:
        return `${baseResponsiveWidth} sm:w-lg sm:max-w-lg`;
    }
  };

  const getHeightClass = () => {
    if (!height) return "";
    switch (height) {
      case "xs":
        return "h-xs";
      case "sm":
        return "h-32";
      case "md":
        return "h-64";
      case "lg":
        return "h-96";
      case "xl":
        return "h-[600px]";
      case "full":
        return "h-full";
      default:
        return "";
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange} dir={dir}>
      <DialogContent
        disableGap={disableContentGap}
        zIndex={zIndex}
        className={cn(
          `${getWidthClass()} ${getHeightClass()} p-4 ${className}`,
          mode === "createEvent" && "pt-4 pb-0 px-0 ",
        )}
        onPointerDownOutside={(event) => {
          const target = event.target as HTMLElement | null;
          const isPrevented =
            !closeOnInteractOutside ||
            !!target?.closest(".rmdp-container") ||
            !!target?.closest(".rmdp-wrapper") ||
            !!target?.closest(".rmdp-time-picker");
          if (isPrevented) {
            event.preventDefault();
          }
        }}
        onInteractOutside={(event) => {
          const target = event.target as HTMLElement | null;
          const isPrevented =
            !closeOnInteractOutside ||
            !!target?.closest(".rmdp-container") ||
            !!target?.closest(".rmdp-wrapper") ||
            !!target?.closest(".rmdp-time-picker");
          if (isPrevented) {
            event.preventDefault();
          }
        }}
      >
        {(title || headerContent) && (
          <DialogHeader
            className={cn(
              `flex flex-col gap-4 ${dialogHeaderClass}`,
              mode === "createEvent" && "px-6",
            )}
          >
            {title && (
              <DialogTitle className={cn("text-right", dialogTitleClass)}>
                {title}
              </DialogTitle>
            )}
            {headerContent && <div>{headerContent}</div>}
          </DialogHeader>
        )}
        {mode === "createEvent" && (
          <div className="border-t w-full border-border-Primary " />
        )}
        {hasCloseIcon && (
          <DialogClose
            className={`absolute left-4 top-4 rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none disabled:pointer-events-none data-[state=open]:bg-accent data-[state=open]:text-muted-foreground ${closeIconClass}`}
          >
            <Close />
            <span className="sr-only">Close</span>
          </DialogClose>
        )}
        <div
          className={cn(
            height && "overflow-y-auto",
            mode === "createEvent" && "px-6",
          )}
        >
          {children}
        </div>
        {mode === "createEvent" && (
          <div className="bg-Primary-1 w-full p-4 flex gap-4 justify-end rounded-b-lg">
            <ButtonForm
              type="border"
              text="انصراف"
              buttonType="button"
              onClick={
                onCancel ||
                (() => {
                  if (onOpenChange) onOpenChange(false);
                })
              }
            />
            <ButtonForm
              onClick={onClick}
              type="primary"
              text={titleSubmitButton ? titleSubmitButton : "ذخیره"}
              buttonType="submit"
              form={formId}
              disabled={isSubmitting}
            />
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
};

export default Modal;

// import React from "react";
// import {
//   Dialog,
//   DialogContent,
//   DialogHeader,
//   DialogTitle,
//   DialogClose,
// } from "@/components/ui/dialog";
// import Close from "../icons/Close";

// interface ModalProps {
//   title?: string;
//   children: React.ReactNode;
//   hasCloseIcon?: boolean;
//   width?:"xs" | "sm" | "md" | "lg" | "xl" | "full";
//   height?: "xs" | "sm" | "md" | "lg" | "xl" | "full";
//   open?: boolean;
//   onOpenChange?: (open: boolean) => void;
//   closeIconClass: string;
//   dialogTitleClass: string;
//   dialogHeaderClass: string;
// }

// const Modal: React.FC<ModalProps> = ({
//   title,
//   children,
//   hasCloseIcon = true,
//   width = "lg",
//   height,
//   open = false,
//   onOpenChange,
//   closeIconClass,
// }) => {
//   const getWidthClass = () => {
//     switch (width) {
//       case "xs":
//         return "w-xs";
//       case "sm":
//         return "w-sm";
//       case "md":
//         return "w-md";
//       case "lg":
//         return "w-lg";
//       case "xl":
//         return "w-xl";
//       case "full":
//         return "w-full";
//       default:
//         return "w-lg";
//     }
//   };

//   const getHeightClass = () => {
//     if (!height) return "";
//     switch (height) {
//       case "xs":
//         return "h-xs";
//       case "sm":
//         return "h-32";
//       case "md":
//         return "h-64";
//       case "lg":
//         return "h-96";
//       case "xl":
//         return "h-[600px]";
//       case "full":
//         return "h-full";
//       default:
//         return "";
//     }
//   };
//   console.log(getWidthClass());

//   return (
//     <Dialog open={open} onOpenChange={onOpenChange}>
//       <DialogContent className={`${getWidthClass()} ${getHeightClass()} p-4`}>
//         {title && (
//           <DialogHeader className="flex flex-row justify-center">
//             <DialogTitle className="font-normal leading-relaxed">{title}</DialogTitle>
//           </DialogHeader>
//         )}
//         {hasCloseIcon && (
//           <DialogClose className="absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none data-[state=open]:bg-accent data-[state=open]:text-muted-foreground ">
//             <Close />
//             <span className="sr-only">Close</span>
//           </DialogClose>
//         )}
//         <div className={`${height ? "overflow-y-auto" : ""}`}>{children}</div>
//       </DialogContent>
//     </Dialog>
//   );
// };

// export default Modal;
