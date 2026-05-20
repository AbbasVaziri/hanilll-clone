import { createSlice, PayloadAction, createAsyncThunk } from "@reduxjs/toolkit";
import ApiClient from "@/service/ApiService";

interface Category {
  _id: string;
  title: string;
  slug?: string;
  description?: string;
}

interface CategoryState {
  categories: Category[];
  loading: boolean;
  error: string | null;
}

const initialState: CategoryState = {
  categories: [],
  loading: false,
  error: null,
};

export const fetchCategories = createAsyncThunk(
  "category/fetchCategories",
  async (_, { rejectWithValue }) => {
    try {
      const apiClient = new ApiClient();
      const response = await apiClient.fetch<{
        categories: Category[];
      }>("categories", "force-cache");
      return response?.data?.categories || [];
    } catch (error) {
      return rejectWithValue("Failed to fetch categories");
    }
  },
);

const CategorySlice = createSlice({
  name: "category",
  initialState,
  reducers: {
    setCategories: (state, action: PayloadAction<Category[]>) => {
      state.categories = action.payload;
    },
    addCategory: (state, action: PayloadAction<Category>) => {
      state.categories.push(action.payload);
    },
    updateCategory: (state, action: PayloadAction<Category>) => {
      const index = state.categories.findIndex(
        (cat) => cat._id === action.payload._id,
      );
      if (index !== -1) {
        state.categories[index] = action.payload;
      }
    },
    deleteCategory: (state, action: PayloadAction<string>) => {
      state.categories = state.categories.filter(
        (cat) => cat._id !== action.payload,
      );
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchCategories.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchCategories.fulfilled, (state, action) => {
        state.loading = false;
        state.categories = action.payload;
      })
      .addCase(fetchCategories.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export const { setCategories, addCategory, updateCategory, deleteCategory } =
  CategorySlice.actions;

export default CategorySlice;
