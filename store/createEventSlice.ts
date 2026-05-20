import { CreateEventStepZero } from "@/types/CreateEvent";
import { createSlice } from "@reduxjs/toolkit";

const initialState =
  // : CreateEventStepZero
  {
    // title: "",
    // categoryID: "",
    // tagIDs: [],
    // imageURL: "",
    // video: "",
    // holdingType: "inPerson",
    // startTime: 0,
    // finishTime: 0,
    // step: 0,
  };

const createEventSlice = createSlice({
  name: "evnetSlice",
  initialState,
  reducers: {
    setStep0Data: (state, action) => {
      console.log(action.payload);
      return { ...state, ...action.payload };
    },
  },
});

export const { setStep0Data } = createEventSlice.actions;
export default createEventSlice;
