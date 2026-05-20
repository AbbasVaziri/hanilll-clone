import { useState, useCallback } from "react";
import ApiClient from "@/service/ApiService";
import { useAuthSlice } from "@/components/hooks/useAuthSlice";
import { setAuthToken } from "@/utils/cookies";
import { useRouter } from "next/navigation";
import {
  AuthResponse,
  UserProfileResponse,
  OTPRequest,
  OTPVerifyRequest,
  ProfileUpdateRequest,
  User,
} from "@/types/Auth";
import { ERROR_MESSAGES } from "@/constants/auth";

const apiClient = new ApiClient();

export const useAuthFlow = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const { setUserData: setReduxUser, refreshAuth } = useAuthSlice();
  const router = useRouter();

  const sendOTP = useCallback(async (phoneNumber: string): Promise<boolean> => {
    setLoading(true);
    setError("");

    try {
      const response = await apiClient.post<AuthResponse, OTPRequest>(
        "auth/send-otp",
        { phoneNumber },
      );

      if (response?.data?.status === "success") {
        return true;
      }
      // else {
      //   setError(response?.data?.message || ERROR_MESSAGES.OTP_SEND_ERROR);
      //   return false;
      // }
      return false;
    } catch (error: any) {
      // setError("");
      console.error("API Error:", error);
      return false;
    } finally {
      setLoading(false);
    }
  }, []);

  const verifyOTP = useCallback(
    async (phoneNumber: string, otp: number): Promise<string | null> => {
      setLoading(true);
      setError("");

      try {
        const response = await apiClient.post<AuthResponse, OTPVerifyRequest>(
          "auth/verify-otp",
          { phoneNumber, otp },
        );

        if (response?.data?.status === "success") {
          const token = response.data.token;
          if (token) {
            return token;
          }
          // else {
          //   setError(ERROR_MESSAGES.TOKEN_NOT_RECEIVED);
          //   return null;
          // }
          return null;
        }
        // else {
        //   setError(response?.data?.message || ERROR_MESSAGES.OTP_INVALID);
        //   return null;
        // }
        return null;
      } catch (error: any) {
        // setError("");
        console.error("API Error:", error);
        return null;
      } finally {
        setLoading(false);
      }
    },
    [],
  );

  const checkUserProfile = useCallback(
    async (token: string): Promise<{ needsProfile: boolean; user?: User }> => {
      try {
        apiClient.setAccessToken(token);

        const response = await apiClient.get<UserProfileResponse>("auth/me");
        const data = response?.data;

        if (data && data.status === "success") {
          const user = data.data?.user;
          if (user) {
            const phoneIsName = user.phoneNumber === user.name;
            const phoneIsLastName = user.phoneNumber === user.lastName;

            if (
              phoneIsName ||
              phoneIsLastName ||
              !user.name ||
              !user.lastName
            ) {
              return { needsProfile: true, user };
            } else {
              return { needsProfile: false, user };
            }
          }
          // else {
          //   setError(ERROR_MESSAGES.USER_INFO_NOT_RECEIVED);
          //   return { needsProfile: false };
          // }
          return { needsProfile: false };
        }
        // else {
        //   setError(data?.message || ERROR_MESSAGES.USER_INFO_ERROR);
        //   return { needsProfile: false };
        // }
        return { needsProfile: false };
      } catch (error: any) {
        // setError("");
        console.error("API Error:", error);
        return { needsProfile: false };
      }
    },
    [],
  );

  const updateProfile = useCallback(
    async (
      userId: string,
      profileData: ProfileUpdateRequest,
      token: string,
    ): Promise<{ success: boolean; error?: string }> => {
      setLoading(true);
      setError("");

      try {
        const response = await apiClient.patch<
          AuthResponse,
          ProfileUpdateRequest
        >(`users/${userId}`, profileData, {}, true);

        const data = response?.data;

        if (data && data.status === "success") {
          return { success: true };
        }
        // else {
        //   const errorMessage =
        //     data?.message || ERROR_MESSAGES.PROFILE_UPDATE_ERROR;
        //   setError(errorMessage);
        //   return { success: false, error: errorMessage };
        // }
        const errorMessage =
          data?.message || ERROR_MESSAGES.PROFILE_UPDATE_ERROR;
        return { success: false, error: errorMessage };
      } catch (error: any) {
        const errorMessage =
          error.message || ERROR_MESSAGES.PROFILE_UPDATE_ERROR;
        // setError(errorMessage);
        console.error("API Error:", error);
        return { success: false, error: errorMessage };
      } finally {
        setLoading(false);
      }
    },
    [],
  );

  const completeAuth = useCallback(
    (user: User, token: string, redirectUrl: string) => {
      setAuthToken(token);
      setReduxUser(user);
      refreshAuth();
      setTimeout(() => {
        router.push(decodeURIComponent(redirectUrl));
      }, 100);
    },
    [setReduxUser, refreshAuth, router],
  );

  return {
    loading,
    error,
    setError,
    sendOTP,
    verifyOTP,
    checkUserProfile,
    updateProfile,
    completeAuth,
  };
};
