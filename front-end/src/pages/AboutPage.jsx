import React from 'react';
import { Award, GraduationCap, BookOpen, Stethoscope, CheckCircle2, ShieldCheck, HeartPulse, ArrowLeft, Bot, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import SEO, { SITE_URL } from '../components/seo/SEO';
import { DOCTOR_IRIMC } from '../constants/clinicCredentials';

const physicianSchema = {
  '@context': 'https://schema.org',
  '@type': 'Physician',
  '@id': `${SITE_URL}/#physician`,
  name: 'دکتر نگار معشوری',
  jobTitle: 'متخصص جراحی عمومی و فلوشیپ فوق‌تخصصی بیماری‌ها و جراحی پستان',
  medicalSpecialty: [
    'SurgicalOncology',
    'GeneralSurgery',
    'PlasticSurgery',
  ],
  description:
    'فلوشیپ فوق‌تخصصی بیماری‌ها و جراحی پستان، انکوپلاستی و بازسازی پستان، تشخیص و درمان ضایعات بدخیم و خوش‌خیم.',
  url: `${SITE_URL}/about`,
  alumniOf: {
    '@type': 'CollegeOrUniversity',
    name: 'دانشگاه علوم پزشکی تهران',
  },
  sameAs: [
    'https://rimaclinic.com',
    'https://linkedin.com',
  ],
  worksFor: {
    '@type': 'MedicalClinic',
    '@id': `${SITE_URL}/#clinic`,
    name: 'کلینیک تخصصی پستان دکتر نگار معشوری',
    url: SITE_URL,
  },
};

const AboutPage = () => {
  return (
    <main
      className="flex-grow flex flex-col items-center w-full pt-28 md:pt-32 pb-20"
      style={{ animation: 'fadeIn 0.6s ease-out forwards' }}
    >
      <SEO
        title="بیوگرافی و سوابق علمی دکتر نگار معشوری"
        description="سوابق علمی، مدارک تخصصی، دوره‌ها و افتخارات دکتر نگار معشوری — متخصص جراحی عمومی و فلوشیپ فوق‌تخصصی بیماری‌ها و جراحی پستان."
        url="/about"
        schema={physicianSchema}
      />
      <div className="glass-panel fade-section is-visible">
        {/* Top Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary border border-primary/20 px-3.5 py-1 rounded-full text-xs font-bold mb-3 shadow-2xs">
            <Stethoscope className="w-3.5 h-3.5" />
            <a href={DOCTOR_IRIMC.url} target="_blank" rel="noopener noreferrer" className="hover:underline">شماره نظام پزشکی: {DOCTOR_IRIMC.number} | فلوشیپ جراحی پستان</a>
          </div>
          <h1 className="text-3xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-l from-primary to-primary-dark mb-4">
            دکتر نگار معشوری
          </h1>
          <p className="text-primary font-bold text-lg md:text-xl">
            متخصص جراحی عمومی و فلوشیپ فوق‌تخصصی بیماری‌ها و جراحی پستان
          </p>
        </div>

        {/* Bio & Intro Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center mb-12">
          <div className="md:col-span-1 flex justify-center">
            <div className="relative w-56 h-56 md:w-64 md:h-64 rounded-[2.5rem] bg-gradient-to-br from-primary/20 to-primary-dark/20 border border-primary/30 flex items-center justify-center shadow-xl p-4">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.2"
                className="w-32 h-32 text-primary"
              >
                <circle cx="12" cy="8" r="4" />
                <path d="M4 20c0-4.4 3.6-7 8-7s8 2.6 8 7" />
              </svg>
            </div>
          </div>

          <div className="md:col-span-2 text-textDark/85 text-base md:text-lg leading-relaxed font-medium flex flex-col gap-4">
            <p>
              دکتر نگار معشوری، متولد بندرماهشهر در استان خوزستان در سال ۱۳۶۲ و بزرگشده استان اصفهان به دلیل جنگ تحمیلی، از پزشکان متخصص در حوزه بیماریهای پستان و جراحی پستان هستند.
            </p>
            <p>
              ایشان دوران تحصیلات متوسطه خود را در دبیرستان فرزانگان امین اصفهان(تیزهوشان) با معدل نهایی ۱۹/۲۰ به پایان رساند و در کنکور سراسری سال ۱۳۸۰ با کسب رتبه ۴۳، در رشته پزشکی دانشگاه علوم پزشکی تهران پذیرفته شدند.
            </p>
            <p>
              پس از اتمام دوره پزشکی عمومی در سال ۱۳۸۸ با معدل ۱۸.۰۴، در آزمون دستیاری تخصصی پزشکی شرکت کردند و با کسب رتبه ۴۷ در رشته جراحی عمومی دانشگاه علوم پزشکی تهران به عنوان نفر اول پذیرفته شدند. ایشان در سال ۱۳۹۲ موفق به اخذ بورد تخصصی جراحی عمومی با رتبه هفتم شدند.
            </p>
            <p>
              دکتر معشوری پس از گذراندن دوره تعهد عمومی و تخصصی در استانهای مختلف کشور،و بخشی از آن  بهعنوان هیئت علمی دانشگاه علوم پزشکی تهران،در سال ۱۳۹۷ در دوره فلوشیپ تخصصی جراحی پستان  دانشگاه علوم پزشکی تهران پذیرفته شدند و پس از اتمام این دوره در اسفند ۱۳۹۸،از سال ۱۳۹۹فعالیت های درمانی خود رو به طور فوق تخصصی بر روی تشخیص، درمان و جراحی بیماریهای پستان متمرکز کردند.
            </p>
            <p>
              سوابق علمی و پژوهشی ایشان شامل حضور در کنفرانسها و همایشهای علمی، ارائه سخنرانی و اداره پانل و چاپ مقالات تخصصی به شرح زیر است
            </p>
          </div>
        </div>

        {/* Credentials & Education */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
          <div className="bg-white/60 border border-primary/20 p-6 md:p-8 rounded-3xl shadow-sm">
            <h3 className="text-lg font-bold text-textDark mb-5 flex items-center gap-2">
              <GraduationCap className="w-6 h-6 text-primary" />
              سوابق تحصیلی و دانشگاهی
            </h3>
            <ul className="flex flex-col gap-3.5 text-sm md:text-base text-textDark/80 font-medium">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <span>فلوشیپ فوق‌تخصصی جراحی پستان از دانشگاه علوم پزشکی تهران</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <span>دارای بورد تخصصی جراحی عمومی از دانشگاه علوم پزشکی تهران</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <span>فارغ‌التحصیل دوره دکترای پزشکی عمومی از دانشگاه علوم پزشکی تهران</span>
              </li>
            </ul>
          </div>

          <div className="bg-white/60 border border-primary/20 p-6 md:p-8 rounded-3xl shadow-sm">
            <h3 className="text-lg font-bold text-textDark mb-5 flex items-center gap-2">
              <Award className="w-6 h-6 text-primary" />
              عضویت‌های علمی و بین‌المللی
            </h3>
            <ul className="flex flex-col gap-3.5 text-sm md:text-base text-textDark/80 font-medium">
              <li className="flex items-start gap-2.5">
                <ShieldCheck className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <span>عضو انجمن جراحان پستان ایران</span>
              </li>
              {/* <li className="flex items-start gap-2.5">
                <ShieldCheck className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <span>عضو جامعه جراحان عمومی و بین‌المللی</span>
              </li> */}
              <li className="flex items-start gap-2.5">
                <ShieldCheck className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <span>مولف مقالات متعدد پژوهشی در ژورنال‌های معتبر ISI</span>
              </li>
            </ul>
          </div>
        </div>

        {/* AI Triage & Clinical Oversight (E-E-A-T & Medical Transparency) */}
        <div className="bg-white/80 border border-primary/25 p-6 md:p-8 rounded-3xl shadow-sm mb-10">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-2xl bg-primary/10 text-primary flex items-center justify-center font-bold">
              <Bot className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-textDark">
                سامانه هوشمند تریاژ و نظارت بالینی
              </h3>
              <span className="text-xs text-primary font-semibold">تلفیق هوش مصنوعی با پروتکل‌های علمی جراحی پستان</span>
            </div>
          </div>
          <p className="text-sm md:text-base text-textDark/80 leading-relaxed font-medium">
            دستیار هوشمند به منظور راهنمایی اولیه مراجعین، پاسخ به دغدغه‌های پرتکرار و تسهیل غربالگری زودهنگام بیماری‌های پستان راه‌اندازی گردیده است. تمامی سناریوها و الگوریتم‌های ارزیابی علائم این سامانه به طور مستقیم توسط دکتر نگار معشوری تدوین شده و به صورت مستمر بر اساس تازه‌ترین گایدلاین‌های انکولوژی و جراحی پستان بازبینی و اعتبارسنجی بالینی می‌شوند.
          </p>
        </div>

        {/* Philosophy */}
        <div className="bg-gradient-to-r from-primary/15 to-primary-dark/15 border border-primary/30 p-6 md:p-8 rounded-3xl text-center mb-8">
          <HeartPulse className="w-10 h-10 text-primary mx-auto mb-3" />
          <h4 className="text-xl font-bold text-textDark mb-2">تعهد به آرامش و سلامت شما</h4>
          <p className="text-textDark/80 max-w-2xl mx-auto text-sm md:text-base leading-relaxed">
            «هدف ما تنها درمان بیماری نیست، بلکه حفظ کیفیت زندگی، اعتماد به نفس و آرامش خاطر هر یک از مراجعین در محیطی حرفه‌ای و امن است.»
          </p>
        </div>

        {/* Back to Home Button */}
        <div className="flex justify-center mt-4 pb-4">
          <Link
            to="/"
            className="flex items-center gap-2 text-primary hover:text-primary-dark font-bold bg-white/70 px-6 py-3 rounded-full border border-primary/30 hover:border-primary/60 transition-all shadow-sm hover:shadow-md"
          >
            بازگشت به صفحه اصلی
            <ArrowLeft className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </main>
  );
};

export default AboutPage;
