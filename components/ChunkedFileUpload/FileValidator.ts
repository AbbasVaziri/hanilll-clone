export class FileValidator {
  static validateFile(
    file: File,
    maxFileSize: number,
    allowedTypes: string[]
  ): string | null {
    if (file.size > maxFileSize) {
      return `File too large. Maximum size: ${Math.round(maxFileSize / (1024 * 1024))}MB`;
    }

    if (allowedTypes.length > 0) {
      const fileType = file.type;
      if (!allowedTypes.includes(fileType)) {
        return `Unsupported file type. Allowed types: ${allowedTypes.join(', ')}`;
      }
    }

    return null;
  }
}