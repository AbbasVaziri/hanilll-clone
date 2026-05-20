// Validation utility functions

/**
 * Checks if a string contains Persian characters
 * @param text - The text to check
 * @returns true if Persian characters are found, false otherwise
 */
export const containsPersianChars = (text: string): boolean => {
  // Persian Unicode range: U+0600-U+06FF (Arabic) and U+FB50-U+FDFF (Arabic Presentation Forms-A)
  // Also includes some additional Persian-specific characters
  const persianRegex = /[\u0600-\u06FF\uFB50-\uFDFF\uFE70-\uFEFF\u0750-\u077F]/;
  return persianRegex.test(text);
};

/**
 * Validates username format
 * @param username - The username to validate
 * @returns An object with isValid boolean and error message if invalid
 */
export const validateUsername = (
  username: string,
): { isValid: boolean; error?: string } => {
  if (!username || username.trim().length === 0) {
    return { isValid: false, error: "نام کاربری الزامی است" };
  }

  if (containsPersianChars(username)) {
    return {
      isValid: false,
      error: "نام کاربری نمی‌تواند شامل حروف فارسی باشد",
    };
  }

  // Only allow English letters, numbers, underscores, hyphens, and dots
  const usernameRegex = /^[a-zA-Z0-9_.-]+$/;
  if (!usernameRegex.test(username)) {
    return {
      isValid: false,
      error:
        "نام کاربری فقط می‌تواند شامل حروف انگلیسی، اعداد، خط تیره، نقطه و زیرخط باشد",
    };
  }

  if (username.length < 3) {
    return { isValid: false, error: "نام کاربری باید حداقل 3 کاراکتر باشد" };
  }

  if (username.length > 40) {
    return {
      isValid: false,
      error: "نام کاربری نمی‌تواند بیشتر از 40 کاراکتر باشد",
    };
  }

  return { isValid: true };
};

/**
 * Filters out Persian characters from text
 * @param text - The text to filter
 * @returns Text with Persian characters removed
 */
export const filterPersianChars = (text: string): string => {
  return text.replace(
    /[\u0600-\u06FF\uFB50-\uFDFF\uFE70-\uFEFF\u0750-\u077F]/g,
    "",
  );
};
