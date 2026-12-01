import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Calendar, ArrowLeft } from 'lucide-react';
import SEO from '../components/seo/SEO';
import {
  PRIVACY_LAST_UPDATED,
  PRIVACY_INTRO,
  PRIVACY_SECTIONS,
} from '../data/privacyContent';

/**
 * Dedicated page for clinic website Privacy Policy.
 */
const PrivacyPolicyPage = () => {
  return (
    <main className="flex-grow flex flex-col items-center w-full pt-28 md:pt-32 pb-20">
      <SEO
        title="سیاست حفظ حریم خصوصی و محرمانگی اطلاعات"
        description="سیاست حفظ حریم خصوصی، محرمانگی اطلاعات پزشکی بیماران و امنیت داده‌ها در وب‌سایت کلینیک تخصصی جراحی پستان دکتر نگار معشوری."
        url="/privacy-policy"
      />

      <div className="glass-panel fade-section is-visible">
        {/* Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-1.5 text-xs md:text-sm text-primary font-bold tracking-wider mb-2">
            <ShieldCheck className="w-4 h-4" />
            <span>محرمانگی و امنیت اطلاعات</span>
          </div>
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-black text-transparent bg-clip-text bg-gradient-to-l from-primary to-primary-dark mb-4">
            سیاست حفظ حریم خصوصی بیماران
          </h1>
          <div className="inline-flex items-center gap-2 text-xs md:text-sm bg-primary/10 text-primary font-bold px-3.5 py-1.5 rounded-full">
            <Calendar className="w-4 h-4" />
            <span>تاریخ اجرا و آخرین به‌روزرسانی: {PRIVACY_LAST_UPDATED}</span>
          </div>
        </div>

        {/* Introduction */}
        <div className="bg-white/70 border border-primary/20 rounded-3xl p-5 md:p-6 mb-6 shadow-sm">
          <h2 className="text-base md:text-lg font-extrabold text-primary-dark mb-2">
            مقدمه و تعهد قانونی
          </h2>
          <p className="text-textDark/85 text-sm md:text-base leading-relaxed font-medium">
            {PRIVACY_INTRO}
          </p>
        </div>

        {/* Articles */}
        <div className="flex flex-col gap-4 mb-10">
          {PRIVACY_SECTIONS.map((section) => (
            <section
              key={section.id}
              aria-labelledby={`privacy-${section.id}`}
              className="bg-white/65 border border-primary/20 rounded-3xl p-5 md:p-6 shadow-sm"
            >
              <h2
                id={`privacy-${section.id}`}
                className="text-base md:text-lg font-extrabold text-textDark mb-3"
              >
                {section.title}
              </h2>
              {section.intro && (
                <p className="text-textDark/85 text-sm md:text-base leading-relaxed font-medium mb-2.5">
                  {section.intro}
                </p>
              )}
              <div className="flex flex-col gap-2.5 text-textDark/85 text-sm md:text-base leading-relaxed font-medium">
                {section.clauses.map((clause, idx) => (
                  <p key={idx}>{clause}</p>
                ))}
              </div>
            </section>
          ))}
        </div>

        {/* Footer CTA */}
        <div className="bg-white/50 border border-primary/20 p-6 md:p-8 rounded-3xl text-center shadow-sm backdrop-blur-sm">
          <p className="text-textDark/80 text-sm md:text-base font-medium mb-4">
            برای اطلاع از ضوابط نوبت‌دهی و استفاده از خدمات وب‌سایت، صفحه شرایط استفاده را مطالعه کنید.
          </p>
          <Link
            to="/terms-of-use"
            className="inline-flex items-center gap-2 bg-primary hover:bg-primary-dark text-white font-bold px-6 py-3 rounded-2xl transition-colors shadow-sm text-sm md:text-base"
          >
            <span>مشاهده شرایط و قوانین استفاده</span>
            <ArrowLeft className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </main>
  );
};

export default PrivacyPolicyPage;
