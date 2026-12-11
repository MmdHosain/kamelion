// src/components/admin/articles/ExternalArticleFields.jsx
import React from 'react';
import { ExternalLink, Globe, Link2 } from 'lucide-react';

/**
 * Modular form section for external (hyperlinked) articles in AdminArticleEditor.
 */
const ExternalArticleFields = ({
  externalUrl,
  onExternalUrlChange,
  sourceName,
  onSourceNameChange,
}) => {
  return (
    <div className="bg-white p-3.5 sm:p-5 rounded-2xl sm:rounded-3xl border border-primary/15 shadow-xs space-y-4">
      <div className="flex items-center gap-2 border-b border-slate-100 pb-2.5">
        <div className="w-8 h-8 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
          <ExternalLink className="w-4 h-4" />
        </div>
        <div>
          <h3 className="text-xs sm:text-sm font-bold text-slate-800">
            مشخصات مقاله خارجی (لینک به سایت معتبر)
          </h3>
          <p className="text-[11px] text-slate-500 font-medium">
            کاربر پس از کلیک روی بنر و تایید انتقال، به این آدرس در تب جدید هدایت می‌شود.
          </p>
        </div>
      </div>

      {/* External URL */}
      <div className="space-y-1.5">
        <label className="block text-xs font-bold text-slate-700">
          لینک مستقیم مقاله (URL) <span className="text-rose-500">*</span>
        </label>
        <div className="relative">
          <Link2 className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="url"
            dir="ltr"
            placeholder="https://pubmed.ncbi.nlm.nih.gov/..."
            value={externalUrl}
            onChange={(e) => onExternalUrlChange(e.target.value)}
            className="w-full text-xs sm:text-sm pl-10 pr-4 py-3 rounded-2xl border border-slate-200 focus:outline-none focus:border-primary text-slate-800 font-mono bg-slate-50/40"
          />
        </div>
        <p className="text-[11px] text-slate-400 font-medium">
          آدرس باید با <span className="font-mono">https://</span> یا <span className="font-mono">http://</span> شروع شود.
        </p>
      </div>

      {/* Source / Publisher Name */}
      <div className="space-y-1.5">
        <label className="block text-xs font-bold text-slate-700">
          نام سایت یا ژورنال منتشرکننده (اختیاری)
        </label>
        <div className="relative">
          <Globe className="w-4 h-4 text-slate-400 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            dir="auto"
            placeholder="مثال: PubMed، ScienceDirect، خبرآنلاین..."
            value={sourceName}
            onChange={(e) => onSourceNameChange(e.target.value)}
            className="w-full text-xs sm:text-sm pr-10 pl-4 py-3 rounded-2xl border border-slate-200 focus:outline-none focus:border-primary text-slate-800 font-medium"
          />
        </div>
      </div>
    </div>
  );
};

export default ExternalArticleFields;
