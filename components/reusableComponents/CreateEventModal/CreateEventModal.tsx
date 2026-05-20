"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Modal from "@/components/reusableComponents/Modal";
import ButtonForm from "@/components/reusableComponents/Button";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
} from "@/components/ui/drawer";
import Close from "@/components/icons/Close";
import OnlineEventIcon from "@/components/icons/onlineEventIcon";
import InPersonEventIcon from "@/components/icons/InPersonEventIcon";
import { useIsDesktop } from "@/components/hooks/useIsDesktop";
import { cn } from "@/lib/utils";
import { Mode } from "@/types/CreateEvent";

interface SelectEventType {
  title: string;
  icon: React.FC;
  mode: Mode;
}

const selectEventType: SelectEventType[] = [
  {
    title: "رویداد آنلاین",
    icon: OnlineEventIcon,
    mode: "online",
  },
  {
    title: "رویداد حضوری",
    icon: InPersonEventIcon,
    mode: "inPerson",
  },
  {
    title: "رویداد آنلاین و حضوری",
    icon: InPersonEventIcon,
    mode: "combined",
  },
];

interface CreateEventModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function CreateEventModal({
  isOpen,
  onClose,
}: CreateEventModalProps) {
  const [selectModeEvent, setSelectModeEvent] = useState("");
  const isDesktop = useIsDesktop();
  const router = useRouter();

  const handleCreate = () => {
    router.push(`/events/createevent?step=1&mode=${selectModeEvent}`);
    onClose();
  };

  if (isDesktop) {
    return (
      <Modal
        mode="createEvent"
        titleSubmitButton="ایجاد"
        title="انتخاب نوع رویداد"
        open={isOpen}
        width="2xl"
        onClick={handleCreate}
        onOpenChange={onClose}
      >
        <div className="flex gap-4 mb-10 mt-6">
          {selectEventType.map((item, index) => (
            <div
              onClick={() => setSelectModeEvent(item.mode)}
              key={index}
              className={`flex w-1/3 justify-center gap-x-2 items-center cursor-pointer hover:bg-surface-AccentLight text-sm rounded-2xl border border-surface-Accent py-6 group ${selectModeEvent === item.mode ? "bg-surface-AccentLight text-Primary-8" : ""}`}
            >
              <item.icon />
              <div className="group-hover:text-Primary-8">{item.title}</div>
            </div>
          ))}
        </div>
      </Modal>
    );
  }

  return (
    <Drawer open={isOpen} onOpenChange={onClose}>
      <DrawerContent>
        <DrawerHeader className="flex flex-row justify-between">
          <DrawerTitle className="text-start">انتخاب نوع رویداد</DrawerTitle>
          <DrawerClose>
            <Close />
          </DrawerClose>
        </DrawerHeader>
        <hr />
        <div className="grid grid-cols-2 gap-4 p-4 ">
          {selectEventType.map((item, index) => {
            return (
              <button
                className={cn(
                  "border rounded-2xl flex flex-col justify-center items-center min-h-[137px] last:col-span-2",
                  selectModeEvent === item.mode &&
                    "border-surface-Accent bg-surface-AccentLight",
                )}
                key={index}
                onClick={() => setSelectModeEvent(item.mode)}
              >
                <item.icon />
                {item.title}
              </button>
            );
          })}
        </div>
        <DrawerFooter className="p-0">
          <div className="flex w-full h-full gap-4 bg-Primary-1 p-4">
            <ButtonForm
              type="border"
              text="انصراف"
              onClick={onClose}
              className="flex-1"
            />

            <ButtonForm
              type="primary"
              text="ایجاد"
              onClick={handleCreate}
              className="flex-1"
            />
          </div>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
}
