import { useState, useEffect, useCallback, useMemo } from "react";
import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
import { useToast } from "@/components/hooks/useToast";
import { useAuthSlice } from "@/components/hooks/useAuthSlice";
import ApiClient from "@/service/ApiService";
import { getCookie } from "cookies-next";
import { validateUsername } from "@/utils/validation";

interface FormData {
  username: string;
  expertise: string;
  aboutme: string;
}

interface Tag {
  _id: string;
  title: string;
  __v: number;
}

interface Course {
  _id: string;
  title: string;
  description: string;
  imageUrl: string;
  price: number;
  status: string;
  priority: number;
}

interface UploadResultType {
  fileUrl: string;
  timestamp: string;
  status: string;
}

export const useTagsManager = () => {
  const [tags, setTags] = useState<Tag[]>([]);
  const [tagOptions, setTagOptions] = useState<string[]>([]);
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [selectedTagIds, setSelectedTagIds] = useState<string[]>([]);
  const [instructorTagTitles, setInstructorTagTitles] = useState<string[]>([]);
  const [isDropdownVisible, setIsDropdownVisible] = useState(false);
  const [isTagsLoaded, setIsTagsLoaded] = useState(false);
  const apiClient = useMemo(() => new ApiClient(), []);

  useEffect(() => {
    if (isTagsLoaded) return;

    const fetchTags = async () => {
      try {
        const response = await apiClient.get<any>("tags");
        const data = response?.data;

        if (
          data &&
          data.status === "success" &&
          Array.isArray(data.data.tags)
        ) {
          setTags(data.data.tags);
          const tagTitles = data.data.tags.map((tag: Tag) => tag.title);
          setTagOptions(tagTitles);
        }
        // else {
        //   const defaultTags = [
        //     { _id: "1", title: "مدرس", __v: 0 },
        //     { _id: "2", title: "برنامه نویسی", __v: 0 },
        //     { _id: "3", title: "طراحی", __v: 0 },
        //     { _id: "4", title: "دیجیتال مارکتینگ", __v: 0 },
        //     { _id: "5", title: "زبان", __v: 0 },
        //   ];
        //   setTags(defaultTags);
        //   const tagTitles = defaultTags.map((tag) => tag.title);
        //   setTagOptions(tagTitles);
        // }
        setIsTagsLoaded(true);
      } catch (error) {
        // const defaultTags = [
        //   { _id: "1", title: "مدرس", __v: 0 },
        //   { _id: "2", title: "برنامه نویسی", __v: 0 },
        //   { _id: "3", title: "طراحی", __v: 0 },
        //   { _id: "4", title: "دیجیتال مارکتینگ", __v: 0 },
        //   { _id: "5", title: "زبان", __v: 0 },
        // ];
        // setTags(defaultTags);
        // const tagTitles = defaultTags.map((tag) => tag.title);
        // setTagOptions(tagTitles);
        setIsTagsLoaded(true);
      }
    };

    fetchTags();
  }, []);

  const fetchTags = useCallback(async () => {
    return Promise.resolve();
  }, []);

  const handleTagSelection = useCallback(
    (value: string) => {
      if (value && !selectedTags.includes(value)) {
        setSelectedTags((prev) => [...prev, value]);
      }
      setIsDropdownVisible(false);
    },
    [selectedTags],
  );

  const removeTag = useCallback((tagToRemove: string) => {
    setSelectedTags((prev) => prev.filter((tag) => tag !== tagToRemove));
  }, []);

  useEffect(() => {
    if (selectedTags.length > 0 && tags.length > 0) {
      const tagIds = selectedTags
        .map((tagTitle) => {
          const selectedTag = tags.find((tag) => tag.title === tagTitle);
          return selectedTag ? selectedTag._id : null;
        })
        .filter((id) => id !== null) as string[];
      setSelectedTagIds(tagIds);
    } else {
      setSelectedTagIds([]);
    }
  }, [selectedTags, tags]);

  return {
    tags,
    tagOptions,
    selectedTags,
    selectedTagIds,
    instructorTagTitles,
    isDropdownVisible,
    setSelectedTags,
    setInstructorTagTitles,
    setIsDropdownVisible,
    fetchTags,
    handleTagSelection,
    removeTag,
  };
};

