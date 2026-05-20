"use client";
import { FieldErrors, useForm } from "react-hook-form";
import { useState, useRef, useEffect } from "react";
import { useMetadata } from "@/providers/MetadataProvider";
import ButtonForm from "@/components/reusableComponents/Button";
import ArrowRight from "@/components/icons/ArrowRight";
import Link from "next/link";
import PhoneVerificationInstructor from "@/components/Auth/PhoneVerificationInstructor";
import { useToast } from "@/components/hooks/useToast";
import ProtectedRoute from "@/components/Auth/ProtectedRoute";

import { FormData, ChunkedFileUploadRefType } from "./types";

import { useTagSelection } from "./hooks/useTagSelection";
import { useProfileImageUpload } from "./hooks/useProfileImageUpload";
import { useVideoUpload } from "./hooks/useVideoUpload";
import { useInstructorStatus } from "./hooks/useInstructorStatus";
import { useUsernameValidation } from "./hooks/useUsernameValidation";

import { TagSelector } from "./components/TagSelector";
import { SelectedTagsDisplay } from "./components/SelectedTagsDisplay";
import { InstructorSuccessModal } from "./components/InstructorSuccessModal";
import { ProfileImageSection } from "./components/ProfileImageSection";
import { VideoUploadSection } from "./components/VideoUploadSection";
import { FormFields } from "./components/FormFields";

import { submitInstructorForm } from "./utils/formSubmit";

