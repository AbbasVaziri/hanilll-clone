"use client";

import { NextPage } from "next";
import { Control, FieldValues } from "react-hook-form";
import { FormInput } from "@/components/reusableComponents/Input";
import ButtonForm from "@/components/reusableComponents/Button";
import ArrowRight from "@/components/icons/ArrowRight";
import PhoneVerificationInstructor from "@/components/Auth/PhoneVerificationInstructor";
import TextareaForm from "@/components/reusableComponents/Textarea";

// Refactored components
import ProfileImageUploader from "./EditInstructorProfile/ProfileImageUploader";
import VideoUploader from "./EditInstructorProfile/VideoUploader";
import TagSelector from "./EditInstructorProfile/TagSelector";
import CoursesPriorityList from "./EditInstructorProfile/CoursesPriorityList";

// Custom hook
import { useInstructorProfile } from "@/components/hooks/useInstructorProfile";
import { ErrorType } from "@/types/EditInstructorProfile";
import { validateUsername } from "@/utils/validation";
import { useUsernameValidation } from "@/components/BecomeInstructor/hooks/useUsernameValidation";
import { useRef, useEffect, useMemo } from "react";
import { useToast } from "@/components/hooks/useToast";
import ApiClient from "@/service/ApiService";
function asControlFieldValues<T extends FieldValues>(
  control: Control<T>,
): Control<FieldValues> {
  return control as unknown as Control<FieldValues>;
}

