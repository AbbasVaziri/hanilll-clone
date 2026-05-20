// Authentication constants

export const ERROR_MESSAGES = {
  PHONE_REQUIRED: "لطفا شماره موبایل خود را وارد کنید",
  PHONE_INVALID: "لطفا یک شماره موبایل معتبر وارد کنید (مثال: ۰۹۱۲۳۴۵۶۷۸۹)",
  OTP_INCOMPLETE: "لطفا کد تایید ۴ رقمی را کامل وارد کنید",
  OTP_INVALID: "کد وارد شده صحیح نیست. لطفا مجددا تلاش کنید.",
  NAME_REQUIRED: "لطفا نام خود را وارد کنید",
  FAMILY_REQUIRED: "لطفا نام خانوادگی خود را وارد کنید",
  TOKEN_NOT_RECEIVED: "توکن احراز هویت دریافت نشد",
  TOKEN_NOT_FOUND: "توکن احراز هویت یافت نشد",
  USER_DATA_NOT_AVAILABLE: "اطلاعات کاربر در دسترس نیست",
  USER_INFO_NOT_RECEIVED: "اطلاعات کاربر دریافت نشد",
  PROFILE_UPDATE_ERROR: "خطا در ثبت اطلاعات. لطفا مجددا تلاش کنید.",
  OTP_SEND_ERROR: "خطا در ارسال کد تایید. لطفا مجددا تلاش کنید.",
  USER_INFO_ERROR: "خطا در دریافت اطلاعات کاربر",
} as const;

export const VALIDATION_RULES = {
  PHONE_REGEX: /^09[0-9]{9}$/,
  NAME_REGEX: /^[a-zA-Z\u0600-\u06FF\u0590-\u05FF\s]*$/,
  OTP_LENGTH: 4,
  COUNTDOWN_DURATION: 120,
} as const;

export const AUTH_STEPS = {
  PHONE: "phone",
  VERIFICATION: "verification",
  PROFILE: "profile",
} as const;

export type AuthStep = (typeof AUTH_STEPS)[keyof typeof AUTH_STEPS];
