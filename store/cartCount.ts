import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import ApiClient from "@/service/ApiService";

export const fetchCartCount = createAsyncThunk(
  "cartCount/fetchCartCount",
  async (_, thunkAPI) => {
    try {
      const api = new ApiClient();
      const res = await api.get<any>("/shopping/cart", {}, {}, false);
      const items = res?.data?.data?.cart?.items ?? [];
      return Array.isArray(items) ? items.length : 0;
    } catch (err) {
      return thunkAPI.rejectWithValue(0);
    }
  },
);

export const cartCountSlice = createSlice({
  name: "cartCount",
  initialState: {
    value: 0,
    loading: false,
  },
  reducers: {
    setCartCount: (state, action) => {
      state.value = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchCartCount.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchCartCount.fulfilled, (state, action) => {
        state.loading = false;
        state.value = action.payload;
      })
      .addCase(fetchCartCount.rejected, (state) => {
        state.loading = false;
        state.value = 0;
      });
  },
});

export const { setCartCount } = cartCountSlice.actions;
