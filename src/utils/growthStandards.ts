import { GrowthIndicatorResult } from '../types';

/**
 * WHO Child Growth Standards reference anchor points (0 to 72 months).
 * Values represent [month, median, approxSD] for Boys and Girls.
 * Used strictly for growth monitoring and screening visualization—not medical diagnosis.
 */
type AnchorPoint = [number, number, number];

// Weight-for-Age (kg)
const WFA_BOYS: AnchorPoint[] = [
  [0, 3.3, 0.45],
  [3, 6.4, 0.72],
  [6, 7.9, 0.85],
  [9, 8.9, 0.95],
  [12, 9.6, 1.05],
  [18, 10.9, 1.2],
  [24, 12.2, 1.35],
  [36, 14.3, 1.6],
  [48, 16.3, 1.9],
  [60, 18.3, 2.2],
  [72, 20.5, 2.5],
];

const WFA_GIRLS: AnchorPoint[] = [
  [0, 3.2, 0.43],
  [3, 5.8, 0.68],
  [6, 7.3, 0.82],
  [9, 8.2, 0.92],
  [12, 8.9, 1.0],
  [18, 10.2, 1.15],
  [24, 11.5, 1.3],
  [36, 13.9, 1.6],
  [48, 16.1, 1.95],
  [60, 18.2, 2.3],
  [72, 20.2, 2.6],
];

// Length / Height-for-Age (cm)
const HFA_BOYS: AnchorPoint[] = [
  [0, 49.9, 1.9],
  [3, 61.4, 2.1],
  [6, 67.6, 2.2],
  [9, 72.0, 2.4],
  [12, 75.7, 2.5],
  [18, 82.3, 2.8],
  [24, 87.8, 3.1],
  [36, 96.1, 3.7],
  [48, 103.3, 4.1],
  [60, 110.0, 4.5],
  [72, 116.0, 4.9],
];

const HFA_GIRLS: AnchorPoint[] = [
  [0, 49.1, 1.9],
  [3, 59.8, 2.1],
  [6, 65.7, 2.3],
  [9, 70.1, 2.4],
  [12, 74.0, 2.6],
  [18, 80.7, 2.9],
  [24, 86.4, 3.2],
  [36, 95.1, 3.7],
  [48, 102.7, 4.2],
  [60, 109.4, 4.6],
  [72, 115.1, 5.0],
];

// BMI-for-Age (kg/m^2)
const BMI_BOYS: AnchorPoint[] = [
  [0, 13.4, 1.2],
  [6, 17.3, 1.4],
  [12, 16.8, 1.3],
  [24, 16.0, 1.3],
  [36, 15.6, 1.3],
  [48, 15.3, 1.3],
  [60, 15.2, 1.4],
  [72, 15.3, 1.5],
];

const BMI_GIRLS: AnchorPoint[] = [
  [0, 13.3, 1.2],
  [6, 16.9, 1.4],
  [12, 16.4, 1.35],
  [24, 15.7, 1.35],
  [36, 15.4, 1.35],
  [48, 15.3, 1.4],
  [60, 15.2, 1.45],
  [72, 15.3, 1.55],
];

// Head Circumference-for-Age (cm, 0 to 36 months)
const HC_BOYS: AnchorPoint[] = [
  [0, 34.5, 1.25],
  [3, 40.5, 1.25],
  [6, 43.3, 1.25],
  [9, 45.0, 1.3],
  [12, 46.1, 1.3],
  [18, 47.4, 1.35],
  [24, 48.3, 1.35],
  [36, 49.5, 1.4],
];

const HC_GIRLS: AnchorPoint[] = [
  [0, 33.9, 1.2],
  [3, 39.5, 1.25],
  [6, 42.2, 1.25],
  [9, 43.8, 1.3],
  [12, 44.9, 1.3],
  [18, 46.2, 1.35],
  [24, 47.2, 1.35],
  [36, 48.5, 1.4],
];

