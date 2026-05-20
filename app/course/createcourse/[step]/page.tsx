"use client";
import { NextPage } from "next";
import { useForm } from "react-hook-form";
import { FormInput } from "@/components/reusableComponents/Input";
import SelectForm from "@/components/reusableComponents/Select";
import { useState, useEffect, useCallback, useMemo } from "react";
import Cover from "@/components/reusableComponents/Cover";
import ButtonForm from "@/components/reusableComponents/Button";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/store/store";
import {
  setStep2Data,
  setStep3Data,
  setCurrentStep,
  setFrequentlyAskedQuestions,
  step1Data,
  step2Data,
  setUpdateData,
  step4Data,
} from "@/store/CreateCourse";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import Step from "@/components/Course/Step";
import PreviewIcon from "@/components/icons/PreviewIcon";
import TextareaForm from "@/components/reusableComponents/Textarea";
import RTLTipTapEditor from "@/components/Course/RTLTipTapEditor";
import InputCreateCourse from "@/components/reusableComponents/InputCreateCourse";
import SearchSelect from "@/components/reusableComponents/SearchSelect";
import {
  Course,
  CourseList,
  DataCourse,
  ResponseCreateCourse,
} from "@/types/course";
import ApiClient from "@/service/ApiService";
import QuestionCourse from "@/components/Course/QuestionCourse";
import DocumentUploader from "@/components/Course/DocumentUploader";
import { Category, GetCategories } from "@/types/Categories";
import { useToast } from "@/components/hooks/useToast";
import { Tag, Tags } from "@/types/Tags";
import CourseIcon from "@/components/icons/CourseIcon";
import Link from "next/link";
import CompleteCourseIcon from "@/components/icons/CompleteCourseIcon";
import { DataFile } from "@/types/UploadFiles";
import Addseasons from "@/components/Course/AddLessons";
import { Season } from "@/types/course";
import BreadcrumbCustom from "@/components/reusableComponents/BreadcrumbCustom";
import ProtectedRoute from "@/components/Auth/ProtectedRoute";

const apiClient = new ApiClient();