const Page = () => {
  const { setMetadata, resetMetadata } = useMetadata();
  useEffect(() => {
    setMetadata("مربی شو | هانیل", "ثبت‌‌نام به عنوان مربی در پلتفرم هانیل");
    return () => {
      resetMetadata();
    };
  }, [setMetadata, resetMetadata]);

  const { control, handleSubmit } = useForm<FormData>();
  const { success, error } = useToast();

  const {
    userData,
    showAuthModal,
    setShowAuthModal,
    handleVerificationSuccess,
  } = useInstructorStatus();

  const {
    selectedTags,
    selectedTagIds,
    tagOptions,
    isDropdownVisible,
    setIsDropdownVisible,
    tagDropdownRef,
    handleTagSelection,
    removeTag,
  } = useTagSelection();

  const {
    profileImage,
    uploadState,
    profileImageError,
    fileSizeError,
    handleProfileImageError,
    clearProfileImageError,
    handleProfileImageUpload,
    resetProfileImage,
    handleUploadError,
  } = useProfileImageUpload();

  const {
    coverImage,
    videoUploadState,
    videoUploadResult,
    isVideoUploading,
    setIsVideoUploading,
    handleVideoChange,
  } = useVideoUpload();

  const {
    isChecking: isCheckingUsername,
    usernameError,
    isUsernameAvailable,
    checkUsernameAvailability,
  } = useUsernameValidation();

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const chunkedFileUploadRef = useRef<ChunkedFileUploadRefType>(null);
  const profileImageSectionRef = useRef<HTMLDivElement>(null);

  const handleEditPictureClick = () => {
    const fileInput = document.querySelector(
      '.chunked-file-upload input[type="file"]',
    );
    if (fileInput) {
      (fileInput as HTMLInputElement).click();
    } else if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  const handleUsernameBlur = (username: string) => {
    checkUsernameAvailability(username);
  };

  useEffect(() => {
    if (!profileImageError && !fileSizeError) return;
    const el = profileImageSectionRef.current;
    if (!el) return;

    requestAnimationFrame(() => {
      el.scrollIntoView({ behavior: "smooth", block: "center" });
      el.focus({ preventScroll: true });
    });
  }, [profileImageError, fileSizeError]);

  const getFirstErrorPath = (errors: FieldErrors<FormData>): string | null => {
    const stack: Array<{ path: string; value: unknown }> = Object.entries(
      errors,
    ).map(([key, value]) => ({ path: key, value }));

    while (stack.length) {
      const current = stack.shift();
      if (!current) continue;

      const maybeError = current.value as
        | { message?: unknown; type?: unknown }
        | undefined;

      // Leaf error object in RHF typically has `type`/`message`
      if (
        maybeError &&
        typeof maybeError === "object" &&
        ("type" in maybeError || "message" in maybeError)
      ) {
        return current.path;
      }

      if (current.value && typeof current.value === "object") {
        for (const [k, v] of Object.entries(current.value as object)) {
          stack.push({ path: `${current.path}.${k}`, value: v });
        }
      }
    }

    return null;
  };

  const scrollToFieldByName = (name: string) => {
    // Try exact match first; fallback to escaped selector.
    const el =
      (document.querySelector(`[name="${name}"]`) as
        | HTMLElement
        | null
        | undefined) ??
      (document.querySelector(
        `[name="${CSS?.escape ? CSS.escape(name) : name}"]`,
      ) as HTMLElement | null | undefined);

    if (!el) return;

    // Wait a tick so RHF renders error UI before scrolling.
    requestAnimationFrame(() => {
      el.scrollIntoView({ behavior: "smooth", block: "center" });
      if ("focus" in el) {
        (el as HTMLElement).focus({ preventScroll: true });
      }
    });
  };

  const onInvalid = (errors: FieldErrors<FormData>) => {
    const firstPath = getFirstErrorPath(errors);
    if (!firstPath) return;

    // For nested fields, try the full path then the last segment as fallback
    scrollToFieldByName(firstPath);
    const lastSegment = firstPath.split(".").pop();
    if (lastSegment && lastSegment !== firstPath) {
      scrollToFieldByName(lastSegment);
    }
  };

  const onSubmit = async (data: FormData) => {
    if (isUsernameAvailable === false) {
      error(usernameError || "نام کاربری قبلاً استفاده شده است");
      return;
    }

    setIsSubmitting(true);

    const result = await submitInstructorForm({
      data,
      profileImage,
      selectedTagIds,
      videoUploadResult,
      coverImage,
      videoUploadState,
      isVideoUploading,
      onError: error,
      onSuccess: success,
      onProfileImageError: handleProfileImageError,
      clearProfileImageError,
    });

    if (result) {
      setShowSuccessModal(true);
    }

    setIsSubmitting(false);
  };

  return (
    <ProtectedRoute>
      <div className="bg-background">
        <PhoneVerificationInstructor
          isOpen={showAuthModal}
          onClose={() => setShowAuthModal(false)}
          onSuccess={handleVerificationSuccess}
          initialPhone={userData?.phoneNumber || ""}
          preventCloseWithoutVerification={true}
        />
        <div className="max-w-[950px] mx-auto">
          <section className="mx-6 py-3 flex justify-between items-center text-sm">
            <Link href="/dashboard/student">
              <div className="cursor-pointer flex items-center gap-2 text-Generic-Black hover:text-gray-700 transition duration-200 ease-in-out">
                <ArrowRight />
                تکمیل اطلاعات پروفایل تدریس
              </div>
            </Link>
          </section>

          <div className="rounded-t-4xl lg:rounded-4xl bg-white px-6 lg:px-[219px] py-[63px]">
            <form
              className="space-y-6"
              onSubmit={handleSubmit(onSubmit, onInvalid)}
            >
              <div ref={profileImageSectionRef} tabIndex={-1}>
                <ProfileImageSection
                  profileImage={profileImage}
                  uploadState={uploadState}
                  profileImageError={profileImageError}
                  fileSizeError={fileSizeError}
                  onUploadComplete={handleProfileImageUpload}
                  onReset={resetProfileImage}
                  onError={handleUploadError}
                  onEditClick={handleEditPictureClick}
                  chunkedFileUploadRef={chunkedFileUploadRef}
                  fileInputRef={fileInputRef}
                />
              </div>

              <FormFields
                control={control}
                onUsernameBlur={handleUsernameBlur}
                usernameError={usernameError}
                isCheckingUsername={isCheckingUsername}
                isUsernameAvailable={isUsernameAvailable}
              />

              <VideoUploadSection
                videoUploadState={videoUploadState}
                videoUploadResult={videoUploadResult}
                onVideoChange={handleVideoChange}
                setIsLoading={setIsVideoUploading}
              />

              <div>
                <label className="block font-medium text-sm text-gray-700 mb-1">
                  برچسب‌(اختیاری)
                </label>
                <TagSelector
                  isDropdownVisible={isDropdownVisible}
                  setIsDropdownVisible={setIsDropdownVisible}
                  tagOptions={tagOptions}
                  selectedTags={selectedTags}
                  onSelect={handleTagSelection}
                  tagDropdownRef={tagDropdownRef}
                />

                <SelectedTagsDisplay
                  selectedTags={selectedTags}
                  onRemove={removeTag}
                />
              </div>

              <div className="w-full mt-10 mb-[51px] lg:mb-0">
                <ButtonForm
                  buttonType="submit"
                  text={
                    isSubmitting
                      ? "در حال ثبت..."
                      : isVideoUploading ||
                          (coverImage && videoUploadState !== "complete")
                        ? "در انتظار آپلود ویدیو..."
                        : "ثبت درخواست"
                  }
                  className="w-full"
                  disabled={
                    isSubmitting ||
                    isVideoUploading ||
                    (!!coverImage && videoUploadState !== "complete")
                  }
                />
              </div>
            </form>
          </div>
        </div>

        <InstructorSuccessModal
          isOpen={showSuccessModal}
          onClose={() => setShowSuccessModal(false)}
        />
      </div>
    </ProtectedRoute>
  );
};

export default Page;
