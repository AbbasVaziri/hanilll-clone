import { useFormSteps } from "@/components/hooks/useFormSteps";
import ButtonForm from "@/components/reusableComponents/Button";
import React from "react";

interface Props {
  nextClick?: () => void;
  prevClick?: () => void;
  titlePrev?: string;
  titleNext?: string;
  disabledNext?: boolean;
  disabledPrev?: boolean;
}

const ButtonStepper = ({
  nextClick,
  prevClick,
  titlePrev,
  titleNext,
  disabledNext = false,
  disabledPrev = false,
}: Props) => {
  const { next, prev } = useFormSteps({
    totalSteps: 5,
  });

  return (
    <div className="flex sticky lg:static w-full bottom-[60px] lg:bottom-0 lg:justify-end bg-surface-AccentLight lg:p-8 p-4 gap-4 lg:rounded-b-2xl">
      <ButtonForm
        type="border"
        onClick={prevClick ? prevClick : prev}
        disabled={disabledPrev}
        className="lg:w-auto w-1/2"
      >
        {titlePrev || "مرحله قبل"}
      </ButtonForm>
      <ButtonForm
        type="primary"
        onClick={nextClick ? nextClick : next}
        disabled={disabledNext}
        className="lg:w-auto w-1/2"
      >
        {titleNext || "مرحله بعد"}
      </ButtonForm>
    </div>
  );
};

export default ButtonStepper;
