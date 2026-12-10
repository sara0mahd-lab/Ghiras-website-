import { Lang } from '../types';

const ARABIC_INDIC_DIGITS = '٠١٢٣٤٥٦٧٨٩';
const EASTERN_ARABIC_DIGITS = '۰۱۲۳۴۵۶۷۸۹';

/**
 * Converts Arabic-Indic (٠-٩) and Eastern Arabic-Indic (۰-۹) digits
 * as well as Arabic decimal separators (٫) to standard Western ASCII digits.
 */
export function normalizeDigits(input: string): string {
  if (!input) return '';
  let result = '';
  for (let i = 0; i < input.length; i++) {
    const ch = input[i];
    const idx1 = ARABIC_INDIC_DIGITS.indexOf(ch);
    if (idx1 !== -1) {
      result += String(idx1);
      continue;
    }
    const idx2 = EASTERN_ARABIC_DIGITS.indexOf(ch);
    if (idx2 !== -1) {
      result += String(idx2);
      continue;
    }
    if (ch === '٫' || ch === '،') {
      result += '.';
      continue;
    }
    result += ch;
  }
  return result;
}

export function parseLocalizedFloat(input: string): number | null {
  const normalized = normalizeDigits(input).trim().replace(/[^\d.-]/g, '');
  if (!normalized) return null;
  const val = Number.parseFloat(normalized);
  return Number.isFinite(val) ? val : null;
}

export function parseLocalizedInt(input: string): number | null {
  const normalized = normalizeDigits(input).trim().replace(/[^\d-]/g, '');
  if (!normalized) return null;
  const val = Number.parseInt(normalized, 10);
  return Number.isFinite(val) ? val : null;
}

/**
 * Parses dates written with either Western or Arabic-Indic digits.
 * Supports YYYY-MM-DD, DD/MM/YYYY, DD-MM-YYYY.
 */
export function parseLocalizedDate(input: string): string | null {
  const norm = normalizeDigits(input).trim();
  if (!norm) return null;

  // YYYY-MM-DD
  const isoMatch = /^(\d{4})[-/](\d{1,2})[-/](\d{1,2})$/.exec(norm);
  if (isoMatch) {
    const y = Number(isoMatch[1]);
    const m = Number(isoMatch[2]);
    const d = Number(isoMatch[3]);
    if (isValidYMD(y, m, d)) {
      return `${String(y).padStart(4, '0')}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
    }
  }

  // DD/MM/YYYY or DD-MM-YYYY
  const dmyMatch = /^(\d{1,2})[-/](\d{1,2})[-/](\d{4})$/.exec(norm);
  if (dmyMatch) {
    const d = Number(dmyMatch[1]);
    const m = Number(dmyMatch[2]);
    const y = Number(dmyMatch[3]);
    if (isValidYMD(y, m, d)) {
      return `${String(y).padStart(4, '0')}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
    }
  }

  return null;
}

function isValidYMD(y: number, m: number, d: number): boolean {
  if (y < 1990 || y > 2050 || m < 1 || m > 12 || d < 1 || d > 31) return false;
  const dt = new Date(y, m - 1, d);
  return dt.getFullYear() === y && dt.getMonth() === m - 1 && dt.getDate() === d;
}

export function toArabicIndic(str: string | number): string {
  return String(str).replace(/\d/g, (d) => ARABIC_INDIC_DIGITS[Number(d)]);
}

export function formatNum(val: number | string, lang: Lang, decimals?: number): string {
  const numStr =
    typeof val === 'number' && typeof decimals === 'number'
      ? val.toFixed(decimals)
      : String(val);
  return lang === 'ar' ? toArabicIndic(numStr) : numStr;
}

export interface ExactAge {
  years: number;
  months: number;
  days: number;
  totalMonths: number;
  totalDays: number;
  correctedMonths: number | null;
  isUsingCorrectedAge: boolean;
}

export function calculateExactAge(
  dobStr: string,
  isPremature = false,
  gestationalAgeWeeks: number | null = null
): ExactAge | null {
  const normalizedDob = parseLocalizedDate(dobStr);
  if (!normalizedDob) return null;

  const [y, m, d] = normalizedDob.split('-').map(Number);
  const birth = new Date(y, m - 1, d);
  const today = new Date();
  const now = new Date(today.getFullYear(), today.getMonth(), today.getDate());

  if (birth > now) return null;

  let years = now.getFullYear() - birth.getFullYear();
  let months = now.getMonth() - birth.getMonth();
  let days = now.getDate() - birth.getDate();

  if (days < 0) {
    const prevMonthLastDay = new Date(now.getFullYear(), now.getMonth(), 0).getDate();
    days += prevMonthLastDay;
    months -= 1;
  }
  if (months < 0) {
    months += 12;
    years -= 1;
  }

  const totalDays = Math.floor((now.getTime() - birth.getTime()) / (1000 * 60 * 60 * 24));
  const totalMonths = Number((totalDays / 30.4375).toFixed(1));

  // AAP/WHO corrected age for preterm (< 37 weeks) until 24 months chronological age
  let correctedMonths: number | null = null;
  let isUsingCorrectedAge = false;
  if (
    isPremature &&
    gestationalAgeWeeks !== null &&
    gestationalAgeWeeks >= 22 &&
    gestationalAgeWeeks < 37 &&
    totalMonths < 24
  ) {
    const weeksEarly = 40 - gestationalAgeWeeks;
    const monthsEarly = (weeksEarly * 7) / 30.4375;
    correctedMonths = Math.max(0, Number((totalMonths - monthsEarly).toFixed(1)));
    isUsingCorrectedAge = true;
  }

  return {
    years,
    months,
    days,
    totalMonths,
    totalDays,
    correctedMonths,
    isUsingCorrectedAge,
  };
}
