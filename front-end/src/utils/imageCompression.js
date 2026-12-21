// src/utils/imageCompression.js

/**
 * Compresses an image File in the browser using HTML5 Canvas.
 * Preserves aspect ratio, optionally caps maxWidth, and outputs WebP (with JPEG fallback).
 */
export async function compressImageFile(
  file,
  { quality = 0.75, maxWidth = 1600 } = {}
) {
  const imageUrl = URL.createObjectURL(file);

  try {
    const img = await loadImage(imageUrl);
    let targetWidth = img.naturalWidth || img.width;
    let targetHeight = img.naturalHeight || img.height;

    if (maxWidth && targetWidth > maxWidth) {
      targetHeight = Math.round((targetHeight * maxWidth) / targetWidth);
      targetWidth = maxWidth;
    }

    const canvas = document.createElement('canvas');
    canvas.width = targetWidth;
    canvas.height = targetHeight;

    const ctx = canvas.getContext('2d');
    if (!ctx) {
      throw new Error('مرورگر امکان پردازش تصویر را ندارد.');
    }

    ctx.drawImage(img, 0, 0, targetWidth, targetHeight);

    const outputType = file.type === 'image/png' ? 'image/webp' : 'image/webp';
    const blob = await canvasToBlob(canvas, outputType, quality);

    const baseName = file.name.replace(/\.[^.]+$/, '');
    const ext = blob.type === 'image/webp' ? 'webp' : 'jpg';
    const compressedFile = new File([blob], `${baseName}.${ext}`, {
      type: blob.type,
      lastModified: Date.now(),
    });

    return {
      file: compressedFile,
      originalSize: file.size,
      compressedSize: compressedFile.size,
      width: targetWidth,
      height: targetHeight,
    };
  } finally {
    URL.revokeObjectURL(imageUrl);
  }
}

export function formatFileSizeMb(bytes) {
  if (!bytes || bytes <= 0) return '0 MB';
  const mb = bytes / (1024 * 1024);
  if (mb < 0.1) {
    return `${Math.round(bytes / 1024)} کیلوبایت`;
  }
  return `${mb.toFixed(2)} مگابایت`;
}

function loadImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error('خطا در خواندن فایل تصویر.'));
    img.src = src;
  });
}

function canvasToBlob(canvas, type, quality) {
  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (blob) {
          resolve(blob);
          return;
        }
        // Fallback to JPEG if WebP encoding is unsupported in browser
        canvas.toBlob(
          (jpgBlob) => {
            if (jpgBlob) resolve(jpgBlob);
            else reject(new Error('خطا در فشرده‌سازی تصویر.'));
          },
          'image/jpeg',
          quality
        );
      },
      type,
      quality
    );
  });
}
