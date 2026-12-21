// src/utils/imageUploadPolicy.js
export const STANDARD_IMAGE_SIZE_MB = 5;
export const MAX_IMAGE_SIZE_MB = 10;

export const ALLOWED_IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp'];

const MB_IN_BYTES = 1024 * 1024;

/**
 * Evaluates a selected image file against the 3-tier upload policy:
 *  - tier 'standard' (<= 5 MB): accepted without extra notice
 *  - tier 'compressible' (5 MB < size <= 10 MB): accepted with server-side WebP compression notice
 *  - tier 'rejected' (> 10 MB or invalid MIME): rejected immediately on client
 */
export function evaluateImageUpload(file) {
  if (!file) {
    return { valid: false, tier: 'rejected', error: 'فایلی انتخاب نشده است.', info: '' };
  }

  if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
    return {
      valid: false,
      tier: 'rejected',
      error: 'فرمت فایل مجاز نیست. لطفاً فرمت‌های JPG, PNG یا WebP انتخاب کنید.',
      info: '',
    };
  }

  const sizeMb = file.size / MB_IN_BYTES;

  if (file.size > MAX_IMAGE_SIZE_MB * MB_IN_BYTES) {
    return {
      valid: false,
      tier: 'rejected',
      error: `حجم تصویر (${sizeMb.toFixed(1)} مگابایت) بسیار زیاد است و بیش از سقف مجاز (${MAX_IMAGE_SIZE_MB} مگابایت) می‌باشد. لطفاً تصویر کم‌حجم‌تری انتخاب کنید.`,
      info: '',
    };
  }

  if (file.size > STANDARD_IMAGE_SIZE_MB * MB_IN_BYTES) {
    return {
      valid: true,
      tier: 'compressible',
      error: '',
      info: `حجم تصویر (${sizeMb.toFixed(1)} مگابایت) کمی بیشتر از حد استاندارد (${STANDARD_IMAGE_SIZE_MB} مگابایت) است؛ هنگام ذخیره در سرور به صورت خودکار به فرمت بهینه WebP فشرده می‌شود.`,
    };
  }

  return {
    valid: true,
    tier: 'standard',
    error: '',
    info: '',
  };
}