function interpolate(anchors: AnchorPoint[], month: number): { median: number; sd: number } {
  const clamped = Math.max(anchors[0][0], Math.min(anchors[anchors.length - 1][0], month));
  for (let i = 0; i < anchors.length - 1; i++) {
    const [m1, med1, sd1] = anchors[i];
    const [m2, med2, sd2] = anchors[i + 1];
    if (clamped >= m1 && clamped <= m2) {
      const t = m2 === m1 ? 0 : (clamped - m1) / (m2 - m1);
      return {
        median: med1 + (med2 - med1) * t,
        sd: sd1 + (sd2 - sd1) * t,
      };
    }
  }
  const last = anchors[anchors.length - 1];
  return { median: last[1], sd: last[2] };
}

function classifyZScore(z: number): GrowthIndicatorResult['band'] {
  if (z < -3) return 'severely_low';
  if (z < -2) return 'low';
  if (z <= 2) return 'typical';
  if (z <= 3) return 'elevated';
  return 'high';
}

export function getWhoReferenceCurve(
  metric: 'weight' | 'height',
  sex: 'male' | 'female'
): { month: number; median: number; minus2SD: number; plus2SD: number }[] {
  const anchors =
    metric === 'weight'
      ? sex === 'male'
        ? WFA_BOYS
        : WFA_GIRLS
      : sex === 'male'
      ? HFA_BOYS
      : HFA_GIRLS;

  return anchors.map(([month, median, sd]) => ({
    month,
    median: Number(median.toFixed(1)),
    minus2SD: Number(Math.max(1, median - 2 * sd).toFixed(1)),
    plus2SD: Number((median + 2 * sd).toFixed(1)),
  }));
}

