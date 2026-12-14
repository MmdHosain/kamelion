// src/components/admin/articles/ImageCompressionModal.jsx
import React, { useState, useEffect } from 'react';
import { Sliders, Check, Trash2, Upload, Loader2, X, Image as ImageIcon } from 'lucide-react';
import { compressImageFile, formatFileSizeMb } from '../../../utils/imageCompression';

const ImageCompressionModal = ({
  isOpen,
  file,
  showAltInput = false,
  onConfirmCompressed,
  onSendOriginal,
  onDelete,
}) => {
  const [qualityPercent, setQualityPercent] = useState(75);
  const [altText, setAltText] = useState('');
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState(null);
  const [previewUrl, setPreviewUrl] = useState('');

  useEffect(() => {
    if (!isOpen || !file) {
      setResult(null);
      setPreviewUrl('');
      setAltText('');
      setError('');
      return;
    }

    let cancelled = false;
    let activeUrl = '';

    const runCompression = async () => {
      setProcessing(true);
      setError('');
      try {
        const compressed = await compressImageFile(file, {
          quality: qualityPercent / 100,
          maxWidth: 1600,
        });
        if (cancelled) return;
        activeUrl = URL.createObjectURL(compressed.file);
        setResult(compressed);
        setPreviewUrl((prev) => {
          if (prev) URL.revokeObjectURL(prev);
          return activeUrl;
        });
      } catch (err) {
        if (!cancelled) {
          setError(err?.message || 'خطا در فشرده‌سازی تصویر.');
        }
      } finally {
        if (!cancelled) setProcessing(false);
      }
    };

    const timer = setTimeout(runCompression, 120);

    return () => {
      cancelled = true;
      clearTimeout(timer);
      if (activeUrl) URL.revokeObjectURL(activeUrl);
    };
  }, [isOpen, file, qualityPercent]);

  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  if (!isOpen || !file) return null;

  const savedPercent =
    result && file.size > 0
      ? Math.max(0, Math.round(((file.size - result.compressedSize) / file.size) * 100))
      : 0;

  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl shadow-2xl max-w-xl w-full overflow-hidden border border-primary/15">
        {/* Header */}
        <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/70">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
              <Sliders className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-black text-slate-800">
                تنظیم و کاهش حجم تصویر قبل از ارسال
              </h3>
              <p className="text-[11px] text-slate-500 font-medium">
                میزان کیفیت را تنظیم کنید، خروجی را ببینید و تصمیم بگیرید.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onDelete}
            className="p-1.5 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-200/60 transition-colors cursor-pointer"
            title="بستن و حذف"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="p-5 space-y-4">
          {/* Preview Box */}
          <div className="relative rounded-2xl overflow-hidden border border-slate-200 bg-slate-900/5 aspect-video max-h-60 flex items-center justify-center">
            {processing && (
              <div className="absolute inset-0 z-20 bg-white/70 backdrop-blur-xs flex flex-col items-center justify-center gap-2">
                <Loader2 className="w-6 h-6 text-primary animate-spin" />
                <span className="text-xs font-bold text-slate-700">در حال آماده‌سازی پیش‌نمایش...</span>
              </div>
            )}
            {previewUrl ? (
              <img
                src={previewUrl}
                alt="پیش‌نمایش خروجی فشرده‌شده"
                className="w-full h-full object-contain"
              />
            ) : (
              <ImageIcon className="w-10 h-10 text-slate-300" />
            )}
          </div>

          {/* Size Comparison */}
          <div className="grid grid-cols-3 gap-2 text-center bg-slate-50 p-3 rounded-2xl border border-slate-200/80 text-xs">
            <div>
              <span className="block text-[11px] text-slate-500">حجم اصلی</span>
              <span className="font-bold text-slate-700">{formatFileSizeMb(file.size)}</span>
            </div>
            <div>
              <span className="block text-[11px] text-slate-500">حجم خروجی</span>
              <span className="font-black text-primary">
                {result ? formatFileSizeMb(result.compressedSize) : '...'}
              </span>
            </div>
            <div>
              <span className="block text-[11px] text-slate-500">کاهش حجم</span>
              <span className="font-black text-emerald-600">{savedPercent}٪</span>
            </div>
          </div>

          {/* Quality Slider */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs">
              <label htmlFor="quality-slider" className="font-bold text-slate-700">
                میزان کیفیت تصویر خروجی
              </label>
              <span className="font-black text-primary bg-primary/10 px-2.5 py-0.5 rounded-lg">
                {qualityPercent}٪
              </span>
            </div>
            <input
              id="quality-slider"
              type="range"
              min="30"
              max="95"
              step="5"
              value={qualityPercent}
              onChange={(e) => setQualityPercent(Number(e.target.value))}
              className="w-full accent-primary cursor-pointer h-2 bg-slate-200 rounded-lg"
            />
            <div className="flex justify-between text-[10px] text-slate-400 font-medium">
              <span>حجم کمتر (۳۰٪)</span>
              <span>تعادل استاندارد (۷۵٪)</span>
              <span>کیفیت بالاتر (۹۵٪)</span>
            </div>
          </div>

          {/* Optional Plain-Language Alt Text for Inline Images */}
          {showAltInput && (
            <div className="space-y-1">
              <label className="block text-xs font-bold text-slate-700">
                توضیح کوتاه تصویر (اختیاری)
              </label>
              <input
                type="text"
                value={altText}
                onChange={(e) => setAltText(e.target.value)}
                placeholder="مثلاً: نحوه صحیح معاینه پستان در منزل"
                className="w-full px-3 py-2 text-xs border border-slate-200 rounded-xl focus:outline-none focus:border-primary"
              />
              <p className="text-[11px] text-slate-400">
                این متن در صورت لود نشدن عکس نمایش داده می‌شود و به پیدا شدن مقاله در گوگل کمک می‌کند.
              </p>
            </div>
          )}

          {error && (
            <div className="text-xs text-rose-600 bg-rose-50 border border-rose-200 px-3 py-2 rounded-xl">
              {error}
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="p-4 bg-slate-50 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2">
          <button
            type="button"
            onClick={onDelete}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-rose-200 text-rose-600 bg-rose-50 hover:bg-rose-100 text-xs font-bold transition-colors cursor-pointer"
          >
            <Trash2 className="w-3.5 h-3.5" />
            حذف تصویر
          </button>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => onSendOriginal(file, altText.trim())}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-100 text-slate-700 text-xs font-bold transition-colors cursor-pointer"
            >
              <Upload className="w-3.5 h-3.5" />
              ارسال بدون تغییر به سرور
            </button>

            <button
              type="button"
              disabled={processing || !result?.file}
              onClick={() => onConfirmCompressed(result.file, altText.trim())}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-primary hover:bg-primary-dark disabled:opacity-50 text-white text-xs font-bold shadow-sm transition-colors cursor-pointer"
            >
              <Check className="w-3.5 h-3.5" />
              تایید و استفاده از خروجی
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ImageCompressionModal;
