import { createSlice, PayloadAction, createAsyncThunk } from "@reduxjs/toolkit";
import ApiClient from "@/service/ApiService";
import { User, AuthResponse } from "@/types/Auth";
import { getAuthToken, removeAuthToken } from "@/utils/cookies";

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isInstructor: boolean;
  loading: boolean;
  error: string | null;
  initialized: boolean;
}

const initialState: AuthState = {
  user: null,
  isAuthenticated: false,
  isInstructor: false,
  loading: false,
  error: null,
  initialized: false,
};

export const fetchUserProfile = createAsyncThunk(
  "auth/fetchUserProfile",
  async (_, { rejectWithValue }) => {
    try {
      const token = getAuthToken();

      if (!token) {
        throw new Error("No authentication token found");
      }

      const apiClient = new ApiClient();
      const response = await apiClient.get<AuthResponse>(
        "auth/me",
        {},
        {},
        false,
      );

      if (response?.data?.status === "success") {
        return response.data.data?.user;
      } else {
        throw new Error("Failed to fetch user profile");
      }
    } catch (error: any) {
      if (error.response?.status === 401) {
        removeAuthToken();
      }
      return rejectWithValue(
        error.response?.data?.message ||
          error.message ||
          "Failed to fetch user profile",
      );
    }
  },
);

export const checkAuthStatus = createAsyncThunk(
  "auth/checkAuthStatus",
  async (_, { dispatch, rejectWithValue }) => {
    try {
      const token = getAuthToken();

      if (!token) {
        return null;
      }

      const result = await dispatch(fetchUserProfile());
      if (fetchUserProfile.fulfilled.match(result)) {
        return result.payload;
      } else {
        throw new Error("Failed to verify authentication");
      }
    } catch (error: any) {
      return rejectWithValue(error.message || "Authentication check failed");
    }
  },
);

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setUser: (state, action: PayloadAction<User>) => {
      state.user = action.payload;
      state.isAuthenticated = true;
      state.isInstructor = !!action.payload.isInstructor;
      state.error = null;
      state.initialized = true;
    },

    clearUser: (state) => {
      state.user = null;
      state.isAuthenticated = false;
      state.isInstructor = false;
      state.error = null;
      state.initialized = true;
      removeAuthToken();
    },

    setAuthenticationStatus: (state, action: PayloadAction<boolean>) => {
      state.isAuthenticated = action.payload;
      if (!action.payload) {
        state.user = null;
        state.isInstructor = false;
      }
    },

    updateUser: (state, action: PayloadAction<Partial<User>>) => {
      if (state.user) {
        state.user = { ...state.user, ...action.payload };
        state.isInstructor = !!state.user.isInstructor;
      }
    },

    clearError: (state) => {
      state.error = null;
    },

    setInitialized: (state, action: PayloadAction<boolean>) => {
      state.initialized = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchUserProfile.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchUserProfile.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload || null;
        state.isAuthenticated = !!action.payload;
        state.isInstructor = !!action.payload?.isInstructor;
        state.error = null;
        state.initialized = true;
      })
      .addCase(fetchUserProfile.rejected, (state, action) => {
        state.loading = false;
        state.user = null;
        state.isAuthenticated = false;
        state.isInstructor = false;
        state.error = action.payload as string;
        state.initialized = true;
      })

      // حالات مربوط به checkAuthStatus
      .addCase(checkAuthStatus.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(checkAuthStatus.fulfilled, (state, action) => {
        state.loading = false;
        state.initialized = true;

        if (action.payload) {
          state.user = action.payload;
          state.isAuthenticated = true;
          state.isInstructor = !!action.payload.isInstructor;
        } else {
          state.user = null;
          state.isAuthenticated = false;
          state.isInstructor = false;
        }
        state.error = null;
      })
      .addCase(checkAuthStatus.rejected, (state, action) => {
        state.loading = false;
        state.user = null;
        state.isAuthenticated = false;
        state.isInstructor = false;
        state.error = action.payload as string;
        state.initialized = true;
      });
  },
});

export const {
  setUser,
  clearUser,
  setAuthenticationStatus,
  updateUser,
  clearError,
  setInitialized,
} = authSlice.actions;

export default authSlice;
