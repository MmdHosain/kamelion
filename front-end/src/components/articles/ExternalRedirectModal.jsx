// src/components/articles/ExternalRedirectModal.jsx
import React, { useEffect } from 'react';
import { ExternalLink, X, Globe } from 'lucide-react';

/**
 * Confirmation modal shown before redirecting the user to an external article URL in a new tab.
 */
const ExternalRedirectModal = ({ article, onClose, onConfirm }) => {
  useEffect(() => {
    if (!article) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose?.();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [article, onClose]);

  if (!article) return null;

  const targetUrl = article.external_url || '';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-fadeIn"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="external-redirect-title"
    >
      <div
        className="bg-white w-full max-w-md rounded-3xl border border-primary/20 shadow-2xl p-6 space-y-5 relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 left-4 p-1.5 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
          aria-label="بستن"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
            <ExternalLink className="w-6 h-6" />
          </div>
          <div>
            <h3 id="external-redirect-title" className="text-base font-black text-slate-800">
              انتقال به سایت منبع
            </h3>
            {article.source_name && (
              <p className="text-xs text-primary font-bold inline-flex items-center gap-1 mt-0.5">
                <Globe className="w-3.5 h-3.5" />
                {article.source_name}
              </p>
            )}
          </div>
        </div>

        <div className="space-y-2.5 text-sm text-slate-600 leading-relaxed font-medium">
          <p>
            با کلیک روی این مورد به صفحه دیگری با آدرس زیر منتقل می‌شوید. آیا ادامه می‌دهید؟
          </p>
          <div
            dir="ltr"
            className="bg-slate-50 border border-slate-200 rounded-2xl p-3 text-xs font-mono text-slate-700 break-all max-h-24 overflow-y-auto"
          >
            {targetUrl}
          </div>
        </div>

        <div className="flex items-center justify-end gap-2.5 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 rounded-2xl text-xs font-bold text-slate-600 bg-slate-100 hover:bg-slate-200 transition-colors cursor-pointer"
          >
            خیر
          </button>
          <button
            type="button"
            onClick={() => onConfirm?.(targetUrl)}
            className="px-5 py-2.5 rounded-2xl text-xs font-bold text-white bg-primary hover:bg-primary-dark shadow-md shadow-primary/20 inline-flex items-center gap-1.5 transition-all cursor-pointer"
          >
            بله، ادامه می‌دهم
            <ExternalLink className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ExternalRedirectModal;
