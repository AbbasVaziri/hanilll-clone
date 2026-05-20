import { createSlice } from "@reduxjs/toolkit";

export const notifCountSlice = createSlice({
  name: "notifCount",
  initialState: {
    value: 0,
  },
  reducers: {
    setInfoCount: (state, action) => {
      state.value = action.payload;
    },
  },
});

export const { setInfoCount } = notifCountSlice.actions;
