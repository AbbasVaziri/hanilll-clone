"use client";
import CompleteCourseIcon from "@/components/icons/CompleteCourseIcon";
import EventIcon from "@/components/icons/EventIcon";
import ButtonForm from "@/components/reusableComponents/Button";
import { Switch } from "@/components/ui/switch";
import { Event } from "@/types/CreateEvent";
import { NextPage } from "next";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import ButtonStepper from "./ButtonStepper";
import { useToast } from "@/components/hooks/useToast";
import ApiClient from "@/service/ApiService";
import { useFormSteps } from "@/components/hooks/useFormSteps";

interface PublishEventProps {
  event?: Event;
}

const apiClient = new ApiClient();

const PublishEvent: NextPage<PublishEventProps> = ({ event }) => {
  const [isChecked, setIsChecked] = useState(false);
  const [isPublish, setIsPublish] = useState(false);
  const [completeStep, setCompleteStep] = useState(false);

  const { id } = useFormSteps({
    totalSteps: 5,
  });
  const router = useRouter();

  const { error: errorToast } = useToast();

  const UpdateStatus = async () => {
    try {
      await apiClient.patch<any, any>(`events/${id}`, {
        privateRelease: isPublish,
      });
      setCompleteStep(true);
    } catch (err) {
      errorToast("خطا در بروزرسانی وضعیت رویداد");
    }
  };

  useMemo(() => {
    setIsPublish(event?.privateRelease || false);
  }, [event?.privateRelease]);

  return (
    <div>
      {!completeStep ? (
        <div>
          <div className="rounded-2xl lg:max-w-[607px] lg:my-8 lg:mx-auto bg-content-blueLightest p-4 mx-4 flex flex-col justify-center items-center gap-6 text-Generic-Black text-base font-normal leading-[110%]">
            <p className="flex gap-2 items-center">
              <EventIcon />
              رویداد
            </p>
            <p className="text-Primary-6 text-lg font-medium leading-[160%]">
              {event?.title}
            </p>
            <p>آماده انتشار است.</p>
          </div>
          <div className="text-[12px] flex flex-col gap-4 p-4 bg-surface-Background rounded-2xl mx-4 mt-4 lg:max-w-[607px] lg:mx-auto lg:mb-8">
            <label className="flex gap-2">
              <Switch
                checked={isPublish}
                onClick={() => setIsPublish(!isPublish)}
                className="accent-Primary-6"
              />
              <p>انتشار خصوصی رویداد</p>
            </label>
            <p>
              به‌طور پیش‌فرض، رویداد شما به صورت عمومی ایجاد می‌شود. با
              فعال‌سازی این گزینه، رویداد شما به‌صورت خصوصی ایجاد خواهد شد و
              تنهاکاربرانی قادر به مشاهده و ثبت‌نام در آن خواهند بود که از طریق
              لینک به صفحه رویداد هدایت شوند.
            </p>
          </div>
          <label className=" bg-background lg:max-w-[607px] lg:mx-auto py-4 px-3 flex gap-2 rounded-xl mx-4 my-6">
            <input
              type="checkbox"
              checked={isChecked}
              onChange={() => setIsChecked(!isChecked)}
              className=" accent-Primary-6"
            />
            <span className="text-xs font-medium leading-[110%] flex gap-1">
              من{" "}
              <Link
                href={"https://hanil.life/blog/rules/"}
                className="text-Primary-6"
                target="_blank"
              >
                قوانین هانیل
              </Link>{" "}
              را خوانده ام و با آنها موافقت می کنم.
            </span>
          </label>
          <ButtonStepper
            nextClick={
              !!isPublish
                ? UpdateStatus
                : event?.privateRelease
                  ? UpdateStatus
                  : () => setCompleteStep(true)
            }
            disabledNext={!isChecked}
            titleNext=" انتشار رویداد"
          />
        </div>
      ) : (
        <div className="lg:max-w-[489px] lg:mx-auto text-Primary-7 text-center text-lg font-medium leading-[180%] h-[500px]">
          <div className="mx-auto flex justify-center">
            <CompleteCourseIcon />
          </div>
          <p>تبریک!</p>
          <p>در خواست شما برای انتشار رویداد</p>
          <p className="text-Primary-6">{event?.title}</p>
          <p>با موفقیت ثبت شد و بعد از تاییید محتوای رویداد، منتشر خواهد شد.</p>
          <div className="mt-8 mx-auto">
            <ButtonForm
              type="primary"
              text="بازگشت به پیشخوان"
              onClick={() => router?.push("/dashboard/instructor")}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default PublishEvent;