const Page: NextPage = () => {
  const {
    control,
    handleSubmit: hookFormSubmit,
    onSubmit,

    isSubmitting,
    userData,
    showAuthModal,
    setShowAuthModal,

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
  } = useInstructorProfile();

  const { error: showError } = useToast();
  const apiClient = useMemo(() => new ApiClient(), []);

  const {
    isChecking: isCheckingUsername,
    usernameError,
    isUsernameAvailable,
    checkUsernameAvailability,
  } = useUsernameValidation();

  const originalUsernameRef = useRef<string>("");

  useEffect(() => {
    if (userData?.instructorID?.username) {
      originalUsernameRef.current = userData.instructorID.username;
    }
  }, [userData]);

  const handleUsernameBlur = (e: React.FocusEvent<HTMLDivElement>) => {
    const input = e.target as HTMLInputElement;
    if (input.name === "username") {
      const newUsername = input.value.trim();
      if (newUsername && newUsername !== originalUsernameRef.current) {
        checkUsernameAvailability(newUsername);
      }
    }
  };

  const checkUsernameDirectly = async (username: string): Promise<boolean> => {
    try {
      const response = await apiClient.get<{
        status: string;
        data?: {
          userName: string;
          isUnique: boolean;
          message: string;
        };
      }>(`users/check-username?userName=${encodeURIComponent(username)}`);

      if (response?.data?.status === "success") {
        const { isUnique } = response.data.data || {};
        return isUnique === true;
      }
      return false;
    } catch (_error) {
      return false;
    }
  };

  const handleSubmit = async (data: any) => {
    const newUsername = data.username?.trim();
    const originalUsername = originalUsernameRef.current;

    if (newUsername && newUsername !== originalUsername) {
      if (isUsernameAvailable === false) {
        showError(usernameError);
        return;
      }

      if (isUsernameAvailable === null) {
        const isAvailable = await checkUsernameDirectly(newUsername);
        if (!isAvailable) {
          return;
        }
        checkUsernameAvailability(newUsername);
      }
    }

    onSubmit(data);
  };

  // Disable submit until uploads reach 100%
  const submitDisabled =
    isSubmitting ||
    (typeof uploadState !== "undefined" &&
      uploadState !== "idle" &&
      uploadState !== "complete") ||
    (videoUploadState !== "idle" && videoUploadState !== "complete");

  const handleProfileImageError = (
    errorType: ErrorType,
    _errorMessage: string,
  ) => {
    if (errorType === "size") {
      // Show file size error immediately
      clearProfileImageError();
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else if (errorType === "network") {
      clearProfileImageError();
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else if (errorType === "type") {
      clearProfileImageError();
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      clearProfileImageError();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  // Removed page-level loading screen to always render content

  return (
    <div className="bg-background lg:w-full">
      <PhoneVerificationInstructor
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
        onSuccess={handleVerificationSuccess}
        initialPhone={userData?.phoneNumber || ""}
        preventCloseWithoutVerification={true}
      />
      <div className="max-w-[950px] mx-auto lg:max-w-full">
        <div className="flex justify-start items-center gap-2 p-4 lg:hidden">
          <button onClick={() => router.push("/dashboard/instructor")}>
            <ArrowRight />
          </button>
          <p className="text-sm font-medium">ویرایش اطلاعات پروفایل تدریس</p>
        </div>

        <div className="rounded-t-4xl lg:rounded-4xl bg-white px-6  py-[63px]">
          <ProfileImageUploader
            profileImage={profileImage}
            profileImageError={profileImageError}
            fileSizeError={fileSizeError}
            onUploadComplete={handleProfileImageUpload}
            onUploadStart={handleProfileImageUploadStart}
            onError={handleProfileImageError}
            onClearImage={handleClearProfileImage}
            onClearErrors={clearProfileImageError}
          />

          <form
            className="space-y-6 max-w-[488px] mx-auto"
            onSubmit={hookFormSubmit(handleSubmit)}
          >
            {/* Error messages with better styling - positioned above username for mobile */}
            {(profileImageError || fileSizeError) && (
              <div className="">
                {profileImageError && (
                  <p className="text-sm text-red-600 mb-1">
                    {profileImageError}
                  </p>
                )}
                {fileSizeError && (
                  <p className="text-sm text-red-600">{fileSizeError}</p>
                )}
              </div>
            )}

            <div onBlur={handleUsernameBlur}>
              <label className="block font-medium text-sm text-gray-700 ">
                نام کاربری
              </label>
              <FormInput
                label=""
                type="username"
                isLength={true}
                placeholder="نام کاربری"
                inputProps={{
                  control: asControlFieldValues(control),
                  name: "username",
                  defaultValue: "",
                  rules: {
                    validate: (value: string) => {
                      const validation = validateUsername(value);
                      return validation.isValid || validation.error;
                    },
                  },
                }}
                onChange={(e) => setUsernameState(e.target.value)}
              />
              <div className="h-6 mt-1">
                {usernameError && (
                  <p className="text-sm text-red-500">{usernameError}</p>
                )}
                {isUsernameAvailable === true && !isCheckingUsername && (
                  <p className="text-sm text-green-500">
                    نام کاربری در دسترس است
                  </p>
                )}
              </div>
              <div className="text-left mt-1 text-sm text-gray-500">
                hanil.life/
                <span className="text-black">
                  {usernameState || "username"}
                </span>
              </div>
            </div>

            <div className="">
              <label className="block font-medium text-sm text-gray-700 ">
                تخصص
              </label>
              <FormInput
                label=""
                isLength={true}
                placeholder="تخصص"
                inputProps={{
                  control: asControlFieldValues(control),
                  name: "expertise",
                  defaultValue: "",
                }}
              />
            </div>

            <div className="space-y-2">
              <label className="block font-medium text-sm text-gray-700 ">
                روایت من
              </label>
              <TextareaForm
                label=""
                isLength={true}
                placeholder="روایت در این قسمت داستان خودتان را به صورت جذاب و خلاقانه بنویسید..."
                maxLength={1000}
                inputProps={{
                  control: asControlFieldValues(control),
                  name: "aboutme",
                  defaultValue: "",
                }}
                className="min-h-[130px] max-h-[200px] w-full border border-Neutral-6 rounded-md px-3 py-3"
              />
            </div>

            <VideoUploader
              videoUploadState={videoUploadState}
              videoUploadResult={videoUploadResult}
              onUploadComplete={handleVideoUpload}
              onUploadStart={handleVideoUploadStart}
              onUploadFailure={handleVideoUploadFailure}
              onClearUpload={handleClearVideoUpload}
            />

            <TagSelector
              tags={tags}
              selectedTags={selectedTags}
              onTagSelect={handleTagSelect}
              onTagRemove={handleTagRemove}
            />

            <CoursesPriorityList
              courses={courses}
              onCoursesReorder={handleCoursesReorder}
            />

            <div className="w-full mt-10">
              <ButtonForm
                buttonType="submit"
                text={
                  isSubmitting
                    ? "در حال ثبت..."
                    : (typeof uploadState !== "undefined" &&
                          uploadState === "uploading") ||
                        videoUploadState === "uploading"
                      ? "در حال آپلود..."
                      : " ثبت تغییرات"
                }
                className="w-full"
                disabled={submitDisabled}
              />
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Page;
