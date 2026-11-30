// src/constants/contact.js
/**
 * Single source of truth for clinic contact details.
 * Falls back to default '021-88888888' if environment variable is not defined.
 */

import { toPersianDigits } from '../utils/jalaliDateUtils';

const RAW_PHONE = import.meta.env.VITE_CLINIC_PHONE || '021-88679401';

// Cleaned digits for tel: links (e.g., '02188679401')
export const CLINIC_PHONE_TEL = RAW_PHONE.replace(/[^\d+]/g, '');

// Human-readable formatted display in Persian digits (e.g., '۰۲۱ - ۸۸۶۷ ۹۴۰۱')
const rawFormatted = RAW_PHONE.includes(' - ')
  ? RAW_PHONE
  : RAW_PHONE.replace(/^(\d{3})-?(\d{4})(\d{4})$/, '$1 - $2 $3');

export const CLINIC_PHONE_DISPLAY = toPersianDigits(rawFormatted);

export const CLINIC_ADDRESS =
  'خیابان ولیعصر، خیابان دوم (روبروی بیمارستان دی)، پلاک ۱، طبقه دوم غربی';

export const CLINIC_PHONES = [
  { display: '۰۲۱-۸۸۶۷۹۴۰۱', tel: '02188679401' },
  { display: '۰۲۱-۸۸۶۷۱۴۷۵', tel: '02188671475' },
];

export const CLINIC_SMS = {
  display: '۰۹۱۹-۰۴۴۷۲۱۱',
  href: 'sms:09190447211',
};
