import { configureStore } from "@reduxjs/toolkit";
import { createCourse } from "./CreateCourse";
import CategorySlice from "./categorySlice";
import authSlice from "./authSlice";
import { notifCountSlice } from "./notifCount";
import { cartCountSlice } from "./cartCount";
import createEventSlice from "./createEventSlice";

export const store = configureStore({
  reducer: {
    createCourse: createCourse.reducer,
    category: CategorySlice.reducer,
    auth: authSlice.reducer,
    notifCount: notifCountSlice.reducer,
    cartCount: cartCountSlice.reducer,
    createEvent: createEventSlice.reducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
