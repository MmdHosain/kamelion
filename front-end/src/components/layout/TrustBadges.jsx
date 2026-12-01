import React from 'react';
import { ShieldCheck, Award, ExternalLink } from 'lucide-react';
import { DOCTOR_IRIMC, CLINIC_MOJAVEZ } from '../../constants/clinicCredentials';

/**
 * Verifiable official medical and licensing trust badges for the clinic footer.
 */
const TrustBadges = () => {
  return (
    <div className="flex flex-wrap items-center justify-center gap-2.5">
      <a
        href={DOCTOR_IRIMC.url}
        target="_blank"
        rel="noopener noreferrer"
        title="استعلام آنلاین شماره نظام پزشکی دکتر نگار معشوری"
        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/70 border border-primary/20 text-xs font-bold text-textDark/85 hover:text-primary hover:border-primary/40 transition-colors shadow-2xs"
      >
        <Award className="w-3.5 h-3.5 text-primary shrink-0" />
        <span>نظام پزشکی: {DOCTOR_IRIMC.number}</span>
        <ExternalLink className="w-3 h-3 opacity-60 shrink-0" />
      </a>

      <a
        href={CLINIC_MOJAVEZ.url}
        target="_blank"
        rel="noopener noreferrer"
        title={`استعلام برخط ${CLINIC_MOJAVEZ.title} در درگاه ملی مجوزهای کشور`}
        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/70 border border-primary/20 text-xs font-bold text-textDark/85 hover:text-primary hover:border-primary/40 transition-colors shadow-2xs"
      >
        <ShieldCheck className="w-3.5 h-3.5 text-primary shrink-0" />
        <span>شناسه مجوز: {CLINIC_MOJAVEZ.trackingCode}</span>
        <ExternalLink className="w-3 h-3 opacity-60 shrink-0" />
      </a>
    </div>
  );
};

export default TrustBadges;
