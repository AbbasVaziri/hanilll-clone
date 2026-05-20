import { useState, useEffect, useMemo } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { useToast } from "@/components/hooks/useToast";
import { useAuthSlice } from "@/components/hooks/useAuthSlice";
import { getCookie } from "cookies-next";
import ApiClient from "@/service/ApiService";
import { validateUsername } from "@/utils/validation";
import {
  FormData,
  Tag,
  Course,
  UserData,
  InstructorProfileData,
  UploadState,
  UploadResultType,
  VideoUploadResultType,
} from "@/types/EditInstructorProfile";

export const useInstructorProfile = () => {
  const router = useRouter();
  const { toast, success, error: showError } = useToast();
  const { updateUserData } = useAuthSlice();
  const apiClient = useMemo(() => new ApiClient(), []);

  const {
    control,
    handleSubmit: hookFormSubmit,
    setValue,
    watch,
    reset,
  } = useForm<FormData>();

  // State
  const [loading, setLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [userData, setUserData] = useState<UserData | null>(null);
  const [showAuthModal, setShowAuthModal] = useState(false);

  // Profile image state
  const [profileImage, setProfileImage] = useState<string>("");
  const [uploadState, setUploadState] = useState<UploadState>("idle");
  const [uploadResult, setUploadResult] = useState<UploadResultType | null>(
    null,
  );
  const [profileImageError, setProfileImageError] = useState("");
  const [fileSizeError, setFileSizeError] = useState("");

  // Video state
  const [videoUploadState, setVideoUploadState] = useState<UploadState>("idle");
  const [videoUploadResult, setVideoUploadResult] =
    useState<VideoUploadResultType | null>(null);

  // Tags state
  const [tags, setTags] = useState<Tag[]>([]);
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [selectedTagIds, setSelectedTagIds] = useState<string[]>([]);
  const [instructorTagTitles, setInstructorTagTitles] = useState<string[]>([]);

  // Courses state
  const [courses, setCourses] = useState<Course[]>([]);

  // Form state
  const [usernameState, setUsernameState] = useState("");

  // Load instructor data
  useEffect(() => {
    const checkInstructorStatus = async () => {
      try {
        setLoading(true);

        const response = await apiClient.get<any>("auth/me");
        const responseData = response?.data;

        if (responseData && responseData.status === "success") {
          if (!responseData.data.user.isInstructor) {
            router.push("/become-instructor");
            return;
          }

          const instructor = responseData.data.user.instructorID;
          if (instructor) {
            setProfileImage(instructor.imageUrl || "");
            setVideoUploadResult(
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
                const tagTitles = instructor.tagsID.map(
                  (tag: any) => tag.title,
                );
                setSelectedTags(tagTitles);
                setInstructorTagTitles([]);
              } else {
                setInstructorTagTitles(instructor.tagsID);
              }
            } else {
              setSelectedTags([]);
              setInstructorTagTitles([]);
            }

            // Load courses
            const coursesResponse = await apiClient.get<any>("courses", {
              instructorID: instructor._id,
              sort: "priority",
            });
            const coursesData = coursesResponse?.data;
            if (coursesData && coursesData.status === "success") {
              setCourses(coursesData.data.courses);
            }
          }

          setUserData(responseData.data.user);
          if (!responseData.data.user.phoneNumber) {
            setShowAuthModal(true);
          }
        }
      } catch (error) {
        console.error("Error checking instructor status:", error);
      } finally {
        setLoading(false);
      }
    };

    checkInstructorStatus();
  }, [router, reset, apiClient]);

  // Load tags
  useEffect(() => {
    const fetchTags = async () => {
      try {
        const response = await apiClient.get<any>("tags");
        const data = response?.data;

        if (
          data &&
          data.status === "success" &&
          Array.isArray(data.data.tags)
        ) {
          const instructorTags = data.data.tags.filter(
            (tag: Tag) => tag && tag.type === "instructor",
          );

          if (instructorTags && instructorTags.length > 0) {
            setTags(instructorTags as Tag[]);
          } else {
            setTags([]);
          }
        } else {
          const defaultTags = [
            { _id: "1", title: "مدرس", __v: 0 },
            { _id: "2", title: "برنامه نویسی", __v: 0 },
            { _id: "3", title: "طراحی", __v: 0 },
            { _id: "4", title: "دیجیتال مارکتینگ", __v: 0 },
            { _id: "5", title: "زبان", __v: 0 },
          ];
          setTags(defaultTags);
        }
      } catch (error) {
        const defaultTags = [
          { _id: "1", title: "مدرس", __v: 0 },
          { _id: "2", title: "برنامه نویسی", __v: 0 },
          { _id: "3", title: "طراحی", __v: 0 },
          { _id: "4", title: "دیجیتال مارکتینگ", __v: 0 },
          { _id: "5", title: "زبان", __v: 0 },
        ];
        setTags(defaultTags);
      }
    };

    fetchTags();
  }, [apiClient]);

  // Map instructor tag titles to selected tags
  useEffect(() => {
    if (
      instructorTagTitles.length > 0 &&
      tags.length > 0 &&
      selectedTags.length === 0
    ) {
      const tagTitles = instructorTagTitles
        .map((id) => {
          const found = tags.find((t) => t._id === id);
          return found ? found.title : undefined;
        })
        .filter(Boolean) as string[];
      setSelectedTags(tagTitles);
    }
  }, [instructorTagTitles, tags, selectedTags.length]);

  // Update selected tag IDs when tags change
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

  // Error handling functions
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleProfileImageError = (errorMessage: string) => {
    setProfileImageError(errorMessage);
    scrollToTop();
  };

  const clearProfileImageError = () => {
    setProfileImageError("");
    setFileSizeError("");
  };

  const clearVideoUploadError = () => {
    setVideoUploadState("idle");
    setVideoUploadResult(null);
  };

  const handleVideoUploadError = (errorMessage: string) => {
    setVideoUploadState("error");
    scrollToTop();
  };

  // Upload handlers
  const handleProfileImageUpload = (fileUrl: string) => {
    setProfileImage(fileUrl);
    setUploadState("complete");
    setUploadResult({
      fileUrl: fileUrl,
      timestamp: new Date().toISOString(),
      status: "success",
    });
    clearProfileImageError();
  };

  const handleProfileImageUploadStart = () => {
    setUploadState("uploading");
  };

  const handleVideoUpload = (fileUrl: string) => {
    setVideoUploadState("complete");
    setVideoUploadResult({
      fileUrl: fileUrl,
      timestamp: new Date().toISOString(),
      status: "success",
    });
  };

  const handleVideoUploadStart = () => {
    setVideoUploadState("uploading");
  };

  const handleVideoUploadFailure = (errorMessage: string) => {
    setVideoUploadState("error");
    setVideoUploadResult(null);
    handleVideoUploadError(errorMessage);
  };

  const handleClearProfileImage = () => {
    setProfileImage("");
    setUploadState("idle");
    setUploadResult(null);
    clearProfileImageError();
  };

  const handleClearVideoUpload = () => {
    setVideoUploadState("idle");
    setVideoUploadResult(null);
  };

  // Tag handlers
  const handleTagSelect = (tag: string) => {
    if (tag && !selectedTags.includes(tag)) {
      setSelectedTags((prev) => [...prev, tag]);
    }
  };

  const handleTagRemove = (tagToRemove: string) => {
    setSelectedTags((prev) => prev.filter((tag) => tag !== tagToRemove));
  };

  // Course handlers
  const handleCoursesReorder = (newCourses: Course[]) => {
    setCourses(newCourses);
  };

  // Check if any upload is in progress
  const isUploading =
    uploadState === "uploading" || videoUploadState === "uploading";

  // Form submission
  const onSubmit = async (data: FormData) => {
    // Prevent submission if uploads are in progress
    if (isUploading) {
      showError("لطفا تا تمام شدن آپلود فایل‌ها صبر کنید");
      return;
    }

    setIsSubmitting(true);

    try {
      // Validate username before submission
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

      if (!profileImage) {
        handleProfileImageError("لطفا تصویر پروفایل را آپلود کنید");
        setIsSubmitting(false);
        return;
      } else {
        clearProfileImageError();
      }

      if (!userData?.instructorID?._id) {
        showError("شناسه مدرس یافت نشد");
        setIsSubmitting(false);
        return;
      }

      const formData: InstructorProfileData = {
        username: data.username,
        expertise: data.expertise,
        bio: data.aboutme,
        imageUrl: profileImage || "",
        tagsID: selectedTagIds,
        video: videoUploadResult?.fileUrl || "",
      };

      const response = await apiClient.patch<any, InstructorProfileData>(
        `instructors/${userData.instructorID._id}`,
        formData,
      );

      const responseData = response?.data;

      if (!responseData || responseData.status !== "success") {
        throw new Error(responseData?.message || "خطا در ثبت اطلاعات");
      }

      // Update course priorities
      const updatePromises = courses.map((course) =>
        apiClient.patch<any, { priority: number }>(
          `courses/${course._id}`,
          {
            priority: course.priority,
          },
          {},
          false,
        ),
      );

      try {
        await Promise.all(updatePromises);
        success("اطلاعات پروفایل و اولویت دوره‌ها با موفقیت ثبت شد!");
        updateUserData({ instructorID: { imageUrl: profileImage } });

        localStorage.setItem("profile_last_update", Date.now().toString());

        // Force full page refresh after successful save
        window.location.href = "/dashboard/instructor?fromEdit=true";
      } catch (error) {
        console.error("Error updating course priorities:", error);
        showError(
          "اطلاعات پروفایل ثبت شد اما در ثبت اولویت دوره‌ها مشکلی پیش آمد.",
        );
      }
    } catch (error: unknown) {
      let errorMessage = "خطا در ثبت اطلاعات. لطفا دوباره تلاش کنید.";
      if (error instanceof Error) {
        if (error.name === "AbortError") {
          errorMessage = "درخواست به دلیل طولانی شدن زمان پاسخ لغو شد.";
        } else {
          errorMessage = error.message || errorMessage;
        }
      }
      showError(errorMessage);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleVerificationSuccess = async (token: string) => {
    setShowAuthModal(false);
    window.location.reload();
  };

  return {
    // Form
    control,
    handleSubmit: hookFormSubmit,
    watch,
    onSubmit,

    // State
    loading,
    isSubmitting,
    isUploading,
    userData,
    showAuthModal,
    setShowAuthModal,

    // Profile image
    profileImage,
    profileImageError,
    fileSizeError,
    uploadState,
    handleProfileImageUpload,
    handleProfileImageUploadStart,
    handleClearProfileImage,
    clearProfileImageError,

    // Video
    videoUploadState,
    videoUploadResult,
    handleVideoUpload,
    handleVideoUploadStart,
    handleVideoUploadFailure,
    handleClearVideoUpload,

    // Tags
    tags,
    selectedTags,
    handleTagSelect,
    handleTagRemove,

    // Courses
    courses,
    handleCoursesReorder,

    // Form state
    usernameState,
    setUsernameState,

    // Handlers
    handleVerificationSuccess,
    router,
  };
};
