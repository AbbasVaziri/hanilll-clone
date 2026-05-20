"use client";
import React, { useState, useEffect, useCallback } from "react";
import Close from "@/components/icons/Close";
import { useWebOTP } from "../hooks/useWebOTP";
import { useAuthSlice } from "@/components/hooks/useAuthSlice";
import { useRouter } from "next/navigation";
import { useAuthFlow } from "@/components/hooks/useAuthFlow";
import { useCountdown } from "@/components/hooks/useCountdown";
import { PhoneStep } from "./PhoneStep";
import { VerificationStep } from "./VerificationStep";
import { ProfileStep } from "./ProfileStep";
import { AUTH_STEPS, ERROR_MESSAGES } from "@/constants/auth";
import { AuthStep, User } from "@/types/Auth";

const FRONTEND_URL = process.env.NEXT_PUBLIC_FRONTEND_URL || "";

interface LoginFormProps {
  onSuccess?: () => void;
  onClose?: () => void;
  redirectUrl?: string;
  verificationContainerClassName?: string;
  verificationMessageClassName?: string;
}

function LoginForm({ onSuccess, onClose, redirectUrl }: LoginFormProps) {
  const { refreshAuth } = useAuthSlice();

  const [step, setStep] = useState<AuthStep>(AUTH_STEPS.PHONE);
  const [phone, setPhone] = useState("");
  const [verificationCode, setVerificationCode] = useState(["", "", "", ""]);
  const [name, setName] = useState("");
  const [family, setFamily] = useState("");
  const [referralCode, setReferralCode] = useState("");
  const [userData, setUserData] = useState<(User & { token?: string }) | null>(
    null,
  );
  const [verificationError, setVerificationError] = useState(false);
  const [referralCodeError, setReferralCodeError] = useState("");

  const {
    loading,
    error,
    setError,
    sendOTP,
    verifyOTP,
    checkUserProfile,
    updateProfile,
    completeAuth,
  } = useAuthFlow();

  const { countdown, canResend, startCountdown } = useCountdown();

  const handleOTPRead = useCallback((code: string) => {
    const digits = code.trim().split("").slice(0, 4);
    const newCode = [...digits, ...Array(4 - digits.length).fill("")];
    setVerificationCode(newCode);
  }, []);

  useWebOTP({
    onOTPRead: handleOTPRead,
    enabled: step === AUTH_STEPS.VERIFICATION,
  });

  const handlePhoneSubmit = async (phoneNumber: string) => {
    const success = await sendOTP(phoneNumber);
    if (success) {
      setPhone(phoneNumber);
      setStep(AUTH_STEPS.VERIFICATION);
      startCountdown();
    }
  };

  const handleResendOTP = async () => {
    setVerificationCode(["", "", "", ""]);
    const success = await sendOTP(phone);
    if (success) {
      startCountdown();
    }
  };

  const handleVerificationSubmit = async (code: string) => {
    const token = await verifyOTP(phone, parseInt(code));
    if (token) {
      setUserData({ token } as User & { token: string });
      const { needsProfile, user } = await checkUserProfile(token);

      if (needsProfile && user) {
        setName("");
        setFamily("");
        setUserData({ ...user, token });
        setStep(AUTH_STEPS.PROFILE);
      } else if (user) {
        completeAuth(user, token, redirectUrl || FRONTEND_URL);
        if (onSuccess) {
          onSuccess();
        }
      }
    }
  };

  const handleProfileSubmit = async (
    name: string,
    family: string,
    referralCode: string,
  ) => {
    if (!userData?._id || !userData?.token) {
      setError(ERROR_MESSAGES.USER_DATA_NOT_AVAILABLE);
      return;
    }

    const profileData = {
      name,
      lastName: family,
      ...(referralCode && { referrerIdentificationCode: referralCode }),
    };

    const { success, error: profileError } = await updateProfile(
      userData._id,
      profileData,
      userData.token,
    );

    if (success) {
      const updatedUserData = { ...userData, name, lastName: family };
      completeAuth(
        updatedUserData,
        userData.token,
        redirectUrl || FRONTEND_URL,
      );
      if (onSuccess) {
        onSuccess();
      }
    } else if (profileError) {
      // اگر کد معرف وارد شده، فرض می‌کنیم خطا مربوط به کد معرف است
      // در غیر این صورت خطای عمومی نمایش داده می‌شود
      if (referralCode) {
        setReferralCodeError(profileError);
        setError("");
      } else {
        setError(profileError);
      }
    }
  };

  useEffect(() => {
    const url = new URL(window.location.href);
    const googleSuccess = url.searchParams.get("google_success");
    const email = url.searchParams.get("email");
    const urlError = url.searchParams.get("error");

    if (googleSuccess === "true" && email) {
      refreshAuth();
      setTimeout(() => {
        if (onSuccess) {
          onSuccess();
        } else {
          window.location.href = FRONTEND_URL;
        }
      }, 100);
    } else if (urlError) {
      setError(decodeURIComponent(urlError));
    }
  }, [refreshAuth]);

  return (
    <div className="flex flex-col w-full">
      {step === AUTH_STEPS.PHONE && (
        <>
          <div className="text-right pb-14 pt-1 flex justify-between items-center">
            <h1 className={"text-lg font-medium text-right"}>ورود | ثبت‌نام</h1>
            {onClose ? (
              <button className="cursor-pointer" onClick={onClose}>
                <Close />
              </button>
            ) : (
              <div />
            )}
          </div>
          <PhoneStep
            phone={phone}
            setPhone={setPhone}
            phoneError={false}
            setPhoneError={() => {}}
            error={error}
            setError={setError}
            loading={loading}
            showHeader={false}
            labelClassName="text-base"
            onSubmit={handlePhoneSubmit}
            inputClassName="placeholder:text-Neutral-6 placeholder:text-sm  h-10 w-full md:w-105 rounded-lg  focus:border-Primary-6 focus:ring-Primary-6 mb-7"
            buttonClassName="bg-Primary-6 hover:bg-Primary-6/90 text-white h-12 w-full rounded-lg text-sm font-medium px-6 cursor-pointer"
            googleButtonClassName="h-12 w-full bg-white border-Primary-6 text-Primary-6 rounded-lg hover:bg-Primary-6/5 gap-2 text-sm font-medium px-6 cursor-pointer"
            separatorClassName="flex items-center gap-2 my-6"
            titleClassName="text-lg font-medium "
            subtitleClassName="text-right"
            cardClassName="w-full border-0 shadow-none flex-1 min-h-0 md:flex-none overflow-hidden"
            onClose={onClose}
          />
        </>
      )}

      {step === AUTH_STEPS.VERIFICATION && (
        <>
          <div className="text-right flex justify-between pb-14 pt-1 text-lg">
            <p className="text-base font-medium">کد تایید را وارد کنید</p>
            <button className="cursor-pointer" onClick={onClose}>
              <Close />
            </button>
          </div>
          <VerificationStep
            phone={phone}
            verificationCode={verificationCode}
            setVerificationCode={setVerificationCode}
            verificationError={verificationError}
            setVerificationError={(val: boolean) => {
              setVerificationError(val);
              if (!val) setError("");
            }}
            error={error}
            setError={setError}
            loading={loading}
            countdown={countdown}
            canResend={canResend}
            onSubmit={handleVerificationSubmit}
            onResend={handleResendOTP}
            onBack={() => setStep(AUTH_STEPS.PHONE)}
            showHeader={false}
            containerClassName="pb-9 flex justify-between items-center mt-4"
            messageClassName="text-base pb-6"
          />
        </>
      )}

      {step === AUTH_STEPS.PROFILE && (
        <>
          <div className="flex pb-14 pt-1 justify-between">
            <p className="text-base font-medium ">
              جهت تکمیل ثبت‌نام، اطلاعات زیر را وارد کنید
            </p>
            <button className="" onClick={onClose} aria-label="close">
              <Close />
            </button>
          </div>

          <ProfileStep
            name={name}
            setName={setName}
            family={family}
            setFamily={setFamily}
            referralCode={referralCode}
            setReferralCode={setReferralCode}
            nameError={false}
            setNameError={() => {}}
            familyError={false}
            setFamilyError={() => {}}
            referralCodeError={referralCodeError}
            setReferralCodeError={setReferralCodeError}
            error={error}
            setError={setError}
            loading={loading}
            onSubmit={handleProfileSubmit}
            showHeader={false}
            containerClassName="space-y-6 mb-2"
            nameClassName=" text-base font-normal"
          />
        </>
      )}
    </div>
  );
}

export default LoginForm;
