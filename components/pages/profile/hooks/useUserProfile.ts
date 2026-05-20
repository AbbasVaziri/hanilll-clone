import { useState, useEffect } from "react";
import { UserData } from "@/components/pages/profile/types/user";
import ApiClient from "@/service/ApiService";
import { useToast } from "@/components/hooks/useToast";
import { useAuthSlice } from "@/components/hooks/useAuthSlice";
import { useRouter } from "next/navigation";

const apiClient = new ApiClient();

export const useUserProfile = () => {
  const [userData, setUserData] = useState<UserData>({
    imageUrl: "",
    userName: "",
    name: "",
    lastName: "",
    phoneNumber: "",
    email: "",
    city: "",
    nationalCode: "",
    dateOfBirth: 0,
    education: "",
    province: "",
    gender: "",
    maritalStatus: "",
    numberOfChildren: 0,
    referrerIdentificationCode: "",
  });

  const [initialUserData, setInitialUserData] = useState<UserData>({
    imageUrl: "",
    userName: "",
    name: "",
    lastName: "",
    phoneNumber: "",
    email: "",
    city: "",
    nationalCode: "",
    dateOfBirth: 0,
    education: "",
    province: "",
    gender: "",
    maritalStatus: "",
    numberOfChildren: 0,
    referrerIdentificationCode: "",
  });

  const [loading, setLoading] = useState(true);
  const [userId, setUserId] = useState("");
  const [isSaving, setIsSaving] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);
  const [saveSuccess, setSaveSuccess] = useState(false);

  const { error, success } = useToast();
  const { updateUserData } = useAuthSlice();
  const router = useRouter();

  // Extract user data processing to a separate function
  const processUserData = (user: any) => {
    const userDataFromServer = {
      imageUrl: user.imageUrl || "",
      userName: user.userName || "",
      name: user.name || "",
      lastName: user.lastName || "",
      phoneNumber: user.phoneNumber || "",
      email: user.email || "",
      city: user.city || "",
      nationalCode: user.nationalCode || "",
      dateOfBirth: user.dateOfBirth || 0,
      education: user.education || "",
      province: user.province || "",
      gender: user.gender === 0 || user.gender === 1 ? user.gender : "",
      maritalStatus:
        user.maritalStatus === 0 || user.maritalStatus === 1
          ? user.maritalStatus
          : "",
      numberOfChildren: user.numberOfChildren || 0,
      referrerIdentificationCode: user.referrerIdentificationCode || "",
    };

    setUserData(userDataFromServer);
    setInitialUserData(userDataFromServer);

    return userDataFromServer;
  };

  const fetchUserData = async () => {
    try {
      setLoading(true);

      const response = await apiClient.get<{
        status: string;
        data?: { user: any };
        message?: string;
      }>("auth/me");

      if (response?.data?.status === "success" && response.data.data?.user) {
        const userId = response.data.data.user._id;
        setUserId(userId);
        return processUserData(response.data.data.user);
      }
    } catch (error) {
      console.error("Error fetching user data:", error);
    } finally {
      setLoading(false);
    }
  };

  const updateUserProfile = async (updatedData: Partial<UserData>) => {
    setSaveError(null);
    setSaveSuccess(false);
    setIsSaving(true);

    try {
      if (!userId) {
        setSaveError("خطا در شناسایی کاربر");
        error("خطا در شناسایی کاربر");
        return;
      }

      // Create an object with only the fields that have changed
      const changedFields: Partial<UserData> = {};

      // Compare each field with initial values and only include changed ones
      Object.keys(updatedData).forEach((key) => {
        const typedKey = key as keyof UserData;
        if (updatedData[typedKey] !== initialUserData[typedKey]) {
          (changedFields as any)[typedKey] = updatedData[typedKey];
        }
      });

      // If no fields have changed, don't send the request
      if (Object.keys(changedFields).length === 0) {
        setSaveError("هیچ تغییری اعمال نشده است");
        error("هیچ تغییری اعمال نشده است");
        return;
      }

      const response = await apiClient.patch<
        { status: string; message?: string },
        typeof changedFields
      >(`users/${userId}`, changedFields, {}, undefined, false);

      if (response?.data?.status === "success") {
        setSaveSuccess(true);
        success("اطلاعات کاربری با موفقیت ذخیره شد");
        updateUserData({ imageUrl: updatedData.imageUrl || userData.imageUrl });
        // Update initial values with the new data
        setInitialUserData({ ...userData, ...updatedData });

        localStorage.setItem("profile_last_update", Date.now().toString());
        // Navigate to dashboard and refresh
        window.location.href = "/dashboard/student";
      } else {
        setSaveError(response?.data?.message || "خطا در ذخیره اطلاعات");
        error(response?.data?.message || "خطا در ذخیره اطلاعات");
      }
    } catch (error: any) {
      console.error("Error updating user data:", error);

      // Handle different types of errors
      if (error.response?.status === 401) {
        setSaveError("لطفا مجددا وارد سیستم شوید");
        error("لطفا مجددا وارد سیستم شوید");
      } else if (error.response?.data?.message) {
        setSaveError(error.response.data.message);
        error(error.response.data.message);
      } else if (error.message) {
        setSaveError(error.message);
        error(error.message);
      } else {
        setSaveError("خطا در ذخیره اطلاعات. لطفا مجددا تلاش کنید");
        error("خطا در ذخیره اطلاعات. لطفا مجددا تلاش کنید");
      }
    } finally {
      setIsSaving(false);
    }
  };

  const handleVerificationSuccess = async () => {
    try {
      const response = await apiClient.get<{
        status: string;
        data?: { user: any };
        message?: string;
      }>("auth/me");

      if (response?.data?.status === "success" && response.data.data?.user) {
        const userId = response.data.data.user._id;
        setUserId(userId);
        processUserData(response.data.data.user);
      }
    } catch (error) {
      console.error("API Error:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUserData();
  }, []);

  return {
    userData,
    setUserData,
    initialUserData,
    loading,
    userId,
    isSaving,
    saveError,
    saveSuccess,
    updateUserProfile,
    handleVerificationSuccess,
    fetchUserData,
  };
};
