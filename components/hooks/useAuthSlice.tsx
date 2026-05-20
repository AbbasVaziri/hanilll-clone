"use client";

import { useSelector, useDispatch } from "react-redux";
import { RootState, AppDispatch } from "@/store/store";
import {
  checkAuthStatus,
  fetchUserProfile,
  clearUser,
  setUser,
  clearError,
  updateUser,
} from "@/store/authSlice";
import { getAuthToken } from "@/utils/cookies";

export const useAuthSlice = () => {
  const dispatch = useDispatch<AppDispatch>();

  const { user, isAuthenticated, isInstructor, loading, error } = useSelector(
    (state: RootState) => state.auth,
  );

  const authActions = {
    refreshAuth: () => {
      dispatch(checkAuthStatus());
    },

    refreshUserProfile: () => {
      dispatch(fetchUserProfile());
    },

    logout: () => {
      dispatch(clearUser());
    },

    setUserData: (userData: any) => {
      dispatch(setUser(userData));
    },
    clearAuthError: () => {
      dispatch(clearError());
    },

    updateUserData: (userData: any) => {
      dispatch(updateUser(userData));
    },
  };

  return {
    user,
    isAuthenticated,
    isInstructor,
    loading,
    error,

    ...authActions,

    hasToken: !!getAuthToken(),
    isGuest: !isAuthenticated,
  };
};