export const useFileUploadManager = () => {
  const [profileImage, setProfileImage] = useState<string>("");
  const [coverImage, setCoverImage] = useState<File | null>(null);
  const [uploadState, setUploadState] = useState<string>("idle");
  const [videoUploadState, setVideoUploadState] = useState<string>("idle");
  const [uploadResult, setUploadResult] = useState<UploadResultType | null>(
    null,
  );
  const [videoUploadResult, setVideoUploadResult] =
    useState<UploadResultType | null>(null);
  const [profileImageError, setProfileImageError] = useState("");
  const [fileSizeError, setFileSizeError] = useState("");

  const scrollToTop = useCallback(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const handleProfileImageError = useCallback(
    (errorMessage: string) => {
      setProfileImageError(errorMessage);
      scrollToTop();
    },
    [scrollToTop],
  );

  const clearProfileImageError = useCallback(() => {
    setProfileImageError("");
    setFileSizeError("");
  }, []);

  const clearVideoUploadError = useCallback(() => {
    setVideoUploadState("idle");
    setVideoUploadResult(null);
    setCoverImage(null);
  }, []);

  const handleVideoUploadError = useCallback(
    (errorMessage: string) => {
      setVideoUploadState("error");
      scrollToTop();
    },
    [scrollToTop],
  );

  const handleProfileImageUpload = useCallback(
    (fileUrl: string) => {
      setProfileImage(fileUrl);
      setUploadState("complete");
      setUploadResult({
        fileUrl: fileUrl,
        timestamp: new Date().toISOString(),
        status: "success",
      });
      clearProfileImageError();
    },
    [clearProfileImageError],
  );

  const handleVideoUpload = useCallback((fileUrl: string) => {
    setVideoUploadState("complete");
    setVideoUploadResult({
      fileUrl: fileUrl,
      timestamp: new Date().toISOString(),
      status: "success",
    });
  }, []);

  const handleVideoUploadFailure = useCallback(
    (errorMessage: string) => {
      setVideoUploadState("error");
      setVideoUploadResult(null);
      setCoverImage(null);
      handleVideoUploadError(errorMessage);
    },
    [handleVideoUploadError],
  );

  return {
    profileImage,
    coverImage,
    uploadState,
    videoUploadState,
    uploadResult,
    videoUploadResult,
    profileImageError,
    fileSizeError,
    setProfileImage,
    setCoverImage,
    setVideoUploadState,
    setVideoUploadResult,
    setFileSizeError,
    handleProfileImageError,
    clearProfileImageError,
    clearVideoUploadError,
    handleProfileImageUpload,
    handleVideoUpload,
    handleVideoUploadFailure,
  };
};

export const useEditInstructorProfile = () => {
  const router = useRouter();
  const {
    control,
    handleSubmit: hookFormSubmit,
    setValue,
    watch,
    reset,
  } = useForm<FormData>();
  const { toast, success, error: showError } = useToast();
  const { user, isAuthenticated, refreshUserProfile, updateUserData } =
    useAuthSlice();

  const tagsManager = useTagsManager();
  const fileUploadManager = useFileUploadManager();

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [loading, setLoading] = useState(true);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [courses, setCourses] = useState<Course[]>([]);
  const [usernameState, setUsernameState] = useState("");
  const [isInitialized, setIsInitialized] = useState(false);

  const apiClient = useMemo(() => new ApiClient(), []);

  useEffect(() => {
    if (isInitialized || !isAuthenticated) return;

    const initializeInstructorData = async () => {
      try {
        setLoading(true);

        if (!user) {
          refreshUserProfile();
          return;
        }

        if (!user.isInstructor) {
          router.push("/become-instructor");
          return;
        }

        const instructor = user.instructorID;
        if (instructor) {
          fileUploadManager.setProfileImage(instructor.imageUrl || "");
          fileUploadManager.setVideoUploadResult(
            instructor.video
              ? {
                  fileUrl: instructor.video,
                  timestamp: new Date().toISOString(),
                  status: "success",
                }
              : null,
          );

          reset({
            username: instructor.username || "",
            expertise: instructor.expertise || "",
            aboutme: instructor.bio || "",
          });
          setUsernameState(instructor.username || "");

          if (
            Array.isArray(instructor.tagsID) &&
            instructor.tagsID.length > 0
          ) {
            if (
              typeof instructor.tagsID[0] === "object" &&
              instructor.tagsID[0].title
            ) {
              const tagTitles = instructor.tagsID.map((tag: any) => tag.title);
              tagsManager.setSelectedTags(tagTitles);
              tagsManager.setInstructorTagTitles([]);
            } else {
              tagsManager.setInstructorTagTitles(instructor.tagsID);
            }
          } else {
            tagsManager.setSelectedTags([]);
            tagsManager.setInstructorTagTitles([]);
          }

          const coursesResponse = await apiClient.get<any>("courses", {
            instructorID: instructor._id,
            sort: "priority",
          });
          const coursesData = coursesResponse?.data;
          if (coursesData && coursesData.status === "success") {
            setCourses(coursesData.data.courses);
          }
        }

        if (!user.phoneNumber) {
          setShowAuthModal(true);
        }
      } catch (error) {
        console.error("Error initializing instructor data:", error);
      } finally {
        setLoading(false);
        setIsInitialized(true);
      }
    };

    initializeInstructorData();
  }, [user, isAuthenticated]);

  useEffect(() => {
    if (
      tagsManager.instructorTagTitles.length > 0 &&
      tagsManager.tags.length > 0 &&
      tagsManager.selectedTags.length === 0
    ) {
      const tagTitles = tagsManager.instructorTagTitles
        .map((id) => {
          const found = tagsManager.tags.find((t) => t._id === id);
          return found ? found.title : undefined;
        })
        .filter(Boolean) as string[];
      tagsManager.setSelectedTags(tagTitles);
    }
  }, [
    tagsManager.instructorTagTitles,
    tagsManager.tags,
    tagsManager.selectedTags.length,
  ]);

  const handleVerificationSuccess = async (token: string) => {
    setShowAuthModal(false);
    window.location.reload();
  };

  const onDragEnd = (updatedCourses: Course[]) => {
    setCourses(updatedCourses);
  };

  const onSubmit = async (data: FormData) => {
    setIsSubmitting(true);

    try {
      const usernameValidation = validateUsername(data.username);
      if (!usernameValidation.isValid) {
        showError(usernameValidation.error || "نام کاربری نامعتبر است");
        setIsSubmitting(false);
        return;
      }

      const authToken = getCookie("auth_token");
      if (!authToken) {
        showError("خطا در احراز هویت. لطفا دوباره وارد شوید.");
        setIsSubmitting(false);
        return;
      }

      if (!fileUploadManager.profileImage) {
        fileUploadManager.handleProfileImageError(
          "لطفا تصویر پروفایل را آپلود کنید",
        );
        setIsSubmitting(false);
        return;
      } else {
        fileUploadManager.clearProfileImageError();
      }

      if (!user?.instructorID?._id) {
        showError("شناسه مدرس یافت نشد");
        setIsSubmitting(false);
        return;
      }

      const formData = {
        username: data.username,
        expertise: data.expertise,
        bio: data.aboutme,
        imageUrl: fileUploadManager.profileImage || "",
        tagsID: tagsManager.selectedTagIds,
        video: fileUploadManager.videoUploadResult?.fileUrl || "",
      };

      const response = await apiClient.patch<any, typeof formData>(
        `instructors/${user.instructorID._id}`,
        formData,
      );

      const responseData = response?.data;
      if (!responseData || responseData.status !== "success") {
        throw new Error(responseData?.message || "خطا در ثبت اطلاعات");
      }

      const updatePromises = courses.map((course) =>
        apiClient.patch<any, { priority: number }>(`courses/${course._id}`, {
          priority: course.priority,
        }),
      );

      try {
        await Promise.all(updatePromises);
        success("اطلاعات پروفایل و اولویت دوره‌ها با موفقیت ثبت شد!");
        updateUserData({
          instructorID: { imageUrl: fileUploadManager.profileImage },
        });

        localStorage.setItem("profile_last_update", Date.now().toString());
        router.push("/dashboard/instructor?fromEdit=true");
      } catch (error) {
        console.error("Error updating course priorities:", error);
        // showError(
        //   "اطلاعات پروفایل ثبت شد اما در ثبت اولویت دوره‌ها مشکلی پیش آمد.",
        // );
      }
    } catch (error: unknown) {
      // let errorMessage = "خطا در ثبت اطلاعات. لطفا دوباره تلاش کنید.";
      // if (error instanceof Error) {
      //   if (error.name === "AbortError") {
      //     errorMessage = "درخواست به دلیل طولانی شدن زمان پاسخ لغو شد.";
      //   } else {
      //     errorMessage = error.message || errorMessage;
      //   }
      // }
      // showError(errorMessage);
    } finally {
      setIsSubmitting(false);
    }
  };

  return {
    control,
    hookFormSubmit,
    watch,
    usernameState,
    setUsernameState,

    loading,
    userData: user,
    courses,
    isSubmitting,
    showAuthModal,
    setShowAuthModal,

    tagsManager,
    fileUploadManager,

    handleVerificationSuccess,
    onDragEnd,
    onSubmit,
  };
};
