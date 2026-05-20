import { useState } from "react";
import ApiClient from "@/service/ApiService";

const apiClient = new ApiClient();

interface UsernameCheckResponse {
  status: string;
  data?: {
    userName: string;
    isUnique: boolean;
    message: string;
  };
}

export const useUsernameValidation = () => {
  const [isChecking, setIsChecking] = useState(false);
  const [usernameError, setUsernameError] = useState<string>("");
  const [isUsernameAvailable, setIsUsernameAvailable] = useState<
    boolean | null
  >(null);

  const checkUsernameAvailability = async (username: string) => {
    if (!username || username.trim() === "") {
      setUsernameError("");
      setIsUsernameAvailable(null);
      return;
    }

    // Validate format first
    const usernamePattern = /^[a-zA-Z0-9._]+$/;
    if (!usernamePattern.test(username)) {
      setUsernameError(
        "نام کاربری فقط می‌تواند شامل حروف انگلیسی، اعداد و نقطه باشد",
      );
      setIsUsernameAvailable(false);
      return;
    }

    try {
      setIsChecking(true);
      setUsernameError("");

      const response = await apiClient.get<UsernameCheckResponse>(
        `users/check-username?userName=${encodeURIComponent(username)}`,
      );

      if (response?.data?.status === "success") {
        const { isUnique, message } = response.data.data || {};

        if (isUnique) {
          setUsernameError("");
          setIsUsernameAvailable(true);
        } else {
          setUsernameError(message || "نام کاربری قبلاً استفاده شده است");
          setIsUsernameAvailable(false);
        }
      }
      // else {
      //   setUsernameError("خطا در بررسی نام کاربری");
      //   setIsUsernameAvailable(false);
      // }
    } catch (error) {
      // setUsernameError("خطا در بررسی نام کاربری");
      setIsUsernameAvailable(false);
    } finally {
      setIsChecking(false);
    }
  };

  const clearUsernameValidation = () => {
    setUsernameError("");
    setIsUsernameAvailable(null);
  };

  return {
    isChecking,
    usernameError,
    isUsernameAvailable,
    checkUsernameAvailability,
    clearUsernameValidation,
  };
};
