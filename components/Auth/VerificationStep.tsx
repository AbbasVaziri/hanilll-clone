"use client";
import React, { useRef, useCallback } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { toArabicNumerals, formatTime } from "@/utils/auth";
import { ERROR_MESSAGES, VALIDATION_RULES } from "@/constants/auth";

interface VerificationStepProps {
  phone: string;
  verificationCode: string[];
  setVerificationCode: (code: string[]) => void;
  verificationError: boolean;
  setVerificationError: (error: boolean) => void;
  error: string;
  setError: (error: string) => void;
  loading: boolean;
  countdown: number;
  canResend: boolean;
  showHeader?: boolean;
  containerClassName?: string;
  messageClassName?: string;
  onSubmit: (code: string) => Promise<void>;
  onResend: () => Promise<void>;
  onBack: () => void;
}

export const VerificationStep: React.FC<VerificationStepProps> = ({
  phone,
  verificationCode,
  setVerificationCode,
  verificationError,
  setVerificationError,
  error,
  setError,
  loading,
  countdown,
  canResend,
  onSubmit,
  onResend,
  onBack,
  showHeader = true,
  containerClassName,
  messageClassName,
}) => {
  const inputRefs = [
    useRef<HTMLInputElement>(null),
    useRef<HTMLInputElement>(null),
    useRef<HTMLInputElement>(null),
    useRef<HTMLInputElement>(null),
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const code = verificationCode.join("");

    if (code.length < VALIDATION_RULES.OTP_LENGTH) {
      setError(ERROR_MESSAGES.OTP_INCOMPLETE);
      setVerificationError(true);
      return;
    }

    setVerificationError(false);
    setError("");
    await onSubmit(code);
  };

  const handleVerificationDigitChange = (index: number, value: string) => {
    if (value && !/^\d*$/.test(value)) {
      return;
    }

    const newVerificationCode = [...verificationCode];
    newVerificationCode[index] = value;
    setVerificationCode(newVerificationCode);

    if (value && index < 3) {
      inputRefs[index + 1].current?.focus();
    }
  };

  const handleKeyDown = (
    index: number,
    e: React.KeyboardEvent<HTMLInputElement>,
  ) => {
    if (e.key === "Backspace" && !verificationCode[index] && index > 0) {
      inputRefs[index - 1].current?.focus();
    }
  };

  const handleResend = async () => {
    setVerificationCode(["", "", "", ""]);
    setTimeout(() => {
      inputRefs[0].current?.focus();
    }, 100);
    await onResend();
  };

  return (
    <>
      <Card className="w-full border-0 shadow-none flex-1 min-h-0 md:flex-none">
        {showHeader && (
          <CardHeader>
            <h1 className="text-lg text-center">کد تایید را وارد کنید</h1>
          </CardHeader>
        )}

        <CardContent>
          <form id="verificationForm" onSubmit={handleSubmit}>
            <div className="space-y-2">
              <p className={messageClassName ?? "text-sm mt-8 mb-6"}>
                کد ۴رقمی به شماره {toArabicNumerals(phone)} ارسال شد.
              </p>
              <div className="flex justify-center gap-4 mt-2" dir="ltr">
                {[0, 1, 2, 3].map((index) => (
                  <Input
                    key={index}
                    ref={inputRefs[index]}
                    type="text"
                    autoComplete="one-time-code"
                    inputMode="numeric"
                    maxLength={1}
                    className={`w-12 h-12 text-center text-lg border ${
                      verificationError
                        ? "border-red-500 focus-visible:ring-red-500"
                        : "border-Neutral-6"
                    }`}
                    value={toArabicNumerals(verificationCode[index])}
                    onChange={(e) => {
                      handleVerificationDigitChange(index, e.target.value);
                      setVerificationError(false);
                    }}
                    onKeyDown={(e) => handleKeyDown(index, e)}
                  />
                ))}
              </div>
              {error && <p className="text-xs text-red-500 mt-1">{error}</p>}
            </div>

            <div
              className={
                containerClassName ?? "flex justify-between items-center mt-4"
              }
            >
              <Button
                type="button"
                variant="link"
                className="text-xs p-0 text-Primary-6"
                onClick={onBack}
                disabled={loading}
              >
                ویرایش شماره
              </Button>
              <Button
                type="button"
                variant="link"
                className="text-xs p-0 text-Primary-6"
                onClick={handleResend}
                disabled={loading || !canResend}
              >
                {canResend
                  ? "ارسال دوباره کد"
                  : `تا ارسال مجدد کد ${formatTime(countdown)}`}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>

      {/* Fixed Bottom Section */}
      <div className="pb-4 flex-shrink-0 md:pb-0 md:mt-6">
        <Button
          form="verificationForm"
          className="w-full bg-Primary-6 text-white h-12"
          type="submit"
          disabled={loading}
        >
          {loading ? "در حال بررسی..." : "بررسی کد تایید و ادامه"}
        </Button>
      </div>
    </>
  );
};
