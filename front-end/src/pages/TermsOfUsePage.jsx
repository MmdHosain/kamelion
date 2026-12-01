import React from 'react';
import { Link } from 'react-router-dom';
import { FileText, Calendar, ArrowLeft } from 'lucide-react';
import SEO from '../components/seo/SEO';
import {
  TERMS_LAST_UPDATED,
  TERMS_INTRO,
  TERMS_SECTIONS,
} from '../data/termsContent';

/**
 * Dedicated page for clinic website Terms and Conditions.
 */
const TermsOfUsePage = () => {
  return (
    <main className="flex-grow flex flex-col items-center w-full pt-28 md:pt-32 pb-20">
      <SEO
        title="شرایط و قوانین استفاده از خدمات"
        description="شرایط و قوانین استفاده از خدمات وب‌سایت، نوبت‌دهی آنلاین و مشاوره هوشمند کلینیک تخصصی جراحی پستان دکتر نگار معشوری."
        url="/terms-of-use"
      />

      <div className="glass-panel fade-section is-visible">
        {/* Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-1.5 text-xs md:text-sm text-primary font-bold tracking-wider mb-2">
            <FileText className="w-4 h-4" />
            <span>ضوابط قانونی</span>
          </div>
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-black text-transparent bg-clip-text bg-gradient-to-l from-primary to-primary-dark mb-4">
            شرایط و قوانین استفاده از خدمات
          </h1>
          <div className="inline-flex items-center gap-2 text-xs md:text-sm bg-primary/10 text-primary font-bold px-3.5 py-1.5 rounded-full">
            <Calendar className="w-4 h-4" />
            <span>آخرین به‌روزرسانی: {TERMS_LAST_UPDATED}</span>
          </div>
        </div>

        {/* Introduction */}
        <div className="bg-white/70 border border-primary/20 rounded-3xl p-5 md:p-6 mb-6 shadow-sm">
          <h2 className="text-base md:text-lg font-extrabold text-primary-dark mb-2">
            مقدمه و پذیرش شرایط
          </h2>
          <p className="text-textDark/85 text-sm md:text-base leading-relaxed font-medium">
            {TERMS_INTRO}
          </p>
        </div>

        {/* Articles */}
        <div className="flex flex-col gap-4 mb-10">
          {TERMS_SECTIONS.map((section) => (
            <section
              key={section.id}
              aria-labelledby={`terms-${section.id}`}
              className="bg-white/65 border border-primary/20 rounded-3xl p-5 md:p-6 shadow-sm"
            >
              <h2
                id={`terms-${section.id}`}
                className="text-base md:text-lg font-extrabold text-textDark mb-3"
              >
                {section.title}
              </h2>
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
            برای یافتن پاسخ پرسش‌های رایج درمانی و نوبت‌دهی می‌توانید به بخش سوالات متداول مراجعه کنید.
          </p>
          <Link
            to="/faq"
            className="inline-flex items-center gap-2 bg-primary hover:bg-primary-dark text-white font-bold px-6 py-3 rounded-2xl transition-colors shadow-sm text-sm md:text-base"
          >
            <span>مشاهده سوالات متداول</span>
            <ArrowLeft className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </main>
  );
};

export default TermsOfUsePage;
