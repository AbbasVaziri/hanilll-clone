"use client";
import { NextPage } from "next";
import { useForm } from "react-hook-form";
import { FormInput } from "@/components/reusableComponents/Input";
import SelectForm from "@/components/reusableComponents/Select";
import { useState } from "react";
import Cover from "@/components/reusableComponents/Cover";
import ButtonForm from "@/components/reusableComponents/Button";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/store/store";
import { setCurrentStep, setUpdateData, step1Data } from "@/store/CreateCourse";
import { useRouter } from "next/navigation";
import { Tag, Tags } from "@/types/Tags";
import ApiClient from "@/service/ApiService";
import { useEffect } from "react";
import { Category, GetCategories } from "@/types/Categories";
import { ResponseCreateCourse } from "@/types/course";
import { useToast } from "@/components/hooks/useToast";
import { DataFile } from "@/types/UploadFiles";
import ProtectedRoute from "@/components/Auth/ProtectedRoute";
import BreadcrumbCustom from "../reusableComponents/BreadcrumbCustom";
import { useMetadata } from "@/providers/MetadataProvider";

const apiClient = new ApiClient();

const CreateCoursePage: NextPage = () => {
  const { setMetadata, resetMetadata } = useMetadata();
  const { control, watch } = useForm();
  const { error } = useToast();
  const route = useRouter();

  useEffect(() => {
    setMetadata("ایجاد دوره جدید | هانیل", "");
    return () => {
      resetMetadata();
    };
  }, [setMetadata, resetMetadata]);
  const [mainCategory, setMainCategory] = useState("");
  const [coverImage, setCoverImage] = useState<DataFile>();
  const [coverVideo, setCoverVideo] = useState<DataFile>();
  const [selectTags, setSelectTags] = useState<string[]>([]);
  const [tags, setTags] = useState<Tag[]>();
  const [categories, setCategories] = useState<Category[]>();
  const [loadingVideo, setLoadingVideo] = useState<boolean>(false);
  const course = useSelector((state: RootState) => state.createCourse);
  const courseState = useSelector((state: RootState) => state.createCourse);
  const minLength = 5;
  const [inputTitle, setInputTitle] = useState<boolean>(false);
  const dispatch = useDispatch();
  const handelSaveCourse = async () => {
    const step1Data = {
      title: watch("titleCourse") ?? "",
      categoryID: mainCategory,
      imageUrl: coverImage ? coverImage.fileUrl : "",
      video: coverVideo ? coverVideo.fileUrl : "",
      tagsID: selectTags ? selectTags : [],
      isFree: true,
      step: 1,
    };
    if (watch("titleCourse")?.trim()?.length < minLength) {
      setInputTitle(true);
    } else {
      try {
        const createCourse = await apiClient.post<
          ResponseCreateCourse,
          step1Data
        >("courses", step1Data, {}, false);
        const course = createCourse?.data?.data?.course;
        dispatch(setCurrentStep(2));
        if (course) {
          dispatch(setUpdateData(course));
        }
        route.push(`createcourse/${course?._id}?step=2`);

        return course;
      } catch (err) {
        error(`${err}`);
      }
    }
  };

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await apiClient.get<GetCategories>("categories");
        setCategories(response?.data?.data?.categories || []);
      } catch (err) {
        console.error("Error fetching categories:", err);
      }
    };

    fetchCategories();
  }, []);

  useEffect(() => {
    const fetchTags = async () => {
      try {
        const response = await apiClient.get<Tags>("tags");
        // setTags(response?.data?.data?.tags || []);
        const allTags = response?.data?.data?.tags || [];
        const courseTags = allTags.filter((tag: Tag) => tag.type === "course");

        setTags(courseTags);
      } catch (err) {
        console.error("Error fetching categories:", err);
      }
    };

    fetchTags();
  }, []);
  const BreadcrumbRoute = [
    {
      title: "پروفایل تدریس",
      link: "/dashboard/instructor",
    },
    {
      title: "دوره‌های ایجاد شده",
      link: "/dashboard/instructor?tab=my-courses",
    },
    {
      title: "دوره جدید",
      link: "#",
    },
  ];
  return (
    <ProtectedRoute>
      <div className="bg-background pb-16">
        <div className="max-w-[950px] mx-auto">
          <section className="mx-6 py-3 text-right">
            <BreadcrumbCustom routes={BreadcrumbRoute} />
          </section>
          <div className="rounded-t-4xl lg:rounded-4xl bg-white px-4 lg:p-8 py-5">
            <div className="text-Generic-Black text-right text-lg font-medium leading-[110%] mb-10">
              دوره جدید
            </div>
            <form
              // onSubmit={handleSubmit(onSubmit)}
              // onSubmit={handleSubmit(onSubmit)}
              className="space-y-4"
              dir="rtl"
            >
              <div className="">
                <FormInput
                  label="عنوان دوره"
                  maxLength={60}
                  isLength={true}
                  placeholder="عنوان دوره"
                  inputProps={{
                    control: control,
                    name: "titleCourse",
                    defaultValue: "",
                    // rules: {
                    //   required: "Email is required",
                    //   pattern: {
                    //     value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                    //     message: "Invalid email address",
                    // },
                    // },
                  }}
                />
                <div className="text-xs text-red-400 mt-2">
                  {inputTitle && `باید بیشتر از ${minLength} حرف باشد`}
                </div>
              </div>
              <div className="grid gap-y-6 gap-x-[26px] lg:grid-cols-2 mt-6">
                <div>
                  <SelectForm
                    setValue={setMainCategory}
                    placeholder="انتخاب کنید"
                    value={
                      mainCategory ? mainCategory : courseState?.categoryID
                    }
                    items={
                      categories?.map((category) => ({
                        label: category.title,
                        value: category._id,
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
                    value={selectTags}
                    items={
                      tags?.map((tag) => ({
                        label: tag.title,
                        value: tag._id,
                      })) || []
                    }
                    title="برچسب‌ها"
                    maxSelections={5}
                    isIcon={true}
                  />
                </div>
              </div>
              <div className="flex flex-col gap-6">
                <Cover
                  title="کاور دوره"
                  titleDescription="برای بارگذاری تصویر دوره اینجا کلیک کنید."
                  description={
                    <div className="flex flex-col gap-3">
                      <p>حجم فایل کاور باید کمتر از 500 کیلوبایت باشد.</p>
                      <p>
                        عکس انتخابی باید دارای نسبت عرض به ارتفاع ۱۶:۹ باشد.
                      </p>
                      <p>(فرمت‌های مجاز: JPG , PNG , JPEG , Webp)</p>
                    </div>
                  }
                  onImageChange={(fileUrl, file) => {
                    setCoverImage(file);
                  }}
                  maxSizeKB={500}
                  allowedFormats={["jpeg", "jpg", "png", "webp"]}
                  type="image"
                />

                <Cover
                  title="ویدئو معرفی دوره (اختیاری)"
                  titleDescription="برای بارگذاری ویدئو دوره اینجا کلیک کنید."
                  description={
                    <div className="flex flex-col gap-3">
                      <p>حجم فایل کاور باید کمتر از 200 مگابایت باشد.</p>
                      <p>(فرمت‌های مجاز: MKV ، MP4 و Webm)</p>
                    </div>
                  }
                  onImageChange={(fileUrl, file) => {
                    setCoverVideo(file);
                  }}
                  setIsLoading={setLoadingVideo}
                  maxSizeKB={200000}
                  allowedFormats={["mkv", "mp4", "webm"]}
                  type="video"
                />
              </div>
              <div className="flex gap-4 justify-end mt-10">
                <ButtonForm type="border" text="انصراف" />{" "}
                <ButtonForm
                  type="primary"
                  text="ذخیره پیش نویس دوره"
                  onClick={handelSaveCourse}
                  disabled={
                    !!watch("titleCourse") &&
                    !!mainCategory &&
                    !!(selectTags?.length >= 1) &&
                    !!coverImage?.fileUrl
                      ? loadingVideo
                        ? true
                        : false
                      : true
                  }
                />
              </div>
            </form>
          </div>
        </div>
      </div>
    </ProtectedRoute>
  );
};

export default CreateCoursePage;
