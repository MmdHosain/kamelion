import React from 'react';
import { MapPin, Phone, MessageSquare, Clock, CalendarDays } from 'lucide-react';
import { CLINIC_ADDRESS, CLINIC_PHONES, CLINIC_SMS } from '../../constants/contact';

const WORKING_HOURS = [
  { day: 'شنبه', hours: '۱۶:۰۰ الی ۲۰:۰۰' },
  { day: 'دوشنبه', hours: '۱۳:۰۰ الی ۲۱:۰۰' },
  { day: 'سه‌شنبه', hours: '۱۶:۰۰ الی ۲۰:۰۰' },
];

const ContactHoursSection = () => {
  return (
    <section id="contact" className="glass-panel fade-section">
      <div className="text-xs md:text-sm text-primary font-bold tracking-wider mb-1.5 uppercase">
        مسیرهای ارتباطی
      </div>
      <h2 className="text-2xl md:text-4xl font-bold mb-8 text-transparent bg-clip-text bg-gradient-to-l from-primary to-primary-dark">
        تماس و ساعات کاری مطب
      </h2>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Contact Info Cards */}
        <div className="flex flex-col gap-4">
          <div className="flex items-start gap-4 p-4 md:p-5 rounded-3xl bg-gradient-to-br from-white/70 to-white/30 border border-primary/20 hover:bg-white shadow-sm transition-all">
            <div className="bg-white/80 border border-primary/15 p-3 rounded-2xl text-primary shrink-0 shadow-sm">
              <MapPin className="w-6 h-6" />
            </div>
            <div className="flex flex-col gap-1 mt-0.5">
              <strong className="text-textDark font-bold text-base">آدرس مطب</strong>
              <span className="text-sm text-textDark/80 font-medium leading-relaxed">
                {CLINIC_ADDRESS}
              </span>
            </div>
          </div>

          <div className="flex items-start gap-4 p-4 md:p-5 rounded-3xl bg-gradient-to-br from-white/70 to-white/30 border border-primary/20 hover:bg-white shadow-sm transition-all">
            <div className="bg-white/80 border border-primary/15 p-3 rounded-2xl text-primary shrink-0 shadow-sm">
              <Phone className="w-6 h-6" />
            </div>
            <div className="flex flex-col gap-2 mt-0.5">
              <strong className="text-textDark font-bold text-base">تلفن نوبت‌دهی و پشتیبانی</strong>
              <div className="flex flex-col gap-1.5 items-start">
                {CLINIC_PHONES.map(({ display, tel }) => (
                  <a
                    key={tel}
                    href={`tel:${tel}`}
                    className="text-primary hover:text-primary-dark font-bold text-base tracking-wide tabular-nums transition-colors inline-block text-right"
                    dir="ltr"
                  >
                    {display}
                  </a>
                ))}
                <a
                  href={CLINIC_SMS.href}
                  className="inline-flex items-center gap-2 text-primary hover:text-primary-dark font-bold text-sm md:text-base tabular-nums transition-colors pt-0.5"
                >
                  <span className="inline-flex items-center gap-1 bg-primary/10 text-primary-dark px-2 py-0.5 rounded-lg text-xs font-bold">
                    <MessageSquare className="w-3.5 h-3.5" />
                    پیامک (SMS)
                  </span>
                  <span dir="ltr" className="tracking-wide">
                    {CLINIC_SMS.display}
                  </span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Working Hours Card */}
        <div className="bg-white/50 border border-primary/20 shadow-sm rounded-3xl p-6 md:p-8 flex flex-col justify-center backdrop-blur-md">
          <h3 className="text-lg md:text-xl font-bold mb-6 flex items-center gap-3 text-textDark">
            <Clock className="w-6 h-6 text-primary" />
            برنامه حضور پزشک در مطب
          </h3>

          <ul className="flex flex-col gap-4 text-sm text-textDark/85">
            {WORKING_HOURS.map(({ day, hours }) => (
              <li
                key={day}
                className="flex justify-between items-center border-b border-primary/15 pb-3.5"
              >
                <span className="font-bold text-textDark flex items-center gap-2">
                  <CalendarDays className="w-4 h-4 text-primary" />
                  {day}
                </span>
                <span className="bg-white/90 text-primary-dark border border-primary/15 px-3.5 py-1 rounded-xl font-bold text-xs md:text-sm tabular-nums shadow-sm">
                  {hours}
                </span>
              </li>
            ))}

            <li className="flex justify-between items-center text-textDark/60 pt-1">
              <span className="font-medium">جمعه و ایام تعطیل رسمی</span>
              <span className="text-xs font-bold text-textDark/60">
                تعطیل
              </span>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
};

export default ContactHoursSection;
