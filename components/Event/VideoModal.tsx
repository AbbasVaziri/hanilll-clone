"use client";
import React, { useRef, useEffect } from "react";
import Modal from "@/components/reusableComponents/Modal";
import { Event } from "@/types/event";

interface VideoModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  event: Event;
}

const VideoModal: React.FC<VideoModalProps> = ({
  open,
  onOpenChange,
  event,
}) => {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (!open && videoRef.current) {
      videoRef.current.pause();
    }
  }, [open]);

  return (
    <Modal
      open={open}
      onOpenChange={onOpenChange}
      width="xl"
      className="rounded-2xl"
      hasCloseIcon={true}
      closeIconClass="!left-4 !top-4 !right-auto !bottom-auto"
    >
      <div className="space-y-4">
        <div className="text-center">
          <h2 className="text-base lg:text-xl font-medium  text-right">
            {event.title}
          </h2>
        </div>

        {event?.introductionVideo || event?.video ? (
          <div className="relative w-full aspect-video bg-black rounded-lg overflow-hidden">
            <video
              ref={videoRef}
              controls
              className="w-full h-full"
              poster={event.imageURL}
            >
              <source
                src={event.introductionVideo || event.video}
                type="video/mp4"
              />
              مرورگر شما از پخش ویدیو پشتیبانی نمی‌کند.
            </video>
          </div>
        ) : (
          <div className="relative w-full aspect-video bg-gray-200 rounded-lg overflow-hidden flex items-center justify-center">
            <div className="text-center text-gray-600">
              <p className="text-lg mb-2">ویدئو معرفی در دسترس نیست</p>
              <p className="text-sm">لطفاً بعداً تلاش کنید</p>
            </div>
          </div>
        )}
      </div>
    </Modal>
  );
};

export default VideoModal;