const Page: NextPage = () => {
  const { control, watch, setValue } = useForm();

  // State management
  const [course, setCourse] = useState<DataCourse>();
  const [isLoading, setIsLoading] = useState(false);
  const [isDataLoaded, setIsDataLoaded] = useState(false);
  const courseState = useSelector((state: RootState) => state.createCourse);
  const { error, success } = useToast();

  // Form state
  const [mainCategory, setMainCategory] = useState<string>();
  const [selectTags, setSelectTags] = useState<string[]>([]);
  const [coverImage, setCoverImage] = useState<DataFile>();
  const [videoFile, setVideoFile] = useState<DataFile>();
  const [prereQuisiteCourse, setPrereQuisiteCourse] = useState<Course[]>([]);
  const [isChecked, setIsChecked] = useState(false);
  const [seasons, setSeasons] = useState<Season[]>([]);
  const [descriptionHtml, setDescriptionHtml] = useState<string>("");
  const [inputTitle, setInputTitle] = useState<boolean>(false);
  // const [attachmentFiles, setAttachmentFiles] = useState<File[]>([]);
  const [fileStep2, setFileStep2] = useState<DataFile[]>([]);
  const [loadingVideo, setLoadingVideo] = useState<boolean>(false);

  const [fetchedCourseId, setFetchedCourseId] = useState<string | null>(null);

  // Data state
  const [courses, setCourses] = useState<CourseList>();
  const [categories, setCategories] = useState<Category[]>();
  const [tags, setTags] = useState<Tag[]>();

  // Navigation
  const dispatch = useDispatch();
  const params = useParams();
  const router = useRouter();
  const searchParams = useSearchParams();

  const minLength = 5;

  // Compute current step with proper fallback
  const currentStep = useMemo(() => {
    const stepParam = searchParams.get("step");
    if (stepParam) {
      const step = Number(stepParam);
      return step >= 1 && step <= 5 ? step : 1;
    }
    return courseState?.currentStep || 1;
  }, [searchParams, courseState?.currentStep]);

  const completeStep = currentStep === 5;

  // Fetch static data (categories, tags, courses)
  useEffect(() => {
    const fetchStaticData = async () => {
      try {
        const [categoriesRes, tagsRes, coursesRes] = await Promise.all([
          apiClient.get<GetCategories>("categories", {}, {}, false),
          apiClient.get<Tags>("tags", {}, {}, false),
          apiClient.get<CourseList>("courses?status=approve", {}, {}, false),
        ]);

        setCategories(categoriesRes?.data?.data?.categories);

        const allTags = tagsRes?.data?.data?.tags || [];
        const courseTags = allTags.filter((tag: Tag) => tag.type === "course");

        setTags(courseTags);
        setCourses(coursesRes?.data);
      } catch (err) {
        error("خطا در بارگیری اطلاعات پایه");
        console.error("Error fetching course:", err);
      }
    };

    fetchStaticData();
  }, []);

  // Fetch course data
  const fetchCourseData = useCallback(async () => {
    if (!params.step || isDataLoaded) return;
    const courseId = params.step as string;
    setIsLoading(true);
    try {
      const response = await apiClient.get<Course>(
        `courses/${params.step}`,
        {},
        {},
        false,
      );
      const rawCourseData = response?.data?.data?.course;
      const seasonsData = response?.data?.data?.seasons || [];

      if (rawCourseData) {
        // Merge pendingChanges if they exist
        const courseData =
          rawCourseData.hasPendingChanges && rawCourseData.pendingChanges
            ? { ...rawCourseData, ...rawCourseData.pendingChanges }
            : rawCourseData;

        setCourse(courseData);
        setSeasons(seasonsData);
        setIsDataLoaded(true);
        setFetchedCourseId(courseId);

        // Initialize form data based on current step
        initializeFormData(courseData, seasonsData);
      }
    } catch (err) {
      error("خطا در بارگیری اطلاعات دوره");
      console.error("Error fetching course:", err);
    } finally {
      setIsLoading(false);
    }
  }, [params.step, currentStep, isDataLoaded, error]);

  // Initialize form data based on step
  const initializeFormData = useCallback(
    (courseData: DataCourse, seasonsData: Season[]) => {
      // === Step 1 Data ===
      setValue("titleCourse", courseData.title || "");
      setSelectTags(courseData?.tagsID?.map((tag) => tag._id) || []);
      setCoverImage(
        courseData.imageUrl ? { fileUrl: courseData.imageUrl } : undefined,
      );
      setVideoFile(
        courseData.video ? { fileUrl: courseData.video } : undefined,
      );
      setMainCategory(courseData?.categoryID?._id);

      // === Step 2 Data ===
      setValue("description", courseData?.description || "");
      setDescriptionHtml(courseData?.additionalDescription || "");
      setValue(
        "whatLearnersLearn",
        courseData?.whatLearnersLearn?.join("\n") || "",
      );
      setPrereQuisiteCourse(courseData?.prerequisiteCourses || []);
      setValue("prerequisiteText", courseData?.prerequisiteText || "");
      setValue("priceCourse", courseData?.price?.toString() || "0");
      setFileStep2(courseData?.attachments || []);

      // === Update Redux with ALL data ===
      dispatch(
        setUpdateData({
          // Step 1 fields
          title: courseData?.title,
          categoryID: courseData?.categoryID?._id,
          tagsID: courseData?.tagsID,
          imageUrl: courseData?.imageUrl,
          video: courseData?.video,
          // Step 2 fields
          whatLearnersLearn: courseData?.whatLearnersLearn || [],
          additionalDescription: courseData?.additionalDescription || "",
          description: courseData?.description || "",
          prerequisiteCourses:
            courseData?.prerequisiteCourses?.map((course) => course._id) || [],
          prerequisiteText: courseData?.prerequisiteText || "",
          price: courseData?.price || 0,
          attachments: courseData?.attachments || [],
          frequentlyAskedQuestions: courseData?.frequentlyAskedQuestions || [],
          // Step 3 fields
          seasons: seasonsData.length > 0 ? seasonsData : undefined,
        }),
      );
    },
    [setValue, dispatch],
  );

  // Load course data when component mounts or step changes
  useEffect(() => {
    const courseId = params.step as string;
    if (courseId && courseId !== fetchedCourseId) {
      fetchCourseData();
    }
  }, [params.step, dispatch, fetchedCourseId]);

  // Update Redux current step when URL step changes
  useEffect(() => {
    if (currentStep !== courseState.currentStep) {
      dispatch(setCurrentStep(currentStep));
    }
  }, [currentStep, courseState.currentStep, dispatch]);

  // Navigation handlers
  const navigateToStep = useCallback(
    async (step: number, shouldSave: boolean = false) => {
      try {
        if (shouldSave) {
          setIsLoading(true);
        }

        // Update URL first
        router.push(`?step=${step}`);

        // Refresh course data for the new step
        if (params.step) {
          const response = await apiClient.get<Course>(
            `courses/${params.step}`,
            {},
            {},
            false,
          );
          const rawCourseData = response?.data?.data?.course;
          const seasonsData = response?.data?.data?.seasons || [];

          if (rawCourseData) {
            // Merge pendingChanges if they exist
            const courseData =
              rawCourseData.hasPendingChanges && rawCourseData.pendingChanges
                ? { ...rawCourseData, ...rawCourseData.pendingChanges }
                : rawCourseData;

            setCourse(courseData);
            setSeasons(seasonsData);
            initializeFormData(courseData, seasonsData);
          }
        }

        dispatch(setCurrentStep(step));
      } catch (err) {
        error("خطا در تغییر مرحله");
        console.error("Navigation error:", err);
      } finally {
        if (shouldSave) {
          setIsLoading(false);
        }
      }
    },
    [router, params.step, dispatch, error, initializeFormData],
  );

  const handlePrevStep = useCallback(() => {
    if (currentStep > 1) {
      navigateToStep(currentStep - 1);
    }
  }, [currentStep, navigateToStep]);

  const handleNextStep = useCallback(() => {
    if (currentStep < 5) {
      navigateToStep(currentStep + 1);
    }
  }, [currentStep, navigateToStep]);

  // Data validation functions
  const validateStep1 = useCallback(() => {
    const title = watch("titleCourse");
    return {
      isValid:
        title &&
        title.length >= minLength &&
        mainCategory &&
        selectTags.length >= 1 &&
        coverImage?.fileUrl,
      errors: {
        title:
          !title || title.length < minLength
            ? "عنوان باید بیشتر از 5 کاراکتر باشد"
            : null,
        category: !mainCategory ? "انتخاب دسته‌بندی الزامی است" : null,
        tags: selectTags.length < 1 ? "حداقل یک برچسب انتخاب کنید" : null,
        image: !coverImage?.fileUrl ? "بارگذاری تصویر کاور الزامی است" : null,
      },
    };
  }, [watch, mainCategory, selectTags, coverImage]);

  const validateStep2 = useCallback(() => {
    const description = watch("description");
    const price = watch("priceCourse");
    return {
      isValid:
        description &&
        descriptionHtml &&
        // courseState?.whatLearnersLearn?.length > 0 &&
        price !== undefined,
      errors: {
        description: !description ? "توضیحات مختصر الزامی است" : null,
        additionalDescription: !descriptionHtml
          ? "توضیحات تکمیلی الزامی است"
          : null,
        // learningGoals: !courseState?.whatLearnersLearn?.length
        //   ? "اهداف یادگیری الزامی است"
        //   : null,
        price: price === undefined ? "قیمت دوره الزامی است" : null,
      },
    };
  }, [watch, descriptionHtml, courseState?.whatLearnersLearn]);

  const validateStep3 = useCallback(() => {
    return {
      isValid: courseState?.seasons?.length >= 0, // Allow empty seasons for draft
      errors: {},
    };
  }, [courseState?.seasons]);

  // Save handlers
  const handleStep1Save = useCallback(async () => {
    const validation = validateStep1();
    if (!validation.isValid) {
      setInputTitle(!!validation.errors.title);
      return false;
    }

    setIsLoading(true);
    const step1Data = {
      title: watch("titleCourse"),
      categoryID: mainCategory,
      tagsID: selectTags,
      imageUrl: coverImage?.fileUrl || "",
      video: videoFile?.fileUrl || "",
      step: 1,
    };

    try {
      await apiClient.patch<ResponseCreateCourse, step1Data>(
        `courses/${params.step}`,
        step1Data,
        {},
        undefined,
        false,
      );
      dispatch(setUpdateData(step1Data));
      success("مرحله اول با موفقیت ذخیره شد");
      navigateToStep(2, false);
      return true;
    } catch (err) {
      error(err as string);
    } finally {
      setIsLoading(false);
    }
  }, [
    validateStep1,
    watch,
    mainCategory,
    selectTags,
    coverImage,
    videoFile,
    params.step,
    dispatch,
    success,
    error,
    navigateToStep,
  ]);

  const handleStep2Save = useCallback(async () => {
    const validation = validateStep2();
    if (!validation.isValid) {
      return false;
    }

    setIsLoading(true);
    const step2Data = {
      description: watch("description"),
      additionalDescription: descriptionHtml,
      whatLearnersLearn: courseState?.whatLearnersLearn || [],
      frequentlyAskedQuestions: courseState?.frequentlyAskedQuestions || [],
      prerequisiteCourses: prereQuisiteCourse.map((item) => item._id) || [],
      prerequisiteText: watch("prerequisiteText") || "",
      price:
        typeof watch("priceCourse") === "number"
          ? watch("priceCourse")
          : Number(watch("priceCourse")?.replace(/,/g, "")) || 0,
      attachments: fileStep2 || [],
      step: 2,
    };

    try {
      await apiClient.patch<ResponseCreateCourse, step2Data>(
        `courses/${params.step}`,
        step2Data,
        {},
        undefined,
        false,
      );
      dispatch(setUpdateData(step2Data));
      success("مرحله دوم با موفقیت ذخیره شد");
      navigateToStep(3, false);
      return true;
    } catch (err) {
      error(err as string);
    } finally {
      setIsLoading(false);
    }
  }, [
    validateStep2,
    watch,
    descriptionHtml,
    courseState,
    prereQuisiteCourse,
    fileStep2,
    params.step,
    dispatch,
    success,
    error,
    navigateToStep,
  ]);

  const handleStep3Save = useCallback(async () => {
    const validation = validateStep3();
    if (!validation.isValid) {
      return false;
    }

    setIsLoading(true);
    const processedSeasons = courseState.seasons.map((season) => ({
      ...season,
      _id: season?._id || undefined,
      episodes: (season?.episodes || []).map((episode) => ({
        ...episode,
        _id: episode?._id || undefined,
        videoDuration: episode?.videoDuration || 0,
        free: episode?.free || false,
        order: episode?.order || 1,
      })),
    }));

    try {
      // Save each season individually using the seasons API
      const savePromises = processedSeasons.map((season) => {
        if (season._id) {
          // Update existing season
          return apiClient.patch(`seasons/${season._id}`, season);
        } else {
          // Create new season
          return apiClient.post("seasons", {
            courseID: params.step,
            seasons: [season],
            step: 3,
          });
        }
      });

      await Promise.all(savePromises);

      dispatch(setUpdateData({ seasons: processedSeasons }));
      success("مرحله سوم با موفقیت ذخیره شد");
      navigateToStep(4, false);
      return true;
    } catch (err) {
      error(err as string);
      return err;
    } finally {
      setIsLoading(false);
    }
  }, [
    validateStep3,
    courseState.seasons,
    seasons,
    params.step,
    dispatch,
    success,
    error,
    navigateToStep,
  ]);

  const handleStep4Save = useCallback(async () => {
    if (!isChecked) {
      error("لطفا قوانین را تایید کنید");
      return false;
    }

    setIsChecked(false);
    navigateToStep(5, false);
    return true;
  }, [isChecked, error, navigateToStep]);

  // File change handlers
  const handleFileChange = useCallback(() => {
    // setAttachmentFiles(files);
    dispatch(
      setUpdateData({
        attachments:
          fileStep2?.map((file) => ({
            fileName: file?.fileName || "",
            fileUrl: file?.fileUrl || "",
            fileType: file?.fileType || "",
          })) || [],
      }),
    );
  }, [fileStep2, dispatch]);

  // Combined seasons for display
  const getCombinedSeasons = useCallback(() => {
    if (!seasons || seasons.length === 0) {
      return courseState?.seasons || [];
    }
    if (!courseState?.seasons || courseState.seasons.length === 0) {
      return seasons;
    }
    return [
      ...seasons,
      ...(courseState?.seasons || []).filter(
        (season) => !seasons.some((l) => l._id === season._id),
      ),
    ];
  }, [seasons, courseState?.seasons]);

  // Check if data has changed for step navigation
  const hasStep1Changed = useCallback(() => {
    if (!course) return true;
    return (
      (watch("titleCourse") || "") !== (course.title || "") ||
      mainCategory !== course.categoryID?._id ||
      selectTags.length !== (course.tagsID?.length || 0) ||
      !selectTags.every((tag) => course.tagsID?.some((t) => t._id === tag)) ||
      (coverImage?.fileUrl || "") !== (course.imageUrl || "") ||
      (videoFile?.fileUrl || "") !== (course.video || "")
    );
  }, [watch, course, mainCategory, selectTags, coverImage, videoFile]);

  const hasStep2Changed = useCallback(() => {
    if (!course) return true;
    const arrayEquals = (a: any[], b: any[]) => {
      if (!a || !b) return false;
      if (a.length !== b.length) return false;
      return JSON.stringify(a) === JSON.stringify(b);
    };

    const priceValue = watch("priceCourse");
    const currentPrice =
      typeof priceValue === "number"
        ? priceValue
        : Number(priceValue?.toString().replace(/,/g, "")) || 0;

    return (
      (watch("description") || "") !== (course.description || "") ||
      (descriptionHtml || "") !== (course.additionalDescription || "") ||
      !arrayEquals(
        courseState.whatLearnersLearn || [],
        course.whatLearnersLearn || [],
      ) ||
      !arrayEquals(
        courseState.frequentlyAskedQuestions || [],
        course.frequentlyAskedQuestions || [],
      ) ||
      (watch("prerequisiteText") || "") !== (course.prerequisiteText || "") ||
      currentPrice !== (course.price || 0) ||
      !arrayEquals(
        prereQuisiteCourse.map((c) => c._id),
        (course.prerequisiteCourses || []).map((c) => c._id),
      ) ||
      !arrayEquals(fileStep2 || [], course.attachments || [])
    );
  }, [
    watch,
    course,
    descriptionHtml,
    courseState.whatLearnersLearn,
    courseState.frequentlyAskedQuestions,
    prereQuisiteCourse,
    fileStep2,
  ]);

  const hasStep3Changed = useCallback(() => {
    if (!course) return true;
    const currentSeasons = courseState.seasons || [];
    if (currentSeasons.length !== (seasons?.length || 0)) return true;
    return JSON.stringify(currentSeasons) !== JSON.stringify(seasons || []);
  }, [course, courseState.seasons, seasons]);

  // Main next button handler
  const handleMainNext = useCallback(async () => {
    switch (currentStep) {
      case 1:
        if (hasStep1Changed()) {
          await handleStep1Save();
        } else {
          handleNextStep();
        }
        break;
      case 2:
        if (hasStep2Changed()) {
          await handleStep2Save();
        } else {
          handleNextStep();
        }
        break;
      case 3:
        await handleStep3Save();
        break;
      case 4:
        await handleStep4Save();
        break;
    }
  }, [
    currentStep,
    hasStep1Changed,
    hasStep2Changed,
    handleStep1Save,
    handleStep2Save,
    handleStep3Save,
    handleStep4Save,
    handleNextStep,
  ]);

  // Render step content (keeping the same UI structure)
  const renderStepContent = () => {
    if (isLoading && !isDataLoaded) {
      return (
        <div className="flex justify-center items-center h-64">
          <div className="text-center">در حال بارگیری...</div>
        </div>
      );
    }

    switch (currentStep) {
      case 1:
        return (
          <div className="px-4 lg:p-8">
            <div>
              <FormInput
                label="عنوان دوره"
                maxLength={60}
                isLength={true}
                placeholder="عنوان دوره"
                inputProps={{
                  control: control,
                  name: "titleCourse",
                  defaultValue: courseState?.title,
                  rules: {
                    required: "عنوان دوره الزامی است",
                  },
                }}
              />
              {inputTitle && (
                <div className="text-xs text-red-400 mt-2">
                  باید بیشتر از {minLength} حرف باشد
                </div>
              )}
            </div>
            <div className="grid gap-y-6 gap-x-[26px] lg:grid-cols-2 my-6">
              <div>
                <SelectForm
                  setValue={setMainCategory}
                  placeholder="انتخاب کنید"
                  value={mainCategory || courseState?.categoryID}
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
                  value={selectTags?.map((tag) => tag.toString())}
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
            <div className="flex flex-col gap-6">
              <Cover
                title="کاور دوره"
                titleDescription="برای بارگذاری تصویر دوره اینجا کلیک کنید."
                description={
                  <div className="flex flex-col gap-3">
                    <p>حجم فایل کاور باید کمتر از 500 کیلوبایت باشد.</p>
                    <p>عکس انتخابی باید دارای نسبت عرض به ارتفاع ۱۶:۹ باشد.</p>
                    <p>(فرمت‌های مجاز: JPG , PNG , WEBP)</p>
                  </div>
                }
                onImageChange={(fileUrl, file) => {
                  setCoverImage(file);
                }}
                maxSizeKB={500}
                allowedFormats={["jpeg", "png", "webp"]}
                url={courseState?.imageUrl || course?.imageUrl}
                type="image"
              />

              <Cover
                title="ویدئو معرفی دوره (اختیاری)"
                titleDescription="برای بارگذاری ویدئو دوره اینجا کلیک کنید."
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
                url={courseState?.video}
                type="video"
              />
            </div>
          </div>
        );

      case 2:
        return (
          <>
            <div className="space-y-6 px-4 lg:px-8 lg:pt-8">
              <div>
                <TextareaForm
                  label="توضیحات مختصر"
                  placeholder="هر مورد را در یک خط جدید وارد کنید"
                  isRequirement={true}
                  isLength={true}
                  maxLength={250}
                  inputProps={{
                    control: control,
                    name: "description",
                    defaultValue: courseState?.description,
                  }}
                  className="min-h-[150px] border rounded-lg w-full p-4"
                />
                <div className="mt-6">
                  <div className="mb-2 text-Generic-Black text-sm font-medium leading-[110%]">
                    توضیحات تکمیلی
                  </div>
                  <RTLTipTapEditor
                    content={descriptionHtml}
                    onChange={setDescriptionHtml}
                    placeholder="توضیحات دوره را اینجا وارد کنید..."
                  />
                </div>
              </div>
            </div>
            <div className="rounded-t-4xl bg-background lg:bg-white flex flex-col">
              <div className="p-4 lg:p-8">
                <InputCreateCourse
                  title="آنچه فراگیران می‌آموزند"
                  placeholder="هدف شماره"
                  initialInputs={
                    courseState?.whatLearnersLearn ?? course?.whatLearnersLearn
                  }
                  onChange={(inputs) => {
                    const filteredInputs = inputs.filter(
                      (input) => input.trim() !== "",
                    );
                    dispatch(
                      setStep2Data({
                        ...courseState,
                        whatLearnersLearn: filteredInputs,
                      }),
                    );
                  }}
                  buttonText="افزودن هدف"
                />
              </div>
              <div className="rounded-t-4xl bg-white p-4 lg:px-8 lg:pt-16 flex flex-col gap-6">
                <div>
                  <SearchSelect
                    values={prereQuisiteCourse}
                    setValues={setPrereQuisiteCourse}
                    items={courses?.data?.courses}
                    placeholder="دوره موردنظر خود را انتخاب کنید"
                    label="دوره‌های پیش‌نیاز (اختیاری)"
                  />
                </div>
                <TextareaForm
                  label="پیش‌نیاز‌ها (اختیاری)"
                  maxLength={250}
                  placeholder="در این بخش، پیش‌نیازهای دوره را مشخص کنید، مانند مهارت‌ها یا دانشی که شرکت‌کنندگان قبل از شروع دوره باید داشته باشند. اگر دوره بدون پیش‌نیاز است یا برای سطح خاصی طراحی شده، این موضوع را هم ذکر کنید."
                  isLength={true}
                  inputProps={{
                    control: control,
                    name: "prerequisiteText",
                    defaultValue: courseState?.prerequisiteText,
                  }}
                  className="min-h-[150px] border rounded-lg w-full p-4"
                />
              </div>
            </div>
            <div className="rounded-t-4xl bg-background lg:bg-white p-4 lg:px-8 flex flex-col gap-6 lg:w-1/2">
              <FormInput
                label="قیمت دوره"
                placeholder="قیمت دوره را اینجا بنویسید...."
                type="price"
                inputProps={{
                  control: control,
                  name: "priceCourse",
                }}
              />
            </div>
            <div className="bg-white rounded-t-4xl p-4 lg:px-8 flex flex-col gap-6">
              <QuestionCourse
                title="سوالات متداول (اختیاری)"
                initialQuestions={
                  courseState?.frequentlyAskedQuestions ??
                  course?.frequentlyAskedQuestions
                }
                onChange={(questions) => {
                  const filteredQuestions = questions.filter(
                    (q) => q.question.trim() !== "" || q.answer.trim() !== "",
                  );
                  dispatch(setFrequentlyAskedQuestions(filteredQuestions));
                }}
                buttonText="افزودن سوال"
              />
              <div>
                <div className="lg:w-1/2">
                  <DocumentUploader
                    title="بارگذاری پیوست (اختیاری)"
                    description="برای بارگذاری پیوست این دوره اینجا کلیک کنید."
                    maxSizeMB={1}
                    allowedFormats={["pdf", "doc", "docx"]}
                    onChange={handleFileChange}
                    initialFiles={fileStep2 || []}
                    chunkSize={1 * 1024}
                    chunkThreshold={50}
                    useRealUpload={true}
                    onFileUploaded={(fileUrl, file) => {
                      setFileStep2(fileStep2 ? [...fileStep2, file] : [file]);
                    }}
                    setIsLoading={setLoadingVideo}
                    onFileRemoved={(file) => {
                      setFileStep2(
                        fileStep2?.filter((f) => f?.fileName !== file),
                      );
                    }}
                  />
                </div>
              </div>
            </div>
          </>
        );

      case 3:
        return (
          <div className="space-y-6 px-4 lg:p-8">
            <div className="space-y-6">
              <Addseasons
                initialseasons={getCombinedSeasons()}
                onChange={(seasons) => {
                  dispatch(
                    setStep3Data({
                      ...courseState,
                      seasons: seasons,
                    }),
                  );
                }}
              />
            </div>
          </div>
        );

      case 4:
        return (
          <>
            {!completeStep ? (
              <div>
                <div className="rounded-2xl lg:max-w-[607px] lg:my-8 lg:mx-auto bg-content-blueLightest p-4 mx-4 flex flex-col justify-center items-center gap-6 text-Generic-Black text-base font-normal leading-[110%]">
                  <p className="flex gap-2 items-center">
                    <CourseIcon />
                    دوره
                  </p>
                  <p className="text-Primary-6 text-lg font-medium leading-[160%]">
                    {course?.title}
                  </p>
                  <p>آماده انتشار است.</p>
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
              </div>
            ) : (
              <div className="lg:max-w-[489px] lg:mx-auto text-Primary-7 text-center text-lg font-medium leading-[180%] h-[500px]">
                <div className="mx-auto flex justify-center">
                  <CompleteCourseIcon />
                </div>
                <p>تبریک!</p>
                <p>در خواست شما برای انتشار دوره</p>
                <p className="text-Primary-6">{course?.title}</p>
                <p>
                  با موفقیت ثبت شد و بعد از تاییید محتوای دوره، منتشر خواهد شد.
                </p>
                <div className="mt-8 mx-auto">
                  <ButtonForm
                    type="primary"
                    text="بازگشت به پیشخوان"
                    onClick={() => router?.push("/dashboard/instructor")}
                  />
                </div>
              </div>
            )}
          </>
        );

      case 5:
        return (
          <div className="lg:max-w-[489px] lg:mx-auto text-Primary-7 text-center text-lg font-medium leading-[180%] h-[500px]">
            <div className="mx-auto flex justify-center">
              <CompleteCourseIcon />
            </div>
            <p>تبریک!</p>
            <p>در خواست شما برای انتشار دوره</p>
            <p className="text-Primary-6">{course?.title}</p>
            <p>با موفقیت ثبت شد و بعد از تایید محتوای دوره، منتشر خواهد شد.</p>
            <div className="mt-8 mx-auto">
              <ButtonForm
                type="primary"
                onClick={() => router?.push("/dashboard/instructor")}
                text="بازگشت به پیشخوان"
              />
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  // Render step buttons
  const renderStepButtons = () => {
    if (currentStep >= 5) return null;

    const step1Validation = validateStep1();
    const step2Validation = validateStep2();
    const step3Validation = validateStep3();

    return (
      <div className="flex gap-4 justify-end mt-10 p-4 lg:p-8 bg-Neutral-4 lg:rounded-b-4xl">
        {currentStep > 1 && (
          <ButtonForm
            type="border"
            text="مرحله قبل"
            onClick={handlePrevStep}
            className="w-1/2 lg:w-[102px]"
            disabled={isLoading}
          />
        )}

        {currentStep < 4 ? (
          <ButtonForm
            type="primary"
            text="مرحله بعد"
            onClick={handleMainNext}
            className="w-1/2 lg:w-[102px]"
            disabled={
              isLoading ||
              loadingVideo ||
              (currentStep === 1 && !step1Validation.isValid) ||
              (currentStep === 2 && !step2Validation.isValid) ||
              (currentStep === 3 && !step3Validation.isValid)
            }
          />
        ) : (
          !completeStep && (
            <ButtonForm
              type="primary"
              text="انتشار دوره"
              className="w-1/2 lg:w-[105px]"
              onClick={handleMainNext}
              disabled={isLoading || !isChecked}
            />
          )
        )}
      </div>
    );
  };

  const breadcrumbRoute = [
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
            <BreadcrumbCustom routes={breadcrumbRoute} />
          </section>

          <div className="rounded-2xl bg-white p-4 m-4 lg:mx-auto">
            <p className=" text-Generic-Black w-full text-base font-medium leading-[160%] flex mb-4">
              {course?.title || "دوره جدید"}
            </p>
            <div className="flex justify-between items-center">
              <div className="text-Primary-8 bg-Primary-1 text-[10px] font-normal leading-[110%] px-2 py-[10px] rounded-lg">
                پیش‌نویس
              </div>
              <ButtonForm type="border" disabled={!course}>
                <Link
                  target="_blank"
                  href={course ? `/course/${params?.step}?preview=true` : "#"}
                  className="flex items-center gap-1"
                >
                  <PreviewIcon />
                  <p>پیش نمایش</p>
                </Link>
              </ButtonForm>
            </div>
          </div>

          <div className="rounded-2xl bg-white p-4 m-4 lg:mx-auto">
            <Step stepNumber={course?.step || currentStep} />
          </div>

          <div className="rounded-t-4xl lg:rounded-4xl bg-white pt-5 lg:pt-8">
            <div className="text-Generic-Black text-right text-base font-medium leading-[110%] px-4 lg:px-8 ">
              {currentStep === 1 && "مشخصات دوره"}
              {currentStep === 2 && "جزییات دوره"}
              {currentStep === 3 && "سرفصل‌ها"}
              {currentStep === 4 && "انتشار دوره"}
              {currentStep === 5 && "تکمیل"}
            </div>

            <form className="space-y-4 mt-6 md:mt-0">
              {renderStepContent()}
              {renderStepButtons()}
            </form>
          </div>
        </div>
      </div>
    </ProtectedRoute>
  );
};

export default Page;
