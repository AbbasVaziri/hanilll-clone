"use client";
import React from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { isValidName } from "@/utils/auth";
import { ERROR_MESSAGES } from "@/constants/auth";

interface ProfileStepProps {
  name: string;
  setName: (name: string) => void;
  family: string;
  setFamily: (family: string) => void;
  referralCode: string;
  setReferralCode: (code: string) => void;
  nameError: boolean;
  setNameError: (error: boolean) => void;
  familyError: boolean;
  setFamilyError: (error: boolean) => void;
  referralCodeError: string;
  setReferralCodeError: (error: string) => void;
  error: string;
  setError: (error: string) => void;
  loading: boolean;
  onSubmit: (
    name: string,
    family: string,
    referralCode: string,
  ) => Promise<void>;
  showHeader?: boolean;
  containerClassName?: string;
  nameClassName?: string;
}

export const ProfileStep: React.FC<ProfileStepProps> = ({
  name,
  setName,
  family,
  setFamily,
  referralCode,
  setReferralCode,
  nameError,
  setNameError,
  familyError,
  setFamilyError,
  referralCodeError,
  setReferralCodeError,
  error,
  setError,
  loading,
  onSubmit,
  showHeader = true,
  containerClassName,
  nameClassName,
}) => {
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!name.trim()) {
      setError(ERROR_MESSAGES.NAME_REQUIRED);
      setNameError(true);
      return;
    }

    if (!family.trim()) {
      setError(ERROR_MESSAGES.FAMILY_REQUIRED);
      setFamilyError(true);
      return;
    }

    setNameError(false);
    setFamilyError(false);
    setReferralCodeError("");
    setError("");
    await onSubmit(name, family, referralCode);
  };

  const handleNameChange = (value: string) => {
    if (isValidName(value)) {
      setName(value);
      setNameError(false);
      setError("");
    }
  };

  const handleFamilyChange = (value: string) => {
    if (isValidName(value)) {
      setFamily(value);
      setFamilyError(false);
      setError("");
    }
  };

  return (
    <>
      <Card className="w-full border-0 shadow-none flex-1 min-h-0 md:flex-none">
        {showHeader && (
          <CardHeader>
            <p className="text-md text-center">
              جهت تکمیل ثبت‌نام، اطلاعات زیر را وارد کنید
            </p>
          </CardHeader>
        )}

        <CardContent>
          <form id="profileForm" onSubmit={handleSubmit}>
            <div className={containerClassName ?? "space-y-8"}>
              <div>
                <p className={nameClassName ?? "text-sm font-light"}>نام</p>
                <Input
                  type="text"
                  placeholder="نام"
                  value={name}
                  onChange={(e) => handleNameChange(e.target.value)}
                  className={`mt-1 h-10 ${
                    nameError ? "border-red-500 focus-visible:ring-red-500" : ""
                  }`}
                />
                {nameError && (
                  <p className="text-xs text-red-500 mt-1">
                    {ERROR_MESSAGES.NAME_REQUIRED}
                  </p>
                )}
              </div>

              <div>
                <p className={nameClassName ?? "text-sm font-light"}>
                  نام خانوادگی
                </p>
                <Input
                  type="text"
                  placeholder="نام خانوادگی"
                  value={family}
                  onChange={(e) => handleFamilyChange(e.target.value)}
                  className={`mt-1 h-10 ${
                    familyError
                      ? "border-red-500 focus-visible:ring-red-500"
                      : ""
                  }`}
                />
                {familyError && (
                  <p className="text-xs text-red-500 mt-1">
                    {ERROR_MESSAGES.FAMILY_REQUIRED}
                  </p>
                )}
              </div>

              <div>
                <p className={nameClassName ?? "text-sm font-light"}>
                  کد معرف (اختیاری)
                </p>
                <Input
                  type="text"
                  placeholder="کد معرف"
                  value={referralCode}
                  onChange={(e) => {
                    setReferralCode(e.target.value);
                    setReferralCodeError("");
                  }}
                  className={`mt-1 h-10 ${
                    referralCodeError
                      ? "border-red-500 focus-visible:ring-red-500"
                      : ""
                  }`}
                />
                {referralCodeError && (
                  <p className="text-xs text-red-500 mt-1">
                    {referralCodeError}
                  </p>
                )}
              </div>

              {error && !nameError && !familyError && !referralCodeError && (
                <p className="text-xs text-red-500 mt-1">{error}</p>
              )}
            </div>
          </form>
        </CardContent>
      </Card>

      {/* Fixed Bottom Section */}
      <div className="pb-4 flex-shrink-0 md:pb-0 md:mt-6">
        <Button
          form="profileForm"
          className="w-full bg-Primary-6 text-white h-12"
          type="submit"
          disabled={loading}
        >
          {loading ? "در حال پردازش..." : "ورود"}
        </Button>
      </div>
    </>
  );
};
