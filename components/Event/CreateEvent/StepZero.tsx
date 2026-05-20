"use client";
import RTLTipTapEditor from "@/components/Course/RTLTipTapEditor";
import { useFormSteps } from "@/components/hooks/useFormSteps";
import { useToast } from "@/components/hooks/useToast";
import InfoEventIcon from "@/components/icons/InfoEventIcon";
import ButtonForm from "@/components/reusableComponents/Button";
import Cover from "@/components/reusableComponents/Cover";
import { FormInput } from "@/components/reusableComponents/Input";
import SelectForm from "@/components/reusableComponents/Select";
import SingleSearchSelect from "@/components/reusableComponents/SingleSearchSelect";
import TextareaForm from "@/components/reusableComponents/Textarea";
import ApiClient from "@/service/ApiService";
import { Category, GetCategories } from "@/types/Categories";
import { CitiesT } from "@/types/Cities";
import {
  CreateEventData,
  CreateEventStepZero,
  Data,
  Event,
} from "@/types/CreateEvent";
import { Province, ProvincesT } from "@/types/Provinces";
import { Tag, Tags } from "@/types/Tags";
import { DataFile } from "@/types/UploadFiles";
import { City } from "@/types/User";
import { AxiosError } from "axios";
import { useSearchParams } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import dynamic from "next/dynamic";
import TimeInput from "@/components/reusableComponents/TimeInput";
import ButtonStepper from "./ButtonStepper";
import DateObject from "react-date-object";
import persian from "react-date-object/calendars/persian";
import { useDispatch } from "react-redux";
import { setStep0Data } from "@/store/createEventSlice";
import { LatLngTuple } from "@/types/geo";

const SelectableMap = dynamic(
  () => import("@/components/Event/CreateEvent/SelectableMap"),
  { ssr: false },
);

const DatePicker = dynamic(
  () => import("@/components/reusableComponents/DateInput"),
  { ssr: false },
);

const apiClient = new ApiClient();

const platformOptions = [
  { label: "اسکای‌روم", value: "skyroom" },
  { label: "قرار", value: "gharar" },
  { label: "گوگل‌میت", value: "googlemeet" },
  { label: "آپارات", value: "aparat" },
  { label: "هانیل", value: "هانیل" },
  { label: "سایر پلتفرم ها", value: "other" },
];

interface Props {
  status: {
    isEdit: boolean;
    event?: Event;
  };
}

