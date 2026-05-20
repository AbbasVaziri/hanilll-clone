import InfoIcon from "@/components/icons/Events/InfoIcon";
import UpChevronIcon from "@/components/icons/Events/UpChevronIcon";
import DateInput from "@/components/reusableComponents/DateInput";
import { FormInput } from "@/components/reusableComponents/Input";
import Modal from "@/components/reusableComponents/Modal";
import SearchSelect from "@/components/reusableComponents/SearchSelect";
import TextareaForm from "@/components/reusableComponents/Textarea";
import TimeInput from "@/components/reusableComponents/TimeInput";
import { Accordion } from "@/components/ui/accordion";
import { Switch } from "@/components/ui/switch";
import ApiClient from "@/service/ApiService";
import { Course, Data } from "@/types/course";
import { EventTicket } from "@/types/event";
import {
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@radix-ui/react-accordion";
import { useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";
import { DateObject } from "react-multi-date-picker";
import persian from "react-date-object/calendars/persian";
import { cn } from "@/lib/utils";
import { useIsDesktop } from "@/components/hooks/useIsDesktop";
import { RootState } from "@/store/store";
import { useSelector } from "react-redux";

const inputStyle = "h-10 border-border-Third";
const freePriceInfo = "برای تعریف بلیت رایگان، مبلغ 0 را وارد کنید";

const apiClient = new ApiClient();

interface PropTypes {
  eventId: string | undefined;
  modalIsOpen: boolean;
  toggleModal: () => void;
  editingTicket?: EventTicket | null;
  onTicketCreated?: () => void;
}

export default function CreateTicketModal({
  eventId,
  modalIsOpen,
  toggleModal,
  editingTicket,
  onTicketCreated,
}: PropTypes) {
  const { control, handleSubmit, getValues, reset, setValue } = useForm();
  const [courses, setCourses] = useState<Course[]>();
  const [selectedCourses, setSelectedCourses] = useState<Course[]>([]);

  const user: any = useSelector((state: RootState) => state.auth?.user);
  const { startTime } = useSelector((state: any) => state.createEvent);

  const isDesktop = useIsDesktop();

  useEffect(() => {
    if (modalIsOpen && editingTicket) {
      // Fill the form with data when editing
      setValue("title", editingTicket.title || "");
      setValue("count", editingTicket.count?.toString() || "");
      setValue("price", editingTicket.price?.toString() || "");
      setValue(
        "discountedPrice",
        editingTicket.discountedPrice?.toString() || "",
      );
      setValue("description", editingTicket.description || "");
      setValue("showCapacity", editingTicket.showCapacity ?? true);

      // Match EventCourse[] to Course[] by finding full Course objects from courses list
      if (editingTicket.giftCourses && courses) {
        const matchedCourses = editingTicket.giftCourses
          .map((eventCourse) =>
            courses.find((course) => course._id === eventCourse._id),
          )
          .filter((course): course is Course => course !== undefined);

        setSelectedCourses(matchedCourses);
      } else {
        setSelectedCourses([]);
      }

      // Extract date and time from Unix timestamp for startTime
      if (editingTicket.startTime) {
        const timestampMs =
          editingTicket.startTime.toString().length > 10
            ? editingTicket.startTime
            : editingTicket.startTime * 1000;
        const date = new Date(timestampMs);
        setValue("startDate", new DateObject({ date, calendar: persian }));

        // Create a DateObject directly from the date to preserve hours and minutes
        const timeObject = new DateObject(date);
        setValue("startTime", timeObject);
      }

      // Extract date and time from Unix timestamp for finishTime
      if (editingTicket.finishTime) {
        const timestampMs =
          editingTicket.finishTime.toString().length > 10
            ? editingTicket.finishTime
            : editingTicket.finishTime * 1000;
        const date = new Date(timestampMs);
        setValue("finishDate", new DateObject({ date, calendar: persian }));

        // Create a DateObject directly from the date to preserve hours and minutes
        const timeObject = new DateObject(date);
        setValue("finishTime", timeObject);
      }
    } else if (modalIsOpen && !editingTicket) {
      reset({
        showCapacity: true,
        price: "",
        discountedPrice: "",
      });
      setSelectedCourses([]);
    }
  }, [editingTicket, modalIsOpen, setValue, reset, courses]);

  const toUnixFromDateAndTime = (dateValue: any, timeValue: any) => {
    if (!dateValue || !timeValue) return 0;

    const dateObj =
      dateValue instanceof DateObject ? dateValue : new DateObject(dateValue);

    // Always derive hour & minute from a "HH:mm" string to avoid relying on internal props
    let timeString: string | null = null;

    if (typeof timeValue === "string") {
      timeString = timeValue;
    } else if (timeValue && typeof (timeValue as any).toString === "function") {
      timeString = (timeValue as any).toString();
    }

    if (!timeString) return 0;

    const [rawHour, rawMinute] = timeString.split(":");
    const hour = Number(rawHour) || 0;
    const minute = Number(rawMinute) || 0;

    const withTime = dateObj.set({
      hour,
      minute,
      second: 0,
    });

    return withTime.unix;
  };

  const submit = (data: any) => {
    const startDateValue = getValues("startDate");
    const startTimeValue = getValues("startTime");
    const finishDateValue = getValues("finishDate");
    const finishTimeValue = getValues("finishTime");

    const startTimeUnix = toUnixFromDateAndTime(startDateValue, startTimeValue);
    const finishTimeUnix = toUnixFromDateAndTime(
      finishDateValue,
      finishTimeValue,
    );

    // Validate price - cannot be empty (but can be 0)
    const priceValue =
      data.price !== "" && data.price !== undefined && data.price !== null
        ? Number(String(data.price).replace(/,/g, ""))
        : null;
    if (priceValue === null || priceValue === undefined) {
      toast.error("قیمت الزامی است");
      return;
    }

    // Validate discountedPrice if provided - must be smaller than price
    const discountedPriceValue =
      data.discountedPrice && data.discountedPrice !== ""
        ? Number(String(data.discountedPrice).replace(/,/g, ""))
        : null;

    if (discountedPriceValue !== null && discountedPriceValue >= priceValue) {
      toast.error("قیمت تخفیف خورده باید کمتر از قیمت اصلی باشد");
      return;
    }

    const completeData = {
      ...data,
      giftCourses: selectedCourses,
      startTime: startTimeUnix,
      finishTime: finishTimeUnix,
      eventID: eventId,
      price: priceValue,
      discountedPrice: discountedPriceValue,
    };

    // Don't remove discountedPrice - send it as null explicitly
    // This way the backend receives null instead of defaulting to 0

    (async () => {
      try {
        let response;
        if (editingTicket) {
          response = await apiClient.patch(
            `tickets/${editingTicket._id}`,
            completeData,
            {},
            false,
          );
          if (
            response &&
            (response.status === 200 || response.status === 201)
          ) {
            toggleModal();
            toast.success("بلیت با موفقیت به‌روزرسانی شد");
            reset({
              showCapacity: true,
              price: "",
              discountedPrice: "",
            });
            setSelectedCourses([]);
            if (onTicketCreated) {
              onTicketCreated();
            }
          } else {
            throw new Error("خطا در به‌روزرسانی بلیت");
          }
        } else {
          response = await apiClient.post("tickets", completeData);
          if (response?.status === 201) {
            toggleModal();
            toast.success("بلیت با موفقیت ساخته شد");
            reset({
              showCapacity: true,
              price: "",
              discountedPrice: "",
            });
            setSelectedCourses([]);
            if (onTicketCreated) {
              onTicketCreated();
            }
          } else {
            throw new Error("خطا در ثبت بلیت");
          }
        }
      } catch (error: any) {
        toast.error(
          error?.message ||
            (editingTicket
              ? "خطا در به‌روزرسانی بلیت. لطفا دوباره تلاش کنید."
              : "خطا در ثبت بلیت. لطفا دوباره تلاش کنید."),
        );
      }
    })();
  };

  useEffect(() => {
    const userId = user?.instructorID._id;

    (async () => {
      const response = await apiClient.fetch<Data>(
        `courses?instructorID=${userId}`,
      );
      const courseData = response?.data?.courses;

      setCourses(courseData);
    })();
  }, [user]);

  return (
    <div onSubmit={handleSubmit(submit)}>
      <Modal
        open={modalIsOpen}
        onOpenChange={toggleModal}
        onClick={handleSubmit(submit)}
        title={editingTicket ? "ویرایش بلیت" : "ایجاد بلیت"}
        mode="createEvent"
        width={cn(isDesktop && "2xl", !isDesktop && "full") as "2xl" | "full"}
        height={cn(!isDesktop && "full") as "full"}
        closeOnInteractOutside={!isDesktop}
        className="z-1000"
      >
        <div className="flex flex-col gap-6">
          <div>
            <FormInput
              isLength
              label="عنوان بلیت"
              maxLength={60}
              inputProps={{
                control,
                name: "title",
                rules: {
                  required: "عنوان بلیت الزامی است",
                },
              }}
              className={inputStyle}
              placeholder="عنوان بلیت"
            />
          </div>
          <div className="flex lg:flex-row flex-col gap-6">
            <div className="flex-1">
              <FormInput
                label="تعداد"
                isLength
                isLengthShow={false}
                maxLength={8}
                inputProps={{
                  control,
                  name: "count",
                  rules: {
                    required: "تعداد الزامی است",
                    pattern: {
                      value: /^(0|[1-9]\d*)(\.\d+)?$/,
                      message: "لطفاً فقط عدد وارد کنید",
                    },
                  },
                }}
                placeholder="تعداد"
                className={inputStyle}
                inputMode="decimal"
              />
            </div>
            <div className="flex-2 relative">
              <FormInput
                label="مبلغ"
                type="price"
                isLength
                isLengthShow={false}
                maxLength={15}
                inputProps={{
                  control,
                  name: "price",
                }}
                placeholder="مبلغ اصلی"
                className={inputStyle}
              />
              {/* <p className="absolute left-3.5 top-10 text-xs">تومان</p> */}
              <p className="flex gap-1 items-center mt-1">
                <InfoIcon />
                <span className="text-[10px] text-Primary-8">
                  {freePriceInfo}
                </span>
              </p>
            </div>
            <div className="flex-2 relative">
              <FormInput
                label="مبلغ"
                type="price"
                isLength
                isLengthShow={false}
                maxLength={15}
                inputProps={{
                  control,
                  name: "discountedPrice",
                }}
                placeholder="مبلغ تخفیف خورده"
                className={inputStyle}
              />
              {/* <p className="absolute left-3.5 top-10 text-xs">تومان</p> */}
              {/* the fake price doesnt need a info for free price because the free fake price is empty logicaly but that isnt the case in the figma design so i added the part but commented it just in case */}
              {/* <p className="flex gap-1 items-center mt-1">
                <InfoIcon />{" "}
                <span className="text-[10px] text-Primary-8">
                  {freePriceInfo}
                </span>
              </p>*/}
            </div>
          </div>
          <div className="flex lg:flex-row flex-col gap-4 w-full">
            <div className="flex gap-4">
              <DateInput
                placeholder="تاریخ شروع فروش"
                label="تاریخ شروع فروش"
                className="flex-3"
                maxDate={startTime * 1000}
                inputProps={{
                  control,
                  name: "startDate",
                  rules: {
                    required: "تاریخ شروع فروش الزامی است",
                  },
                }}
              />
              <TimeInput
                label="ساعت شروع"
                className="flex-2"
                inputProps={{
                  control,
                  name: "startTime",
                  rules: {
                    required: "ساعت شروع فروش الزامی است",
                  },
                }}
              />
            </div>
            <div className="flex gap-4">
              <DateInput
                placeholder="تاریخ پایان فروش"
                maxDate={startTime * 1000}
                inputProps={{
                  control,
                  name: "finishDate",
                  rules: {
                    required: "تاریخ پایان فروش الزامی است",
                  },
                }}
                label="تاریخ پایان فروش"
                className="flex-3"
              />
              <TimeInput
                inputProps={{
                  control,
                  name: "finishTime",
                  rules: {
                    required: "ساعت پایان فروش الزامی است",
                  },
                }}
                label="ساعت پایان"
                className="flex-2"
              />
            </div>
          </div>
          <div>
            <SearchSelect
              values={selectedCourses}
              setValues={setSelectedCourses}
              items={courses}
              placeholder="دوره موردنظر خود را انتخاب کنید"
              label="دوره‌های همراه"
              closeOnSelect
            />
          </div>
          <div>
            <Accordion type="single" collapsible>
              <AccordionItem value="item-1">
                <AccordionTrigger className="flex gap-1 [&[data-state=open]>div]:rotate-0  text-Primary-6 text-xs items-center">
                  <p>تنظیمات بیشتر </p>
                  <div className="rotate-180">
                    <UpChevronIcon w={16} h={16} />
                  </div>
                </AccordionTrigger>
                <AccordionContent className="flex flex-col gap-6">
                  <Controller
                    control={control}
                    name="showCapacity"
                    defaultValue={true}
                    render={({ field }) => (
                      <div className="flex gap-1 items-center mt-6 text-sm font-normal">
                        <Switch
                          checked={field.value}
                          onCheckedChange={field.onChange}
                        />
                        <p>نمایش موجودی بلیت به ثبت‌نام کنندگان</p>
                      </div>
                    )}
                  />

                  <div>
                    <label>توضیحات بلیت</label>
                    <TextareaForm
                      maxLength={500}
                      isLength
                      className="h-[100px] border border-border-Primary rounded-lg p-4"
                      inputProps={{ control, name: "description" }}
                    />
                  </div>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </div>
      </Modal>
    </div>
  );
}
