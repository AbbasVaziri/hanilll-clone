// Utility functions for authentication

export const toArabicNumerals = (num: string | null | undefined): string => {
  if (num === null || num === undefined || num === "") return "";

  const arabicNumbers = ["۰", "۱", "۲", "۳", "۴", "۵", "۶", "۷", "۸", "۹"];
  return String(num).replace(/[0-9]/g, (w) => arabicNumbers[+w]);
};

export const isValidPhone = (phoneNumber: string): boolean => {
  const iranianMobileRegex = /^09[0-9]{9}$/;
  return iranianMobileRegex.test(phoneNumber);
};

export const formatTime = (seconds: number): string => {
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;
  return `${minutes}:${remainingSeconds.toString().padStart(2, "0")}`;
};

export const isValidName = (value: string): boolean => {
  // Allow Persian/Arabic letters, English letters, and spaces (no numbers)
  const nameRegex = /^[a-zA-Z\u0600-\u06FF\u0590-\u05FF\s]*$/;
  return nameRegex.test(value);
};

export const isValidRedirectUrl = (url: string): boolean => {
  const isHanilLife = /^https?:\/\/([a-zA-Z0-9-]+\.)*hanil\.life(\/|$)/i.test(
    decodeURIComponent(url),
  );
  return isHanilLife || url.startsWith("/");
};
