import { getCookie } from "cookies-next";
import { validateUsername } from "@/utils/validation";
import ApiClient from "@/service/ApiService";
import { FormData } from "../types";

const apiClient = new ApiClient();

interface SubmitInstructorFormParams {
  data: FormData;
  profileImage: string;
  selectedTagIds: string[];
  videoUploadResult: { fileUrl: string } | null;
  coverImage: File | null;
  videoUploadState: string;
  isVideoUploading: boolean;
  onError: (message: string) => void;
  onSuccess: (message: string) => void;
  onProfileImageError: (message: string) => void;
  clearProfileImageError: () => void;
}

export const submitInstructorForm = async ({
  data,
  profileImage,
  selectedTagIds,
  videoUploadResult,
  coverImage,
  videoUploadState,
  isVideoUploading,
  onError,
  onSuccess,
  onProfileImageError,
  clearProfileImageError,
}: SubmitInstructorFormParams): Promise<boolean> => {
  try {
    if (isVideoUploading || (coverImage && videoUploadState !== "complete")) {
      onError("لطفا تا اتمام آپلود ویدیو صبر کنید");
      return false;
    }

    const usernameValidation = validateUsername(data.username);
    if (!usernameValidation.isValid) {
      onError(usernameValidation.error || "نام کاربری نامعتبر است");
      return false;
    }

    const authToken = getCookie("auth_token");

    if (!authToken) {
      onError("خطا در احراز هویت. لطفا دوباره وارد شوید.");
      return false;
    }

    if (!profileImage) {
      onProfileImageError("لطفا تصویر پروفایل را آپلود کنید");
      return false;
    } else {
      clearProfileImageError();
    }

    const formData = {
      username: data.username,
      expertise: data.expertise,
      bio: data.aboutme,
      imageUrl: profileImage || "",
      tagsID: selectedTagIds,
      video: videoUploadResult?.fileUrl || "",
    };

    const response = await apiClient.post<
      { status: string; message?: string },
      typeof formData
    >("instructors", formData, {
      Authorization: `Bearer ${authToken}`,
    });

    if (response?.data?.status === "success") {
      onSuccess("اطلاعات پروفایل با موفقیت ثبت شد!");
      return true;
    }
    // else {
    //   throw new Error(response?.data?.message || "خطا در ثبت اطلاعات");
    // }
    return false;
  } catch (err: unknown) {
    // let errorMessage = "خطا در ثبت اطلاعات. لطفا دوباره تلاش کنید.";
    // if (err instanceof Error) {
    //   errorMessage = err.message || errorMessage;
    // }
    // onError(errorMessage);
    return false;
  }
};
