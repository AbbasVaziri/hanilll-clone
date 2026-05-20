"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState, useCallback } from "react";
import { Mode } from "@/types/CreateEvent";

interface UseFormStepsProps {
  totalSteps: number;
}

export function useFormSteps({ totalSteps }: UseFormStepsProps) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const mode = searchParams.get("mode") as Mode;
  const currentStep = Number(searchParams.get("step")) || 1;
  const id = searchParams.get("id") as string;

  const [step, setStep] = useState(currentStep);

  useEffect(() => {
    setStep(currentStep);
  }, [currentStep]);

  const updateStep = useCallback(
    (newStep: number) => {
      const clampedStep = Math.min(Math.max(newStep, 1), totalSteps);
      const query = new URLSearchParams(searchParams.toString());
      query.set("step", String(clampedStep));
      if (mode) query.set("mode", mode);
      if (id) query.set("id", id);
      router.push(`?${query.toString()}`);
      setStep(clampedStep);
    },
    [searchParams, totalSteps, mode, id, router],
  );

  const next = useCallback(() => updateStep(step + 1), [step, updateStep]);
  const prev = useCallback(() => updateStep(step - 1), [step, updateStep]);
  const goTo = useCallback((i: number) => updateStep(i), [updateStep]);
  const setQueryParams = useCallback(
    (params: URLSearchParams) => {
      router.push(`?${params.toString()}`);
    },
    [router],
  );

  return { step, next, prev, goTo, mode, id, setQueryParams };
}
