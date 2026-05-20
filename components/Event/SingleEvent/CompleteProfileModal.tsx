"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Close from "@/components/icons/Close";
import ApiClient from "@/service/ApiService";
import { User } from "@/types/Auth";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import Cookies from "js-cookie";
import {
  Drawer,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerClose,
} from "@/components/ui/drawer";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogClose as DialogCloseButton,
} from "@/components/ui/dialog";

interface CompleteProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  user?: User | null;
  onCompleted?: (payload: {
    name: string;
    lastName: string;
    phoneNumber: string;
  }) => void;
}

const iranianMobileRegex = /^09[0-9]{9}$/;

// Hook to detect mobile/desktop
function useIsMobile() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1024); // lg breakpoint
    };

    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  return isMobile;
}

export default function CompleteProfileModal({
  isOpen,
  onClose,
  user,
  onCompleted,
}: CompleteProfileModalProps) {
  const isMobile = useIsMobile();
  const [form, setForm] = useState({
    name: "",
    lastName: "",
    phone: "",
  });
  const [phoneError, setPhoneError] = useState("");
  const [showVerification, setShowVerification] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [userId, setUserId] = useState<string | null>(null);
  const [verificationCode, setVerificationCode] = useState(["", "", "", ""]);
  const [verificationError, setVerificationError] = useState("");
  const [isCodeSent, setIsCodeSent] = useState(false);
  const [isSendingCode, setIsSendingCode] = useState(false);
  const [isVerifyingCode, setIsVerifyingCode] = useState(false);
  const [countdown, setCountdown] = useState(0);

  const inputRefs = [
    useRef<HTMLInputElement>(null),
    useRef<HTMLInputElement>(null),
    useRef<HTMLInputElement>(null),
    useRef<HTMLInputElement>(null),
  ];

  useEffect(() => {
    if (isOpen) {
      setForm({
        name: user?.name ?? "",
        lastName: user?.lastName ?? "",
        phone: user?.phoneNumber ?? "",
      });
      setPhoneError("");
      setShowVerification(false);
      setUserId(user?._id ?? null);
      resetVerificationState();
    }
  }, [isOpen, user]);

  useEffect(() => {
    let interval: NodeJS.Timeout | undefined;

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

  const isValidPhone = useMemo(() => {
    if (!form.phone) return false;
    return iranianMobileRegex.test(form.phone);
  }, [form.phone]);

  const isCodeComplete = useMemo(
    () => verificationCode.every((digit) => digit.trim() !== ""),
    [verificationCode],
  );

  const resetVerificationState = () => {
    setVerificationCode(["", "", "", ""]);
    setVerificationError("");
    setIsCodeSent(false);
    setCountdown(0);
    setIsSendingCode(false);
    setIsVerifyingCode(false);
  };

  const sendVerificationCode = async () => {
    if (!form.phone) {
      setVerificationError("شماره موبایل یافت نشد");
      return;
    }
    setIsSendingCode(true);
    setVerificationError("");
    const apiClient = new ApiClient();
    try {
      const response = await apiClient.post(`auth/send-otp`, {
        phoneNumber: form.phone,
      });
      if (response?.status === 200) {
        setIsCodeSent(true);
        setCountdown(120);
        setTimeout(() => {
          inputRefs[0].current?.focus();
        }, 200);
      } else {
        setVerificationError(
          (response?.data as any)?.message ||
            "خطا در ارسال کد تایید. لطفا دوباره تلاش کنید.",
        );
      }
    } catch (error: any) {
      setVerificationError(error?.response?.data?.message || "");
    } finally {
      setIsSendingCode(false);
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

  const handleDigitKeyDown = (
    index: number,
    e: React.KeyboardEvent<HTMLInputElement>,
  ) => {
    if (e.key === "Backspace") {
      e.preventDefault();
      if (verificationCode[index]) {
        const newVerificationCode = [...verificationCode];
        newVerificationCode[index] = "";
        setVerificationCode(newVerificationCode);
      } else if (index > 0) {
        const newVerificationCode = [...verificationCode];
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

  const handleResendCode = () => {
    if (countdown > 0) return;
    resetVerificationState();
    sendVerificationCode();
  };

  const handleVerificationSubmit = async (e?: React.FormEvent) => {
    if (e) {
      e.preventDefault();
    }
    const code = verificationCode.join("");
    if (code.length < 4) {
      setVerificationError("لطفاً کد تایید ۴ رقمی را کامل وارد کنید");
      return;
    }
    setIsVerifyingCode(true);
    setVerificationError("");
    const apiClient = new ApiClient();
    try {
      const response = await apiClient.post(`auth/verify-otp`, {
        phoneNumber: form.phone,
        otp: parseInt(code, 10),
      });
      if (
        response?.status === 200 &&
        (response?.data as any)?.status === "success"
      ) {
        const token = (response?.data as any).token;
        Cookies.set("auth_token", token, { expires: 3 });
        await handleVerificationSuccess(token);
      } else {
        setVerificationError(
          (response?.data as any)?.message ||
            "کد وارد شده صحیح نیست. لطفا مجددا تلاش کنید.",
        );
      }
    } catch (error: any) {
      setVerificationError(error?.response?.data?.message || "");
    } finally {
      setIsVerifyingCode(false);
    }
  };

  const formatTime = (seconds: number): string => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds.toString().padStart(2, "0")}`;
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!form.phone.trim()) {
      setPhoneError(
        "شماره موبایل ثبت نشده است، لطفاً برای تکمیل ثبت‌نام، شماره خود را وارد نمایید.",
      );
      return;
    }
    if (!isValidPhone) {
      setPhoneError("لطفاً شماره موبایل معتبر وارد کنید.");
      return;
    }
    setPhoneError("");
    resetVerificationState();
    setShowVerification(true);
    sendVerificationCode();
  };

  const handleVerificationSuccess = async (token: string) => {
    const apiClient = new ApiClient();
    if (token) {
      apiClient.setAccessToken(token);
    }

    setIsSubmitting(true);
    try {
      if (userId) {
        await apiClient.patch<
          { status: string },
          { name: string; lastName: string; phoneNumber: string }
        >(`users/${userId}`, {
          name: form.name,
          lastName: form.lastName,
          phoneNumber: form.phone,
        });
      }
      onCompleted?.({
        name: form.name,
        lastName: form.lastName,
        phoneNumber: form.phone,
      });
      toast.success("اطلاعات شما ثبت شد");
      resetVerificationState();
      setShowVerification(false);
      onClose();
    } catch (error: any) {
      // const message =
      //   error?.response?.data?.message ||
      //   error?.message ||
      //   "بروزرسانی اطلاعات با خطا مواجه شد";
      // toast.error(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isOpen) return null;

  // Mobile: Drawer
  if (isMobile) {
    return (
      <Drawer open={isOpen} onOpenChange={onClose}>
        <DrawerContent className="max-h-[90vh]">
          <DrawerHeader className="flex flex-row justify-between items-center px-4 pt-4 pb-6 ">
            <DrawerTitle className="text-lg font-semibold text-right">
              {showVerification
                ? " کد تایید را وارد کنید"
                : "مشخصات شرکت کننده"}
            </DrawerTitle>
            <DrawerClose
              className="text-gray-500 transition hover:text-gray-700"
              disabled={isSubmitting}
            >
              <Close />
            </DrawerClose>
          </DrawerHeader>
          <div className="overflow-y-auto flex-1 px-4 py-4">
            {showVerification ? (
              <form className="space-y-4" onSubmit={handleVerificationSubmit}>
                {isSendingCode && !isCodeSent ? (
                  <div className="flex items-center justify-center py-4">
                    <div className="h-8 w-8 animate-spin rounded-full border-b-2 border-Primary-6"></div>
                  </div>
                ) : (
                  <>
                    <div className="space-y-2 text-sm">
                      <p className="pb-8 text-base">
                        {`کد ۴ رقمی به شماره ${form.phone} ارسال شد.`}
                      </p>
                      <div className="flex justify-center gap-4" dir="ltr">
                        {[0, 1, 2, 3].map((index) => (
                          <Input
                            key={index}
                            ref={inputRefs[index]}
                            type="text"
                            inputMode="numeric"
                            maxLength={1}
                            className="h-12 w-12 rounded-lg border border-gray-300 text-center text-lg"
                            value={verificationCode[index]}
                            onChange={(e) =>
                              handleVerificationDigitChange(
                                index,
                                e.target.value,
                              )
                            }
                            onKeyDown={(e) => handleDigitKeyDown(index, e)}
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
                            disabled={isVerifyingCode}
                          />
                        ))}
                      </div>
                    </div>

                    {verificationError && (
                      <p className=" text-xs text-red-500">
                        {verificationError}
                      </p>
                    )}

                    <div className="flex items-center justify-between text-xs pb-8">
                      <button
                        type="button"
                        className="text-Primary-6"
                        onClick={() => {
                          setShowVerification(false);
                          resetVerificationState();
                        }}
                      >
                        ویرایش شماره
                      </button>
                      <button
                        type="button"
                        className={`${
                          countdown > 0
                            ? "cursor-not-allowed text-gray-400"
                            : "text-Primary-6"
                        }`}
                        onClick={handleResendCode}
                        disabled={countdown > 0 || isSendingCode}
                      >
                        {countdown > 0
                          ? `ارسال مجدد کد ${formatTime(countdown)}`
                          : "ارسال دوباره کد"}
                      </button>
                    </div>
                  </>
                )}

                <button
                  type="submit"
                  className="w-full rounded-lg bg-Primary-6 py-3 text-white transition hover:bg-Primary-7 disabled:cursor-not-allowed disabled:bg-Primary-4"
                  disabled={
                    isVerifyingCode ||
                    isSendingCode ||
                    !isCodeComplete ||
                    !isCodeSent
                  }
                >
                  {isVerifyingCode
                    ? "در حال بررسی..."
                    : "بررسی کد تایید و پرداخت"}
                </button>
              </form>
            ) : (
              <form className="space-y-4" onSubmit={handleSubmit}>
                <div>
                  <label className="mb-1 block text-right text-sm font-medium">
                    شماره موبایل
                  </label>
                  <input
                    type="tel"
                    value={form.phone}
                    onChange={(e) => {
                      const value = e.target.value.replace(/\D/g, "");
                      if (value.length <= 11) {
                        setForm((prev) => ({ ...prev, phone: value }));
                        if (phoneError) {
                          setPhoneError("");
                        }
                      }
                    }}
                    placeholder="مثال: 09123456789"
                    className={`w-full rounded-lg border px-3 py-3 text-left text-sm ${
                      phoneError ? "border-red-500" : "border-gray-300"
                    }`}
                    dir="ltr"
                    disabled={isSubmitting}
                  />
                  {phoneError && (
                    <p className="mt-1 text-right text-xs text-red-500">
                      {phoneError}
                    </p>
                  )}
                </div>

                <div>
                  <label className="mb-1 block text-right text-sm font-medium">
                    نام
                  </label>
                  <input
                    type="text"
                    value={form.name}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, name: e.target.value }))
                    }
                    className="w-full rounded-lg border border-gray-300 px-3 py-3 text-right focus:outline-none focus:ring-2 focus:ring-Primary-6"
                    disabled={isSubmitting}
                  />
                </div>

                <div>
                  <label className="mb-1 block text-right text-sm font-medium">
                    نام خانوادگی
                  </label>
                  <input
                    type="text"
                    value={form.lastName}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, lastName: e.target.value }))
                    }
                    className="w-full rounded-lg border border-gray-300 px-3 py-3 text-right focus:outline-none focus:ring-2 focus:ring-Primary-6"
                    disabled={isSubmitting}
                  />
                </div>

                <button
                  type="submit"
                  className="mt-6 block w-full lg:w-1/2 mx-auto rounded-lg bg-Primary-6 py-3 text-white transition hover:bg-Primary-7 disabled:cursor-not-allowed disabled:bg-Primary-4"
                  disabled={isSubmitting}
                >
                  تایید و دریافت کد
                </button>
              </form>
            )}
          </div>
        </DrawerContent>
      </Drawer>
    );
  }

  // Desktop: Modal
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-lg max-h-[90vh] flex flex-col p-0">
        <DialogHeader className="flex flex-row justify-between items-center px-4 pt-4 pb-2 ">
          <DialogTitle className="text-lg font-semibold text-right">
            {showVerification ? " کد تایید را وارد کنید" : "مشخصات شرکت کننده"}
          </DialogTitle>
          <DialogCloseButton
            className="text-gray-500 transition hover:text-gray-700"
            disabled={isSubmitting}
          >
            <Close />
          </DialogCloseButton>
        </DialogHeader>
        <div className="overflow-y-auto flex-1 px-4 py-4">
          {showVerification ? (
            <form className="space-y-4" onSubmit={handleVerificationSubmit}>
              {isSendingCode && !isCodeSent ? (
                <div className="flex items-center justify-center py-4">
                  <div className="h-8 w-8 animate-spin rounded-full border-b-2 border-Primary-6"></div>
                </div>
              ) : (
                <>
                  <div className="space-y-2 text-sm">
                    <p className="pb-8 text-base">
                      {`کد ۴ رقمی به شماره ${form.phone} ارسال شد.`}
                    </p>
                    <div className="flex justify-center gap-4" dir="ltr">
                      {[0, 1, 2, 3].map((index) => (
                        <Input
                          key={index}
                          ref={inputRefs[index]}
                          type="text"
                          inputMode="numeric"
                          maxLength={1}
                          className="h-12 w-12 rounded-lg border border-gray-300 text-center text-lg"
                          value={verificationCode[index]}
                          onChange={(e) =>
                            handleVerificationDigitChange(index, e.target.value)
                          }
                          onKeyDown={(e) => handleDigitKeyDown(index, e)}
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
                          disabled={isVerifyingCode}
                        />
                      ))}
                    </div>
                  </div>

                  {verificationError && (
                    <p className=" text-xs text-red-500">{verificationError}</p>
                  )}

                  <div className="flex items-center justify-between text-xs pb-8">
                    <button
                      type="button"
                      className="text-Primary-6"
                      onClick={() => {
                        setShowVerification(false);
                        resetVerificationState();
                      }}
                    >
                      ویرایش شماره
                    </button>
                    <button
                      type="button"
                      className={`${
                        countdown > 0
                          ? "cursor-not-allowed text-gray-400"
                          : "text-Primary-6"
                      }`}
                      onClick={handleResendCode}
                      disabled={countdown > 0 || isSendingCode}
                    >
                      {countdown > 0
                        ? `ارسال مجدد کد ${formatTime(countdown)}`
                        : "ارسال دوباره کد"}
                    </button>
                  </div>
                </>
              )}

              <button
                type="submit"
                className="w-full rounded-lg bg-Primary-6 py-3 text-white transition hover:bg-Primary-7 disabled:cursor-not-allowed disabled:bg-Primary-4"
                disabled={
                  isVerifyingCode ||
                  isSendingCode ||
                  !isCodeComplete ||
                  !isCodeSent
                }
              >
                {isVerifyingCode
                  ? "در حال بررسی..."
                  : "بررسی کد تایید و پرداخت"}
              </button>
            </form>
          ) : (
            <form className="space-y-4" onSubmit={handleSubmit}>
              <div>
                <label className="mb-1 block text-right text-sm font-medium">
                  شماره موبایل
                </label>
                <input
                  type="tel"
                  value={form.phone}
                  onChange={(e) => {
                    const value = e.target.value.replace(/\D/g, "");
                    if (value.length <= 11) {
                      setForm((prev) => ({ ...prev, phone: value }));
                      if (phoneError) {
                        setPhoneError("");
                      }
                    }
                  }}
                  placeholder="مثال: 09123456789"
                  className={`w-full rounded-lg border px-3 py-3 text-left text-sm ${
                    phoneError ? "border-red-500" : "border-gray-300"
                  }`}
                  dir="ltr"
                  disabled={isSubmitting}
                />
                {phoneError && (
                  <p className="mt-1 text-right text-xs text-red-500">
                    {phoneError}
                  </p>
                )}
              </div>

              <div>
                <label className="mb-1 block text-right text-sm font-medium">
                  نام
                </label>
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, name: e.target.value }))
                  }
                  className="w-full rounded-lg border border-gray-300 px-3 py-3 text-right focus:outline-none focus:ring-2 focus:ring-Primary-6"
                  disabled={isSubmitting}
                />
              </div>

              <div>
                <label className="mb-1 block text-right text-sm font-medium">
                  نام خانوادگی
                </label>
                <input
                  type="text"
                  value={form.lastName}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, lastName: e.target.value }))
                  }
                  className="w-full rounded-lg border border-gray-300 px-3 py-3 text-right focus:outline-none focus:ring-2 focus:ring-Primary-6"
                  disabled={isSubmitting}
                />
              </div>

              <button
                type="submit"
                className="mt-6 block w-full lg:w-1/2 mx-auto rounded-lg bg-Primary-6 py-3 text-white transition hover:bg-Primary-7 disabled:cursor-not-allowed disabled:bg-Primary-4"
                disabled={isSubmitting}
              >
                تایید و دریافت کد
              </button>
            </form>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
