import { useState, useEffect, useCallback } from "react";
import { VALIDATION_RULES } from "@/constants/auth";

export const useCountdown = () => {
  const [countdown, setCountdown] = useState(0);
  const [canResend, setCanResend] = useState(true);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (countdown > 0) {
      timer = setInterval(() => {
        setCountdown((prev) => prev - 1);
      }, 1000);
    } else {
      setCanResend(true);
    }
    return () => {
      if (timer) clearInterval(timer);
    };
  }, [countdown]);

  const startCountdown = useCallback(() => {
    setCountdown(VALIDATION_RULES.COUNTDOWN_DURATION);
    setCanResend(false);
  }, []);

  return {
    countdown,
    canResend,
    startCountdown,
  };
};
