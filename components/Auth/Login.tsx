"use client";
import React, { useState, useEffect, useCallback } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useWebOTP } from "../hooks/useWebOTP";
import { getAuthToken } from "@/utils/cookies";
import Link from "next/link";
import Logo from "../icons/Logo";
import LogoText from "../icons/LogoText";
import { useAuthSlice } from "@/components/hooks/useAuthSlice";
import { useAuthFlow } from "@/components/hooks/useAuthFlow";
import { useCountdown } from "@/components/hooks/useCountdown";
import { PhoneStep } from "./PhoneStep";
import { VerificationStep } from "./VerificationStep";
import { ProfileStep } from "./ProfileStep";
import { AUTH_STEPS, ERROR_MESSAGES } from "@/constants/auth";
import { isValidRedirectUrl } from "@/utils/auth";
import { User, AuthStep } from "@/types/Auth";
import { useMetadata } from "@/providers/MetadataProvider";

const FRONTEND_URL = process.env.NEXT_PUBLIC_FRONTEND_URL || "/";
function Page() {
  const { setMetadata, resetMetadata } = useMetadata();

  useEffect(() => {
    setMetadata("ورود یا ثبت نام | هانیل", "ورود یا ثبت‌نام در پلتفرم هانیل");
    return () => {
      resetMetadata();
    };
  }, [setMetadata, resetMetadata]);

  const [step, setStep] = useState<AuthStep>(AUTH_STEPS.PHONE);
  const [phone, setPhone] = useState("");
  const [verificationCode, setVerificationCode] = useState(["", "", "", ""]);
  const [name, setName] = useState("");
  const [family, setFamily] = useState("");
  const [referralCode, setReferralCode] = useState("");
  const [userData, setUserData] = useState<(User & { token?: string }) | null>(
    null,
  );
  const [phoneError, setPhoneError] = useState(false);
  const [nameError, setNameError] = useState(false);
  const [familyError, setFamilyError] = useState(false);
  const [verificationError, setVerificationError] = useState(false);
  const [referralCodeError, setReferralCodeError] = useState("");

  const searchParams = useSearchParams();
  const router = useRouter();
  const redirectUrl = searchParams.get("redirect") || FRONTEND_URL;
  const { refreshAuth } = useAuthSlice();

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

  const redirectUrlHandler = () => {
    if (isValidRedirectUrl(redirectUrl)) {
      router.push(decodeURIComponent(redirectUrl));
    } else {
      console.error("BAD Url!");
    }
  };

  const handleOTPRead = useCallback((code: string) => {
    const digits = code.trim().split("").slice(0, 4);
    const newCode = [...digits, ...Array(4 - digits.length).fill("")];
    setVerificationCode(newCode);
  }, []);

  useWebOTP({
    onOTPRead: handleOTPRead,
    enabled: step === AUTH_STEPS.VERIFICATION,
  });

  useEffect(() => {
    const token = getAuthToken();
    if (token) {
      router.push("/");
    }
  }, [router]);

  useEffect(() => {
    const inviteCode = searchParams.get("invite");
    if (inviteCode) {
      setReferralCode(inviteCode);
    }
  }, [searchParams]);

  const handlePhoneSubmit = async (phoneNumber: string) => {
    const success = await sendOTP(phoneNumber);
    if (success) {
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
        completeAuth(user, token, redirectUrl);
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
      completeAuth(updatedUserData, userData.token, redirectUrl);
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
        redirectUrlHandler();
      }, 100);
    } else if (urlError) {
      setError(decodeURIComponent(urlError));
    }
  }, [refreshAuth]);

  return (
    <div className="flex flex-col items-center h-[100dvh] md:h-screen md:min-h-screen md:justify-center bg-white overflow-hidden md:p-4">
      <div className="flex justify-center pt-8 pb-4 md:pt-0 md:pb-8 flex-shrink-0">
        <div className=" pr-8 relative w-50 ">
          <Link
            href="/"
            className="flex items-center gap-1"
            onClick={(e) => e.stopPropagation()}
          >
            <Logo />
            <LogoText />
          </Link>
        </div>
      </div>

      <div className="flex-1 w-full max-w-md mx-auto flex flex-col px-4 min-h-0 overflow-y-auto md:overflow-hidden md:flex-none md:justify-center">
        {step === AUTH_STEPS.PHONE && (
          <PhoneStep
            phone={phone}
            setPhone={setPhone}
            phoneError={phoneError}
            setPhoneError={setPhoneError}
            error={error}
            setError={setError}
            loading={loading}
            onSubmit={handlePhoneSubmit}
          />
        )}

        {step === AUTH_STEPS.VERIFICATION && (
          <VerificationStep
            phone={phone}
            verificationCode={verificationCode}
            setVerificationCode={setVerificationCode}
            verificationError={verificationError}
            setVerificationError={setVerificationError}
            error={error}
            setError={setError}
            loading={loading}
            countdown={countdown}
            canResend={canResend}
            onSubmit={handleVerificationSubmit}
            onResend={handleResendOTP}
            onBack={() => setStep(AUTH_STEPS.PHONE)}
          />
        )}

        {step === AUTH_STEPS.PROFILE && (
          <ProfileStep
            name={name}
            setName={setName}
            family={family}
            setFamily={setFamily}
            referralCode={referralCode}
            setReferralCode={setReferralCode}
            nameError={nameError}
            setNameError={setNameError}
            familyError={familyError}
            setFamilyError={setFamilyError}
            referralCodeError={referralCodeError}
            setReferralCodeError={setReferralCodeError}
            error={error}
            setError={setError}
            loading={loading}
            onSubmit={handleProfileSubmit}
          />
        )}
      </div>
    </div>
  );
}

export default Page;