const StepZero = ({ status }: Props) => {
  const { control, watch, setValue, getValues } = useForm();
  const { goTo, next, prev, step, mode, id, setQueryParams } = useFormSteps({
    totalSteps: 5,
  });
  const { isEdit, event } = status;
  const queryParams = useSearchParams();
  const [mainCategory, setMainCategory] = useState<string>();
  const [selectTags, setSelectTags] = useState<string[]>([]);
  const [coverImage, setCoverImage] = useState<DataFile>();
  const [categories, setCategories] = useState<Category[]>();
  const [description, setDescription] = useState<string>();
  const [isLoading, setIsLoading] = useState(false);
  const [loadingVideo, setLoadingVideo] = useState<boolean>(false);
  const [videoFile, setVideoFile] = useState<DataFile>();
  const [platform, setPlatform] = useState<string>();
  const [tags, setTags] = useState<Tag[]>();
  const [provinces, setProvinces] = useState<Province[]>();
  const [cities, setCities] = useState<City[]>();
  const [province, setProvince] = useState<string>();
  const [city, setCity] = useState<string>();
  const [location, setLocation] = useState<LatLngTuple | null>(null);

  const dispatch = useDispatch();

  const titleEventWatched = watch("titleEvent");
  const titleTrimmed = String(titleEventWatched ?? "").trim();
  const showTitleMinLengthHint =
    titleTrimmed.length > 0 && titleTrimmed.length <= 3;

  const { error: errorToast } = useToast();

  useEffect(() => {
    const fetchStaticData = async () => {
      try {
        const [categoriesRes, tagsRes, provincesRes, citiesRes] =
          await Promise.all([
            apiClient.get<GetCategories>("categories", {}, {}, false),
            apiClient.get<Tags>("tags?type=event", {}, {}, false),
            apiClient.get<ProvincesT>("provinces", {}, {}, false),
            apiClient.get<CitiesT>("cities", {}, {}, false),
          ]);

        setCategories(categoriesRes?.data?.data?.categories);
        setProvinces(provincesRes?.data?.data?.provinces);
        setCities(citiesRes?.data?.data?.cities);

        const allTags = tagsRes?.data?.data?.tags || [];
        const eventTags = allTags.filter((tag: Tag) => tag.type === "event");

        setTags(eventTags);
      } catch (err) {
        errorToast("خطا در بارگیری اطلاعات پایه");
        console.error("Error fetching static data:", err);
      }
    };

    fetchStaticData();
  }, []);

  useEffect(() => {
    const fetchCityData = async () => {
      try {
        const citiesRes = await apiClient.get<CitiesT>(
          `cities${province ? `?provinceID=${provinces?.filter((p) => p._id === province)[0]._id}` : ""}`,
          {},
          {},
          false,
        );
        setCities(citiesRes?.data?.data?.cities);
      } catch (err) {
        errorToast("خطا در بارگیری اطلاعات پایه");
        console.error("Error fetching static data:", err);
      }
    };

    fetchCityData();
  }, [province]);

  const handleCreateEvent = async () => {
    try {
      const startDateValue = watch("startDate");
      const startTimeValue = watch("startTime");
      const finishDateValue = watch("finishDate");
      const finishTimeValue = watch("finishTime");

      // Combine date and time into Unix timestamp for startTime
      let startTimeUnix = 0;
      if (startDateValue && startTimeValue) {
        const dateMs =
          Number(startDateValue).toString().length > 10
            ? Number(startDateValue)
            : Number(startDateValue) * 1000;
        const dateObj = new Date(dateMs);
        if (startTimeValue.format) {
          const timeStr = startTimeValue.format("HH:mm");
          const [hours, minutes] = timeStr.split(":").map(Number);
          dateObj.setHours(hours || 0, minutes || 0, 0, 0);
        }
        startTimeUnix = Math.floor(dateObj.getTime() / 1000);
      }

      // Combine date and time into Unix timestamp for finishTime
      let finishTimeUnix = 0;
      if (finishDateValue && finishTimeValue) {
        const dateMs =
          Number(finishDateValue).toString().length > 10
            ? Number(finishDateValue)
            : Number(finishDateValue) * 1000;
        const dateObj = new Date(dateMs);
        if (finishTimeValue.format) {
          const timeStr = finishTimeValue.format("HH:mm");
          const [hours, minutes] = timeStr.split(":").map(Number);
          dateObj.setHours(hours || 0, minutes || 0, 0, 0);
        }
        finishTimeUnix = Math.floor(dateObj.getTime() / 1000);
      }

      const data: CreateEventStepZero = {
        title: watch("titleEvent"),
        categoryID: mainCategory || "",
        tagIDs: selectTags,
        imageURL: coverImage?.fileUrl || "",
        video: videoFile?.fileUrl || "",
        holdingType: mode,
        startTime: startTimeUnix,
        finishTime: finishTimeUnix,
        ...((mode === "inPerson" || mode === "combined") && {
          address: [
            {
              province:
                provinces?.find((p) => p._id === province)?.nameFa || "",
              city: city || "",
              locationTitle: watch("locationTitle"),
              detail: watch("locationDetails"),
              lat: Array.isArray(location)
                ? location[0]
                : ((location as any)?.lat ?? 0),
              long: Array.isArray(location)
                ? location[1]
                : ((location as any)?.lng ?? 0),
            },
          ],
        }),
        ...((mode === "online" || mode === "combined") && {
          hostingPlatform: platform || "",
        }),
        step: step,
        description: description,
      };
      dispatch(setStep0Data(data));
      const result = await apiClient.post<Data, any>(`events`, data, {}, false);
      const params = new URLSearchParams();
      params.set("step", String(step + 1));
      if (mode) params.set("mode", mode);
      params.set("id", result?.data?.event?._id || "");
      setQueryParams(params);
      // next();
    } catch (err) {
      errorToast((err as AxiosError)?.message || "خطا در ذخیره اطلاعات رویداد");
    }
  };

  const handleEditEvent = async () => {
    try {
      const startDateValue = watch("startDate");
      const startTimeValue = watch("startTime");
      const finishDateValue = watch("finishDate");
      const finishTimeValue = watch("finishTime");

      // Combine date and time into Unix timestamp for startTime
      let startTimeUnix = event?.startTime || 0;
      if (startDateValue && startTimeValue) {
        const dateMs =
          Number(startDateValue).toString().length > 10
            ? Number(startDateValue)
            : Number(startDateValue) * 1000;
        const dateObj = new Date(dateMs);
        if (startTimeValue.format) {
          const timeStr = startTimeValue.format("HH:mm");
          const [hours, minutes] = timeStr.split(":").map(Number);
          dateObj.setHours(hours || 0, minutes || 0, 0, 0);
        } else if (typeof startTimeValue === "string") {
          const [hours, minutes] = startTimeValue.split(":").map(Number);
          dateObj.setHours(hours || 0, minutes || 0, 0, 0);
        }
        startTimeUnix = Math.floor(dateObj.getTime() / 1000);
      }

      // Combine date and time into Unix timestamp for finishTime
      let finishTimeUnix = event?.finishTime || 0;
      if (finishDateValue && finishTimeValue) {
        const dateMs =
          Number(finishDateValue).toString().length > 10
            ? Number(finishDateValue)
            : Number(finishDateValue) * 1000;
        const dateObj = new Date(dateMs);
        if (finishTimeValue.format) {
          const timeStr = finishTimeValue.format("HH:mm");
          const [hours, minutes] = timeStr.split(":").map(Number);
          dateObj.setHours(hours || 0, minutes || 0, 0, 0);
        } else if (typeof finishTimeValue === "string") {
          const [hours, minutes] = finishTimeValue.split(":").map(Number);
          dateObj.setHours(hours || 0, minutes || 0, 0, 0);
        }
        finishTimeUnix = Math.floor(dateObj.getTime() / 1000);
      }

      const data: CreateEventStepZero = {
        title: watch("titleEvent"),
        categoryID: mainCategory || "",
        tagIDs: selectTags,
        imageURL: coverImage?.fileUrl || "",
        video: videoFile?.fileUrl || "",
        holdingType: mode,
        startTime: startTimeUnix,
        finishTime: finishTimeUnix,
        ...((mode === "inPerson" || mode === "combined") && {
          address: [
            {
              province:
                provinces?.find((p) => p._id === province)?.nameFa || "",
              city: city || "",
              locationTitle: watch("locationTitle"),
              detail: watch("locationDetails"),
              lat: Array.isArray(location)
                ? location[0]
                : ((location as any)?.lat ?? 0),
              long: Array.isArray(location)
                ? location[1]
                : ((location as any)?.lng ?? 0),
            },
          ],
        }),
        ...((mode === "online" || mode === "combined") && {
          hostingPlatform: platform || "",
        }),
        step: step,
        description: description,
      };
      dispatch(setStep0Data(data));
      const result = await apiClient.patch<CreateEventData, any>(
        `events/${id}`,
        data,
        {},
        false,
      );
      const params = new URLSearchParams();
      params.set("step", String(step + 1));
      if (mode) params.set("mode", mode);
      params.set("id", result?.data?.data?.event?._id || "");
      setQueryParams(params);
      // next();
    } catch (err) {
      errorToast((err as AxiosError)?.message || "خطا در ذخیره اطلاعات رویداد");
    }
  };

  const validate = useCallback(() => {
    const {
      titleEvent,
      startDate,
      finishDate,
      startTime,
      finishTime,
      locationTitle,
      locationDetails,
    } = watch();

    const titleStr = String(titleEvent ?? "").trim();
    const baseValidations = {
      title: !titleStr
        ? "عنوان رویداد الزامی است"
        : titleStr.length <= 3
          ? "عنوان رویداد باید بیشتر از ۳ حرف باشد"
          : null,
      category: !mainCategory ? "انتخاب دسته‌بندی الزامی است" : null,
      tags: selectTags.length < 1 ? "حداقل یک برچسب انتخاب کنید" : null,
      image: !coverImage?.fileUrl ? "بارگذاری تصویر کاور الزامی است" : null,
      startDate: !startDate ? "انتخاب تاریخ شروع الزامی است" : null,
      finishDate: !finishDate ? "انتخاب تاریخ پایان الزامی است" : null,
      startTime: !startTime ? "انتخاب زمان شروع الزامی است" : null,
      finishTime: !finishTime ? "انتخاب زمان پایان الزامی است" : null,
    };
    // Mode-specific rules
    const inPersonRequired =
      mode === "inPerson" &&
      (!province || !city || !locationTitle || !locationDetails || !location);

    const onlineRequired = mode === "online" && !platform;

    const combineRequired =
      mode === "combined" &&
      (!province ||
        !city ||
        !locationTitle ||
        !locationDetails ||
        !location ||
        !platform);

    const modeErrors = {
      location:
        inPersonRequired || combineRequired
          ? "اطلاعات مکان باید تکمیل شود"
          : null,
      platform:
        onlineRequired || combineRequired ? "انتخاب پلتفرم الزامی است" : null,
    };

    const errors = { ...baseValidations, ...modeErrors };

    // Check if any error exists
    const isValid = Object.values(errors).every((err) => !err);

    return { isValid, errors };
  }, [
    watch,
    mainCategory,
    selectTags,
    coverImage,
    platform,
    mode,
    city,
    location,
    province,
  ]);
  useEffect(() => {
    if (isEdit && event) {
      setValue("titleEvent", event?.title);
      setSelectTags(event?.tagIDs?.map((tag) => tag._id.toString()) || []);

      // Extract date and time from Unix timestamp for startTime
      if (event?.startTime) {
        const startTimestampMs =
          event.startTime.toString().length > 10
            ? event.startTime
            : event.startTime * 1000;
        const startDate = new Date(startTimestampMs);
        const startDateObj = new DateObject({
          date: startDate,
          calendar: persian,
        });
        setValue("startDate", startDateObj);

        const hours = startDate.getHours().toString().padStart(2, "0");
        const minutes = startDate.getMinutes().toString().padStart(2, "0");
        const timeDate = new Date();
        timeDate.setHours(startDate.getHours(), startDate.getMinutes(), 0);
        setValue("startTime", new DateObject({ date: timeDate }));
      }

      // Extract date and time from Unix timestamp for finishTime
      if (event?.finishTime) {
        const finishTimestampMs =
          event.finishTime.toString().length > 10
            ? event.finishTime
            : event.finishTime * 1000;
        const finishDate = new Date(finishTimestampMs);
        const finishDateObj = new DateObject({
          date: finishDate,
          calendar: persian,
        });
        setValue("finishDate", finishDateObj);

        const timeDate = new Date();
        timeDate.setHours(finishDate.getHours(), finishDate.getMinutes(), 0);
        setValue("finishTime", new DateObject({ date: timeDate }));
      }

      setPlatform(event?.hostingPlatform || "");
      setMainCategory(event?.categoryID?._id || "");
      setCoverImage((prev) => ({ ...prev, fileUrl: event?.imageURL }));
      setVideoFile((prev) => ({ ...prev, fileUrl: event?.video }));
      setDescription(event?.description || "");
      setValue(
        "locationTitle",
        event?.address.find((item) => item?.mainAddress === true)
          ?.locationTitle || "",
      );
      setValue(
        "locationDetails",
        event?.address.find((item) => item?.mainAddress === true)?.detail || "",
      );
      // setCity(
      //   event?.address.find((item) => item?.mainAddress === true)?.city || ""
      // );
      // setProvince(
      //   provinces?.find(
      //     (p) =>
      //       p.nameFa ===
      //       event?.address.find((item) => item?.mainAddress === true)?.province
      //   )?._id || ""
      // );
      if (isEdit && event && provinces?.length) {
        const provinceId =
          provinces.find(
            (p) =>
              p.nameFa === event?.address.find((i) => i?.mainAddress)?.province,
          )?._id || "";

        setProvince(provinceId);
      }
      setLocation(
        event?.address?.[0]?.lat != null && event?.address?.[0]?.long != null
          ? [event.address[0].lat, event.address[0].long]
          : null,
      );
      setLocation(
        event?.address.find((item) => item?.mainAddress === true)?.lat !=
          null &&
          event?.address.find((item) => item?.mainAddress === true)?.long !=
            null
          ? [
              event.address.find((item) => item?.mainAddress === true)?.lat ||
                0,
              event.address.find((item) => item?.mainAddress === true)?.long ||
                0,
            ]
          : null,
      );
    }
  }, [isEdit, event, setValue, provinces]);

  useEffect(() => {
    if (province && isEdit && event) {
      const city = event?.address.find((i) => i?.mainAddress)?.city || "";

      setCity(city);
    }
  }, [province, isEdit, event]);

  return (
    <div className="mt-10 mx-8">
      <div>
        <FormInput
          label="عنوان رویداد"
          maxLength={60}
          isLength={true}
          placeholder="عنوان رویداد"
          inputProps={{
            control: control,
            name: "titleEvent",
            defaultValue: isEdit ? event?.title : "",
            rules: {
              required: "عنوان رویداد الزامی است",
            },
          }}
        />
        {showTitleMinLengthHint && (
          <p className="text-xs text-red-400 mt-1.5" role="alert">
            عنوان رویداد باید بیشتر از ۳ حرف باشد
          </p>
        )}
      </div>
      <div className="grid gap-y-6 gap-x-[26px] lg:grid-cols-2 my-6">
        <div>
          <SelectForm
            setValue={setMainCategory}
            placeholder="انتخاب کنید"
            value={mainCategory || event?.categoryID?._id || ""}
            items={
              categories?.map((category) => ({
                label: category?.title,
                value: category?._id,
              })) || []
            }
            title="دسته بندی اصلی"
            isIcon={true}
          />
        </div>
        <div>
          <SelectForm
            setValue={setSelectTags}
            placeholder="انتخاب کنید (حداکثر 5 برچسب)"
            isMulti={true}
            value={
              selectTags?.map((tag) => tag.toString()) ||
              event?.tagIDs?.map((tag) => tag.title.toString()) ||
              []
            }
            items={
              tags?.map((tag) => ({
                label: tag?.title,
                value: tag?._id.toString(),
              })) || []
            }
            title="برچسب‌ها"
            maxSelections={5}
          />
        </div>
      </div>
      <div>
        <Cover
          title="کاور رویداد"
          titleDescription="برای بارگذاری تصویر رویداد اینجا کلیک کنید."
          description={
            <div className="flex flex-col gap-3">
              <p>حجم فایل کاور باید کمتر از 500 کیلوبایت باشد.</p>
              <p>عکس انتخابی باید دارای نسبت عرض به ارتفاع ۱۶:۹ باشد.</p>
              <p>(فرمت‌های مجاز: JPG , JPEG , PNG , WEBP)</p>
            </div>
          }
          onImageChange={(fileUrl, file) => {
            setCoverImage(file);
          }}
          maxSizeKB={500}
          allowedFormats={["jpeg", "png", "jpg", "webp"]}
          url={event?.imageURL}
          type="image"
          setIsLoading={setIsLoading}
        />
      </div>
      <div className="max-w-[344px] ml-auto flex flex-col gap-6 mt-6">
        <div className="flex gap-4">
          <DatePicker
            placeholder="تاریخ شروع"
            inputProps={{
              control,
              name: "startDate",
            }}
            label="تاریخ شروع"
          />
          <TimeInput
            inputProps={{
              control,
              name: "startTime",
            }}
            label="ساعت شروع"
            className="flex-2"
          />
        </div>
        <div className="flex gap-4">
          <DatePicker
            placeholder="تاریخ پایان"
            inputProps={{
              control,
              name: "finishDate",
            }}
            label="تاریخ پایان"
          />
          <TimeInput
            inputProps={{
              control,
              name: "finishTime",
            }}
            label="ساعت پایان"
            className="flex-2"
          />
        </div>
        {(mode === "online" || mode === "combined") && (
          <SelectForm
            setValue={setPlatform}
            placeholder="انتخاب کنید"
            value={platform || event?.holdingType || ""}
            items={platformOptions || []}
            title="پلتفرم برگزاری"
            isIcon={true}
          />
        )}
        {(mode === "inPerson" || mode === "combined") && (
          <>
            <SingleSearchSelect
              setValue={setProvince}
              placeholder="استان مورد نظر خود را انتخاب کنید"
              value={province || ""}
              items={
                provinces?.map((province) => ({
                  label: province?.nameFa,
                  value: province?._id,
                })) || []
              }
              title="استان"
              isIcon={true}
            />
            <SingleSearchSelect
              setValue={setCity}
              placeholder="شهر مورد نظر خود را انتخاب کنید"
              value={city || ""}
              items={
                cities?.map((city) => ({
                  label: city?.nameFa,
                  value: city?.nameFa,
                })) || []
              }
              title="شهر"
              isIcon={true}
            />
            <TextareaForm
              className="min-h-[100px] w-full border border-border-Primary rounded-lg p-2"
              label="آدرس"
              placeholder="آدرس خود را اینجا بنویسید...."
              inputProps={{
                control: control,
                name: "locationDetails",
                defaultValue:
                  event?.address.find((item) => item?.mainAddress === true)
                    ?.detail || "",
                rules: {
                  required: "آدرس الزامی است",
                },
              }}
            />
            <FormInput
              label="عنوان محل برگزاری"
              isLength={false}
              placeholder="مثل: برج میلاد"
              inputProps={{
                control: control,
                name: "locationTitle",
                defaultValue:
                  event?.address.find((item) => item?.mainAddress === true)
                    ?.locationTitle || "",
                rules: {
                  required: "عنوان محل برگزاری الزامی است",
                },
              }}
            />
          </>
        )}
      </div>
      {(mode === "inPerson" || mode === "combined") && (
        <div className="mt-6">
          <SelectableMap
            initialPosition={location}
            onSelect={(pos) => setLocation(pos)}
            zoom={12}
            label={"موقعیت جغرافیایی"}
            className="h-[303px]"
          />
        </div>
      )}

      <div className="mt-6">
        <Cover
          title="ویدئو معرفی رویداد (اختیاری)"
          titleDescription="برای بارگذاری ویدئو معرفی اینجا کلیک کنید."
          description={
            <div className="flex flex-col gap-3">
              <p>حجم فایل ویدئو باید کمتر از 200 مگابایت باشد.</p>
              <p>(فرمت‌های مجاز: MKV ، MP4 و Webm)</p>
            </div>
          }
          onImageChange={(fileUrl, file) => {
            setVideoFile(file);
          }}
          setIsLoading={setLoadingVideo}
          maxSizeKB={200000}
          allowedFormats={["mkv", "mp4", "webm"]}
          url={event?.video}
          type="video"
        />
      </div>
      <div className="mt-6 flex flex-col">
        <span className="mb-2 text-Generic-Black text-[16px] font-medium leading-[110%]">
          توضیحات
          <span className="text-[12px] font-normal mr-1">(اختیاری)</span>
        </span>
        <RTLTipTapEditor
          content={description || event?.description || ""}
          onChange={setDescription}
          placeholder="توضیحات بیشتر درباره رویداد را اینجا بنوسید...."
        />
      </div>
      {step === 0 && (
        <div className="mt-6 flex gap-2 bg-surface-AccentLight p-3 rounded-lg">
          <InfoEventIcon />
          <p className="text-[16px] text-surface-Accent">
            اطلاعات و جزییات بیشتر رویداد از جمله توضیحات رویداد بعد از ذخیره
            پیش نویس قابل ثبت می‌باشند.
          </p>
        </div>
      )}
      <div className=" flex lg:justify-end gap-4 mt-12 pb-8">
        <ButtonForm type="border" text="انصراف" className="w-1/3 md:w-auto" />
        <ButtonForm
          type="primary"
          className="w-2/3 md:w-auto"
          disabled={
            loadingVideo ||
            isLoading ||
            ((step === 0 || step === 1) && !validate().isValid)
          }
          text="ذخیره پیش‌نویس رویداد"
          onClick={isEdit ? handleEditEvent : handleCreateEvent}
        />
      </div>
    </div>
  );
};

export default StepZero;