export function evaluateGrowthIndicators(params: {
  ageMonths: number;
  sex: 'male' | 'female';
  weightKg: number | null;
  heightCm: number | null;
  headCircumferenceCm: number | null;
}): GrowthIndicatorResult[] {
  const { ageMonths, sex, weightKg, heightCm, headCircumferenceCm } = params;
  const results: GrowthIndicatorResult[] = [];
  const clampedAge = Math.min(72, Math.max(0, ageMonths));

  if (weightKg && weightKg > 0) {
    const ref = interpolate(sex === 'male' ? WFA_BOYS : WFA_GIRLS, clampedAge);
    const z = Number(((weightKg - ref.median) / ref.sd).toFixed(2));
    const band = classifyZScore(z);
    results.push({
      indicator: 'weightForAge',
      labelEn: 'Weight-for-Age (WHO Screening)',
      labelAr: 'الوزن بالنسبة للعمر (فحص النمو - منظمة الصحة العالمية)',
      valueLabel: `${weightKg.toFixed(1)} kg`,
      zScore: z,
      band,
      whoMedian: Number(ref.median.toFixed(1)),
      interpretationEn:
        band === 'typical'
          ? 'Within the typical WHO reference range (-2 to +2 SD).'
          : band === 'low' || band === 'severely_low'
          ? 'Below the typical WHO reference range (-2 SD). Pediatric follow-up is advised to review growth trends.'
          : 'Above the typical WHO reference range (+2 SD). Review alongside height and feeding patterns with a clinician.',
      interpretationAr:
        band === 'typical'
          ? 'ضمن النطاق المرجعي المعتاد لمنظمة الصحة العالمية (-٢ إلى +٢ انحراف معياري).'
          : band === 'low' || band === 'severely_low'
          ? 'أقل من النطاق المرجعي المعتاد (-٢ انحراف معياري). يُنصح بمتابعة طبيب الأطفال لمراجعة منحنى النمو.'
          : 'أعلى من النطاق المرجعي المعتاد (+٢ انحراف معياري). يُنصح بمراجعته مع الطول ونمط التغذية لدى المختص.',
    });
  }

  if (heightCm && heightCm > 0) {
    const ref = interpolate(sex === 'male' ? HFA_BOYS : HFA_GIRLS, clampedAge);
    const z = Number(((heightCm - ref.median) / ref.sd).toFixed(2));
    const band = classifyZScore(z);
    results.push({
      indicator: 'heightForAge',
      labelEn: ageMonths < 24 ? 'Length-for-Age (WHO Screening)' : 'Height-for-Age (WHO Screening)',
      labelAr: ageMonths < 24 ? 'الطول مستلقياً بالنسبة للعمر' : 'الطول بالنسبة للعمر (فحص النمو)',
      valueLabel: `${heightCm.toFixed(1)} cm`,
      zScore: z,
      band,
      whoMedian: Number(ref.median.toFixed(1)),
      interpretationEn:
        band === 'typical'
          ? 'Linear growth tracks within the typical WHO reference range (-2 to +2 SD).'
          : band === 'low' || band === 'severely_low'
          ? 'Below -2 SD for age; warrants longitudinal growth-chart review by a healthcare provider.'
          : 'Above +2 SD for age (tall stature relative to peers).',
      interpretationAr:
        band === 'typical'
          ? 'النمو الطولي ضمن النطاق المرجعي المعتاد (-٢ إلى +٢ انحراف معياري).'
          : band === 'low' || band === 'severely_low'
          ? 'أقل من -٢ انحراف معياري للعمر؛ يستدعي مراجعة منحنى النمو الطولي مع الطبيب.'
          : 'أعلى من +٢ انحراف معياري للعمر.',
    });
  }

  if (weightKg && weightKg > 0 && heightCm && heightCm > 30) {
    const heightM = heightCm / 100;
    const bmi = weightKg / (heightM * heightM);
    const ref = interpolate(sex === 'male' ? BMI_BOYS : BMI_GIRLS, clampedAge);
    const z = Number(((bmi - ref.median) / ref.sd).toFixed(2));
    const band = classifyZScore(z);
    results.push({
      indicator: ageMonths < 24 ? 'weightForHeight' : 'bmiForAge',
      labelEn:
        ageMonths < 24
          ? 'Weight-for-Length / Proportionality (BMI-for-Age Proxy)'
          : 'BMI-for-Age (WHO Screening)',
      labelAr:
        ageMonths < 24
          ? 'تناسب الوزن مع الطول (مؤشر الكتلة للعمر)'
          : 'مؤشر كتلة الجسم بالنسبة للعمر',
      valueLabel: `${bmi.toFixed(1)} kg/m²`,
      zScore: z,
      band,
      whoMedian: Number(ref.median.toFixed(1)),
      interpretationEn:
        band === 'typical'
          ? 'Weight is well-proportioned to current length/height (-2 to +2 SD).'
          : band === 'low' || band === 'severely_low'
          ? 'Weight-to-height ratio is below -2 SD; consult a pediatrician for nutrition and growth evaluation.'
          : 'Weight-to-height ratio is above +2 SD; focus on balanced nutrient-dense meals and active play, and consult your pediatrician.',
      interpretationAr:
        band === 'typical'
          ? 'الوزن متناسب بشكل صحي مع الطول الحالي (-٢ إلى +٢ انحراف معياري).'
          : band === 'low' || band === 'severely_low'
          ? 'نسبة الوزن إلى الطول أقل من -٢ انحراف معياري؛ يُنصح بمراجعة طبيب الأطفال لتقييم التغذية.'
          : 'نسبة الوزن إلى الطول أعلى من +٢ انحراف معياري؛ يُنصح بالتركيز على الوجبات المتوازنة والنشاط البدني واستشارة الطبيب.',
    });
  }

  if (headCircumferenceCm && headCircumferenceCm > 0 && ageMonths <= 36) {
    const ref = interpolate(sex === 'male' ? HC_BOYS : HC_GIRLS, clampedAge);
    const z = Number(((headCircumferenceCm - ref.median) / ref.sd).toFixed(2));
    const band = classifyZScore(z);
    results.push({
      indicator: 'headCircumferenceForAge',
      labelEn: 'Head Circumference-for-Age (WHO Screening)',
      labelAr: 'محيط الرأس بالنسبة للعمر',
      valueLabel: `${headCircumferenceCm.toFixed(1)} cm`,
      zScore: z,
      band,
      whoMedian: Number(ref.median.toFixed(1)),
      interpretationEn:
        band === 'typical'
          ? 'Tracks within the expected WHO head circumference range (-2 to +2 SD).'
          : 'Outside -2 to +2 SD; share serial measurements with your pediatrician at routine checkups.',
      interpretationAr:
        band === 'typical'
          ? 'ضمن النطاق المتوقع لمحيط الرأس حسب العمر (-٢ إلى +٢ انحراف معياري).'
          : 'خارج نطاق -٢ إلى +٢ انحراف معياري؛ يُنصح بمشاركة القياسات المتسلسلة مع طبيب الأطفال.',
    });
  }

  return results;
}
