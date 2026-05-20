export const FileValidator = {
  validateSize(file: File, maxSizeBytes: number): string | null {
    if (file.size > maxSizeBytes) {
      return `حجم فایل باید کمتر از ${Math.round(maxSizeBytes / (1024 * 1024))} مگابایت باشد.`;
    }
    return null;
  },

  validateExtension(file: File, allowedExtensions: string[]): string | null {
    if (!allowedExtensions || allowedExtensions.length === 0) return null;
    const ext = file.name.split(".").pop()?.toLowerCase() || "";
    if (!allowedExtensions.includes(ext)) {
      return `فرمت فایل نامعتبر است. فرمت‌های مجاز: ${allowedExtensions.join(", ")}`;
    }
    return null;
  },

  validate(
    file: File,
    maxSizeMB: number = 1,
    allowedExtensions: string[] = [],
  ): string | null {
    const maxSizeBytes = (maxSizeMB ?? 1) * 1024 * 1024;
    const sizeErr = this.validateSize(file, maxSizeBytes);
    if (sizeErr) return sizeErr;
    const extErr = this.validateExtension(file, allowedExtensions);
    if (extErr) return extErr;
    return null;
  },
};

export const formatFileSize = (bytes: number): string => {
  if (!bytes) return "0 B";
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
};
