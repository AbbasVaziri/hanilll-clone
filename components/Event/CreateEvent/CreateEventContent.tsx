import { useEffect, useState } from "react";
import Step from "@/components/Course/Step";
import StepZero from "@/components/Event/CreateEvent/StepZero";
import StepSessions from "@/components/Event/CreateEvent/StepSessions";
import { useFormSteps } from "@/components/hooks/useFormSteps";
import { useToast } from "@/components/hooks/useToast";
import PreviewIcon from "@/components/icons/PreviewIcon";
import BreadcrumbCustom from "@/components/reusableComponents/BreadcrumbCustom";
import ButtonForm from "@/components/reusableComponents/Button";
import ApiClient from "@/service/ApiService";
import { CreateEventData, Event } from "@/types/CreateEvent";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import PublishEvent from "./PublishEvent";
import CreateTicket from "./CreateTicket/CreateTicket";
import AdditionalInformation from "./additionalInformation/AdditionalInformation";

const breadcrumbRoute = [
  {
    title: "پروفایل تدریس",
    link: "/dashboard/instructor",
  },
  {
    title: "رویداد جدید",
    link: "/dashboard/instructor?tab=my-events",
  },
];

const stepTitles = [
  "مشخصات رویداد",
  "جلسه‌ها",
  "بلیت‌ها",
  "اطلاعات تکمیلی",
  "انتشار رویداد",
];

const apiClient = new ApiClient();

const CreateEventContent = () => {
  const { step, mode } = useFormSteps({
    totalSteps: 5,
  });
  const id = useSearchParams().get("id");
  const { error: errorToast } = useToast();
  const [event, setEvent] = useState<Event>();

  const fetchEvent = async () => {
    try {
      const response = await apiClient.get<CreateEventData>(
        `events/${id}?open[tagIDs]`,
        {},
        {},
        false,
      );
      setEvent(response?.data.data.event);
    } catch (err) {
      errorToast("خطا در بارگیری اطلاعات رویداد");
    }
  };

  useEffect(() => {
    if (!!id) {
      fetchEvent();
    }
  }, [mode, step]);

  return (
    <div className="bg-background pb-16 relative">
      <div className="max-w-[950px] mx-auto">
        <section className="mx-6 py-3 text-right">
          <BreadcrumbCustom routes={breadcrumbRoute} />
        </section>
        {step !== 0 && (
          <>
            <div className="rounded-2xl bg-white p-4 m-4 lg:mx-auto">
              <p className=" text-Generic-Black w-full text-base font-medium leading-[160%] flex mb-4">
                {event?.title || "رویداد جدید"}
              </p>
              <div className="flex justify-between items-center">
                <div className="text-Primary-8 bg-Primary-1 text-[10px] font-normal leading-[110%] px-2 py-[10px] rounded-lg">
                  پیش‌نویس
                </div>
                <ButtonForm type="border" disabled={!event}>
                  <Link
                    target="_blank"
                    href={event ? `/events/${event?.slug}?preview=true` : "#"}
                    className="flex items-center gap-1"
                  >
                    <PreviewIcon />
                    <p>پیش نمایش</p>
                  </Link>
                </ButtonForm>
              </div>
            </div>

            <div className="rounded-2xl bg-white p-4 m-4 lg:mx-auto">
              <Step stepNumber={step} titles={stepTitles} isEvent={true} />
            </div>
          </>
        )}

        <div className="rounded-t-2xl lg:rounded-2xl bg-white pt-8">
          <div className="text-Generic-Black text-right text-base font-medium leading-[110%] px-4 lg:px-8">
            {/* {step === 0 && "رویداد جدید"} */}
            {step === 1 && "مشخصات رویداد"}
            {step === 2 && "جلسه‌ها"}
            {step === 3 && "بلیت‌ها"}
            {step === 4 && ""}
            {step === 5 && "انتشار رویداد"}
          </div>
          <div className="space-y-4 mt-6 md:mt-0">
            {step === 1 && <StepZero status={{ isEdit: !!event, event }} />}
            {step === 2 && <StepSessions />}
            {step === 3 && <CreateTicket eventId={event?._id} />}
            {step === 4 && (
              <AdditionalInformation
                eventSupport={event?.support}
                contactInfoToggle={event?.showContactInfo}
              />
            )}
            {step === 5 && <PublishEvent event={event} />}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreateEventContent;
