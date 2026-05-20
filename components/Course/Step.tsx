"use client";
import { RootState } from "@/store/store";
import { NextPage } from "next";
import { useSelector } from "react-redux";
import { Check } from "lucide-react";
import React from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Mode } from "@/types/CreateEvent";
import { useFormSteps } from "../hooks/useFormSteps";

interface StepProps {
  titles?: string[];
  stepNumber?: number;
  isEvent?: boolean;
}

const Step: NextPage<StepProps> = ({
  titles = ["مشخصات دوره", "جزئیات دوره", "سرفصل‌ها", "انتشار دوره"],
  stepNumber,
  isEvent = false,
}) => {
  const currentStepData = useSelector(
    (state: RootState) => state?.createCourse?.currentStep,
  );
  const { mode, id } = useFormSteps({
    totalSteps: 5,
  });
  const searchParams = useSearchParams().get("step");
  const currentStep = searchParams
    ? Number(searchParams)
    : Number(currentStepData) || 1;
  const router = useRouter();
  return (
    <div className="rounded-lg border border-gray-200 p-4 overflow-x-auto hide-scrollbar">
      <div className="flex  items-center justify-between relative overflow-x-auto hide-scrollbar">
        {/* Connecting lines */}
        {/* <div className="absolute top-3 lg:top-1/2 left-0 right-0 h-[2px] bg-gray-200 z-10"></div> */}

        {titles.map((title, index) => {
          const step = index + 1;
          const isCompleted = step < currentStep;
          const isCurrent = step === currentStep;
          return (
            <React.Fragment key={step}>
              <div
                onClick={() =>
                  (!!isCompleted || step <= (stepNumber ?? 0)) &&
                  router.push(
                    `?step=${step}${isEvent ? `&mode=${mode}${id ? `&id=${id}` : ""}` : ""}`,
                  )
                }
                className="flex flex-col items-center bg-white text-xs"
              >
                {/* Circle with number or checkmark */}
                <div
                  className={`w-6 h-6 rounded-full flex items-center justify-center mb-2 ${
                    isCompleted
                      ? "bg-black text-white cursor-pointer"
                      : isCurrent
                        ? "border-2 border-Primary-6 text-Primary-6 cursor-default"
                        : step <= (stepNumber ?? 0)
                          ? "border-2 border-gray-300 text-gray-400 cursor-default"
                          : "border-2 border-gray-300 text-gray-400 cursor-not-allowed"
                  }`}
                >
                  {isCompleted ? (
                    <Check size={20} />
                  ) : (
                    <span className="text-xs m-auto">{`0${step}`}</span>
                  )}
                </div>

                {/* Step title */}
                <span
                  className={`text-sm text-center w-max ${
                    isCurrent
                      ? "text-Primary-6 font-medium"
                      : isCompleted
                        ? "text-black cursor-pointer"
                        : step <= (stepNumber ?? 0)
                          ? "text-gray-400 cursor-default"
                          : "text-gray-400 cursor-not-allowed"
                  }`}
                >
                  {title}
                </span>
              </div>
              <div
                className={`relative lg:top-1/2 -top-3 left-0 right-0 h-[2px] lg:w-full min-w-10 md:max-w-32 rounded-full bg-gray-200 last:hidden ${
                  isCompleted && "!bg-Primary-6"
                } ${step < currentStep - 1 && "!bg-black"}`}
              ></div>
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
};

export default Step;
