"use client";
import React, { useState, useRef, useEffect } from "react";
import { Input } from "@/components/ui/input";
import Close from "@/components/icons/Close";
import Cookies from "js-cookie";
import ApiClient from "@/service/ApiService";

interface PhoneVerificationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (token: string) => void;
  initialPhone: string;
}

const PhoneVerificationModal: React.FC<PhoneVerificationModalProps> = ({
  isOpen,
  onClose,
  onSuccess,
  initialPhone,
}) => {
  const [verificationCode, setVerificationCode] = useState(["", "", "", ""]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [countdown, setCountdown] = useState(0);
  const [isCodeSent, setIsCodeSent] = useState(false);

  // Create API client instance
  const apiClient = new ApiClient();

  const inputRefs = [
    useRef<HTMLInputElement>(null),
    useRef<HTMLInputElement>(null),
    useRef<HTMLInputElement>(null),
    useRef<HTMLInputElement>(null),
  ];

  // The API client automatically handles tokens from cookies

  const toArabicNumerals = (
    num: string | number | null | undefined,
  ): string => {
    if (num === null || num === undefined || num === "") return "";
    const arabicNumbers = ["۰", "۱", "۲", "۳", "۴", "۵", "۶", "۷", "۸", "۹"];
    return String(num).replace(/[0-9]/g, (w) => arabicNumbers[+w]);
  };

  const sendVerificationCode = async () => {
    if (!initialPhone.trim()) {
      setError("شماره موبایل وارد نشده است");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const response = await apiClient.post(`auth/send-otp`, {
        phoneNumber: initialPhone,
      });

      if (response?.status === 200) {
        setIsCodeSent(true);
        setCountdown(120); // Start 2-minute countdown
        setTimeout(() => {
          inputRefs[0].current?.focus();
        }, 200);
      }
      // else {
      //   setError(
      //     (response?.data as any)?.message ||
      //       "خطا در ارسال کد تایید. لطفا مجددا تلاش کنید.",
      //   );
      // }
    } catch (error) {
      console.error("Error sending OTP:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleVerificationDigitChange = (index: number, value: string) => {
    if (!/^\d*$/.test(value)) {
      return;
    }

    const digit = value.slice(-1);

    const newVerificationCode = [...verificationCode];
    newVerificationCode[index] = digit;
    setVerificationCode(newVerificationCode);

    if (digit && index < 3) {
      setTimeout(() => {
        inputRefs[index + 1].current?.focus();
      }, 10);
    }
  };

  const handleKeyDown = (
    index: number,
    e: React.KeyboardEvent<HTMLInputElement>,
  ) => {
    if (e.key === "Backspace") {
      e.preventDefault();
      const newVerificationCode = [...verificationCode];

      if (verificationCode[index]) {
        newVerificationCode[index] = "";
        setVerificationCode(newVerificationCode);
      } else if (index > 0) {
        newVerificationCode[index - 1] = "";
        setVerificationCode(newVerificationCode);
        setTimeout(() => {
          inputRefs[index - 1].current?.focus();
        }, 10);
      }
    } else if (e.key === "ArrowRight" && index < 3) {
      inputRefs[index + 1].current?.focus();
    } else if (e.key === "ArrowLeft" && index > 0) {
      inputRefs[index - 1].current?.focus();
    }
  };

  const handleVerificationSubmit = async (e?: React.FormEvent) => {
    if (e) {
      e.preventDefault();
    }

    const code = verificationCode.join("");

    if (code.length < 4) {
      setError("لطفا کد تایید ۴ رقمی را کامل وارد کنید");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const response = await apiClient.post(`auth/verify-otp`, {
        phoneNumber: initialPhone,
        otp: parseInt(code),
      });

      if (
        response?.status === 200 &&
        (response?.data as any)?.status === "success"
      ) {
        const token = (response?.data as any).token;
        Cookies.set("auth_token", token, { expires: 3 });
        onSuccess(token);
        onClose();
      }
      // else {
      //   setError(
      //     (response?.data as any)?.message ||
      //       "کد وارد شده صحیح نیست. لطفا مجددا تلاش کنید.",
      //   );
      // }
    } catch (error) {
      console.error("Error verifying OTP:", error);
      // setError("");
    } finally {
      setLoading(false);
    }
  };

  const handleClickOutside = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  useEffect(() => {
    if (isOpen && initialPhone) {
      sendVerificationCode();
    }
  }, [isOpen, initialPhone]);

  useEffect(() => {
    if (isOpen) {
      setVerificationCode(["", "", "", ""]);
      setError("");
      setLoading(false);
      setCountdown(0);
      setIsCodeSent(false);
    }
  }, [isOpen]);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (countdown > 0) {
      interval = setInterval(() => {
        setCountdown((prev) => {
          if (prev <= 1) {
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => {
      if (interval) {
        clearInterval(interval);
      }
    };
  }, [countdown]);

  const formatTime = (seconds: number): string => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds.toString().padStart(2, "0")}`;
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
      onClick={handleClickOutside}
    >
      <div className="bg-white p-6 rounded-lg shadow-md w-full max-w-md relative mx-6 md:mx-0">
        <button
          type="button"
          onClick={onClose}
          className="absolute left-4 top-4 text-gray-500 hover:text-gray-700"
        >
          <Close />
        </button>

        <h3 className="text-lg font-medium mb-8">کد تایید را وارد کنید</h3>

        {!isCodeSent ? (
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-Primary-6 mx-auto"></div>
          </div>
        ) : (
          <form id="verificationForm" onSubmit={handleVerificationSubmit}>
            <div className="space-y-4">
              <p className="text-sm mb-2">
                کد ۴رقمی به شماره {toArabicNumerals(initialPhone)} ارسال شد.
              </p>
              <div className="flex justify-center gap-2 mt-2" dir="ltr">
                {[0, 1, 2, 3].map((index) => (
                  <Input
                    key={index}
                    ref={inputRefs[index]}
                    type="text"
                    inputMode="numeric"
                    maxLength={1}
                    className="w-12 h-[48px] text-center text-lg border border-gray-300 rounded-md"
                    value={verificationCode[index]}
                    onChange={(e) =>
                      handleVerificationDigitChange(index, e.target.value)
                    }
                    onKeyDown={(e) => handleKeyDown(index, e)}
                    onPaste={(e) => {
                      e.preventDefault();
                      const pastedData = e.clipboardData
                        .getData("text")
                        .replace(/\D/g, "");
                      if (pastedData) {
                        const digits = pastedData.slice(0, 4).split("");
                        const newCode = [...verificationCode];
                        digits.forEach((digit, i) => {
                          if (i < 4) newCode[i] = digit;
                        });
                        setVerificationCode(newCode);
                        if (digits.length === 4) {
                          inputRefs[3].current?.focus();
                        } else {
                          inputRefs[
                            Math.min(digits.length, 3)
                          ].current?.focus();
                        }
                      }
                    }}
                  />
                ))}
              </div>

              <div className="flex justify-between items-center mt-4">
                <button
                  type="button"
                  className="text-xs p-0 text-Primary-6"
                  onClick={() => onClose()}
                >
                  ویرایش شماره
                </button>
                <button
                  type="button"
                  className={`text-xs p-0 ${
                    countdown > 0
                      ? "text-gray-400 cursor-not-allowed"
                      : "text-Primary-6"
                  }`}
                  onClick={sendVerificationCode}
                  disabled={countdown > 0}
                >
                  {countdown > 0
                    ? `ارسال دوباره کد ${formatTime(countdown)}`
                    : "ارسال دوباره کد"}
                </button>
              </div>
              <div className="flex justify-center mt-4">
                <button
                  type="submit"
                  className="w-full px-6 py-2 bg-Primary-6 text-white rounded-md mt-8"
                  disabled={loading}
                >
                  {loading ? "در حال بررسی..." : "بررسی کد تایید و ادامه"}
                </button>
              </div>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

export default PhoneVerificationModal;
