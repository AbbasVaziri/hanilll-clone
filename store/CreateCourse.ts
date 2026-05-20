import { Season, season, TagsID } from "@/types/course";
import { CreateCourse, FAQ } from "@/types/CreateCourse";
import { DataFile } from "@/types/UploadFiles";
import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";

// Define step-specific data types
// export interface Step1Data {
//   title: string;
//   categoryID: string;
//   tagsID: string[];
//   imageUrl: string;
//   video: string;
// }

// export interface Step2Data {
//   description: string;
//   additionalDescription: string;
//   whatLearnersLearn: string[];
//   frequentlyAskedQuestions: Array<{
//     question: string;
//     answer: string;
//   }>;
//   attachments: Array<{
//     fileName: string;
//     fileUrl: string;
//     fileType: string;
//   }>;
//   price: number;
//   prerequisiteCourses: string[];
// }

// export interface Step3Data {
//   prerequisiteText: string;
//   isFree: boolean;
//   seasons?: season[]; // Make sure seasons can be included in Step3Data
// }

// export interface Step4Data {
//   instructorID: string;
//   seasons: seasons[];
// }

// interface seasons {
//   id: string;
//   title: string;
//   order: number;
//   episodes: episodes[];
// }

// interface episodes {
//   id: string;
//   title: string;
//   description: string;
//   video: string;
//   duration: number;
//   order: number;
// }

export interface step3Data {
  courseID: string | string[];
  seasons: Season[];
}

export interface step1Data {
  instructorID?: string;
  title: string;
  categoryID: string | undefined;
  tagsID: string[] | TagsID[];
  imageUrl: string;
  video: string;
  step?: number;
}

export interface step4Data {
  status: string;
  // userID: string;
}

export interface step2Data {
  description: string;
  additionalDescription: string;
  whatLearnersLearn: string[];
  frequentlyAskedQuestions: FAQ[];
  prerequisiteCourses: string[];
  prerequisiteText: string;
  price: number;
  attachments: DataFile[] | undefined;
  isFree?: boolean;
}

interface CreateCourseState extends CreateCourse {
  currentStep: number;
}

const initialState: CreateCourseState = {
  title: "",
  categoryID: "",
  tagsID: [],
  imageUrl: "",
  video: "",
  description: "",
  additionalDescription: "",
  whatLearnersLearn: [],
  prerequisiteCourses: [],
  prerequisiteText: "",
  isFree: false,
  price: 0,
  instructorID: "",
  frequentlyAskedQuestions: [],
  attachments: [],
  seasons: [],
  currentStep: 0,
};

export const createCourse = createSlice({
  name: "createCourse",
  initialState,
  reducers: {
    setUpdateData: (
      state,
      action: PayloadAction<
        Partial<CreateCourseState | step2Data | any | step3Data[] | step4Data>
      >,
    ) => {
      return {
        ...state,
        ...action.payload,
      };
    },
    setStep1Data: (state, action: PayloadAction<CreateCourse>) => {
      return {
        ...state,
        ...action.payload,
      };
    },
    setStep2Data: (state, action: PayloadAction<CreateCourse>) => {
      return {
        ...state,
        ...action.payload,
      };
    },
    setStep3Data: (state, action: PayloadAction<CreateCourse>) => {
      return {
        ...state,
        ...action.payload,
      };
    },
    setStep4Data: (state, action: PayloadAction<CreateCourse>) => {
      return {
        ...state,
        ...action.payload,
      };
    },
    setCurrentStep: (state, action: PayloadAction<number>) => {
      state.currentStep = action.payload;
    },
    setFrequentlyAskedQuestions: (state, action: PayloadAction<any[]>) => {
      return {
        ...state,
        frequentlyAskedQuestions: action.payload,
      };
    },
    setSeasons: (state, action: PayloadAction<Season[]>) => {
      state.seasons = action.payload;
    },
    resetForm: () => initialState,
  },
});

export const {
  setStep1Data,
  setStep2Data,
  setStep3Data,
  setStep4Data,
  setCurrentStep,
  setFrequentlyAskedQuestions,
  resetForm,
  setSeasons,
  setUpdateData,
} = createCourse.actions;

export default createCourse.reducer;
