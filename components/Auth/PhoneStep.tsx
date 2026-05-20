"use client";
import React from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import Google from "@/components/icons/Google";
import Link from "next/link";
import { authService } from "@/service/AuthService";
import { isValidPhone } from "@/utils/auth";
import { ERROR_MESSAGES } from "@/constants/auth";

interface PhoneStepProps {
  phone: string;
  setPhone: (phone: string) => void;
  phoneError: boolean;
  setPhoneError: (error: boolean) => void;
  error: string;
  setError: (error: string) => void;
  loading: boolean;
  onSubmit: (phone: string) => Promise<void>;
  inputClassName?: string;
  buttonClassName?: string;
  cardClassName?: string;
  googleButtonClassName?: string;
  separatorClassName?: string;
  titleClassName?: string;
  subtitleClassName?: string;
  showHeader?: boolean;
  labelClassName?: string;
  onClose?: () => void;
}

export const PhoneStep: React.FC<PhoneStepProps> = ({
  phone,
  setPhone,
  phoneError,
  setPhoneError,
  error,
  setError,
  loading,
  onSubmit,
  inputClassName,
  buttonClassName,
  cardClassName,
  googleButtonClassName,
  separatorClassName,
  subtitleClassName,
  showHeader = true,
  labelClassName = "text-sm",
}) => {
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!phone.trim()) {
      setError(ERROR_MESSAGES.PHONE_REQUIRED);
      setPhoneError(true);
      return;
    }

    if (!isValidPhone(phone)) {
      setError(ERROR_MESSAGES.PHONE_INVALID);
      setPhoneError(true);
      return;
    }

    setPhoneError(false);
    setError("");
    await onSubmit(phone);
  };

  const handleGoogleLogin = () => {
    authService.login();
  };

  return (
    <>
      <Card
        className={
          cardClassName ||
          "w-full border-0 shadow-none flex-1 min-h-0 md:flex-none overflow-hidden"
        }
      >
        <CardHeader className="p-0">
          {showHeader && (
            <h1 className="text-lg text-center px-2">ورود یا ثبت نام</h1>
          )}
          <p className={subtitleClassName || "text-sm mt-12 text-right"}>
            لطفا شماره موبایل خود را وارد کنید
          </p>
        </CardHeader>

        <CardContent>
          <form id="phoneForm" onSubmit={handleSubmit}>
            <div className="space-y-2 ">
              <p className={labelClassName}>شماره موبایل</p>
              <Input
                type="tel"
                placeholder="مثال: *********۰۹"
                value={phone}
                onChange={(e) => {
                  setPhone(e.target.value);
                  setPhoneError(false);
                }}
                dir="ltr"
                className={
                  inputClassName ||
                  `placeholder:text-Neutral-6 placeholder:text-sm h-10 mb-1 shadow-none ${phoneError ? "border-red-500 focus-visible:ring-red-500" : ""}`
                }
              />
              {error && <p className="text-xs text-red-500 mt-1">{error}</p>}
            </div>
          </form>
        </CardContent>
      </Card>

      {/* Fixed Bottom Section */}
      <div className="pb-6 flex-shrink-0 md:pb-0 md:mt-6">
        <p className="text-xs text-center mb-6">
          ورود شما به معنای پذیرش{" "}
          <Link href="/#" className="text-Primary-6 font-medium">
            قوانین و مقررات هانیل
          </Link>{" "}
          است
        </p>
        <Button
          form="phoneForm"
          className={buttonClassName || "w-full bg-Primary-6 text-white h-12"}
          type="submit"
          disabled={loading}
        >
          {loading ? "در حال پردازش..." : "تایید و دریافت کد"}
        </Button>
        <div className={separatorClassName || "flex items-center gap-2 m-6"}>
          <Separator className="flex-1" />
          <span className="text-xs text-muted-foreground px-2">یا</span>
          <Separator className="flex-1" />
        </div>
        <Button
          variant="outline"
          className={
            googleButtonClassName ||
            "w-full bg-white border-Primary-6 text-Primary-6 h-12"
          }
          onClick={handleGoogleLogin}
          disabled={loading}
        >
          <Google />
          ورود یا ثبت نام با گوگل
        </Button>
      </div>
    </>
  );
};
