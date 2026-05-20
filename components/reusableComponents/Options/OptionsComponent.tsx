import React from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import Close from "@/components/icons/Close";
import DashboardLeftChevron from "@/components/icons/DashboardLeftChevron";
import { VisuallyHidden } from "@/components/ui/visually-hidden";

interface Option {
  id: string;
  label: string;
  onClick: (courseId: string) => void;
  icon?: React.ReactNode;
}

interface OptionsComponentProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  options: Option[];
  courseId: string;
}

const OptionsComponent: React.FC<OptionsComponentProps> = ({
  isOpen,
  onClose,
  title,
  options,
  courseId,
}) => {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="fixed left-1/2 -translate-x-1/2 bottom-0 top-auto max-w-none translate-y-0 w-full rounded-t-3xl rounded-b-none px-0 py-6 border-t max-h-[80vh] overflow-y-auto sm:max-w-none">
        {title ? (
          <DialogHeader className="flex flex-row items-center justify-between">
            <DialogTitle className="text-lg font-medium">{title}</DialogTitle>
            <VisuallyHidden>
              <DialogDescription>
                انتخاب گزینه مورد نظر از لیست زیر
              </DialogDescription>
            </VisuallyHidden>
            <Button variant="ghost" size="icon" onClick={onClose}>
              <Close />
            </Button>
          </DialogHeader>
        ) : (
          <VisuallyHidden>
            <DialogHeader className="flex flex-row items-center justify-between">
              <DialogTitle className="text-lg font-medium">
                گزینه‌های دوره
              </DialogTitle>
              <DialogDescription>
                انتخاب گزینه مورد نظر از لیست زیر
              </DialogDescription>
              <Button variant="ghost" size="icon" onClick={onClose}>
                <Close />
              </Button>
            </DialogHeader>
          </VisuallyHidden>
        )}
        <div className="space-y-4">
          {options.map((option) => (
            <Button
              key={option.id}
              variant="ghost"
              className="w-full justify-start hover:bg-gray-50 rounded px-4 [&:has(>svg)]:!px-4 cursor-pointer"
              onClick={() => {
                option.onClick(courseId);
                onClose();
              }}
            >
              <div className="flex items-center justify-between w-full">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 scale-125 flex items-center justify-center text-Generic-Black [&>svg]:text-Generic-Black">
                    {option.icon}
                  </div>
                  {option.label}
                </div>
                <DashboardLeftChevron />
              </div>
            </Button>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default OptionsComponent;
