import { jsPDF } from 'jspdf';
import { Lang, PersonalizedReport } from '../types';

/**
 * Generates a clean multi-page PDF ONLY for comprehensive personalized nutritional reports.
 * Uses offscreen high-DPI canvas rendering so both Arabic (RTL shaping) and English text
 * render crisply with proper alignment and zero font-encoding corruption.
 */
export async function downloadPersonalizedReportPdf(
  report: PersonalizedReport,
  lang: Lang
): Promise<void> {
  const isAr = lang === 'ar';
  const pageWidthPx = 1120;
  const pageHeightPx = 1584; // A4 proportion
  const marginX = 68;
  const contentWidth = pageWidthPx - marginX * 2;

  const pages: HTMLCanvasElement[] = [];

  const createPage = () => {
    const canvas = document.createElement('canvas');
    canvas.width = pageWidthPx;
    canvas.height = pageHeightPx;
    const ctx = canvas.getContext('2d')!;
    ctx.fillStyle = '#fbfaf4';
    ctx.fillRect(0, 0, pageWidthPx, pageHeightPx);

    // Top accent stripe
    ctx.fillStyle = '#154c33';
    ctx.fillRect(0, 0, pageWidthPx, 14);
    ctx.fillStyle = '#5d8736';
    ctx.fillRect(0, 14, pageWidthPx, 6);

    pages.push(canvas);
    return { canvas, ctx };
  };

  let current = createPage();
  let y = 66;

  const ensureSpace = (needed: number) => {
    if (y + needed > pageHeightPx - 80) {
      current = createPage();
      y = 66;
    }
  };

  const drawWrappedText = (
    text: string,
    opts: {
      fontSize?: number;
      bold?: boolean;
      color?: string;
      lineHeight?: number;
      indent?: number;
    } = {}
  ) => {
    const {
      fontSize = 20,
      bold = false,
      color = '#1e3a2c',
      lineHeight = 29,
      indent = 0,
    } = opts;
    const ctx = current.ctx;
    const fontFamily = isAr ? '"Cairo", "Tahoma", sans-serif' : '"Nunito", "Arial", sans-serif';
    ctx.font = `${bold ? '700' : '400'} ${fontSize}px ${fontFamily}`;
    ctx.fillStyle = color;
    ctx.direction = isAr ? 'rtl' : 'ltr';
    ctx.textAlign = isAr ? 'right' : 'left';

    const maxW = contentWidth - indent;
    const words = text.split(/\s+/);
    let line = '';
    const lines: string[] = [];

    for (const word of words) {
      const test = line ? `${line} ${word}` : word;
      if (ctx.measureText(test).width > maxW && line) {
        lines.push(line);
        line = word;
      } else {
        line = test;
      }
    }
    if (line) lines.push(line);

    const x = isAr ? pageWidthPx - marginX - indent : marginX + indent;
    for (const ln of lines) {
      ensureSpace(lineHeight + 8);
      current.ctx.font = `${bold ? '700' : '400'} ${fontSize}px ${fontFamily}`;
      current.ctx.fillStyle = color;
      current.ctx.direction = isAr ? 'rtl' : 'ltr';
      current.ctx.textAlign = isAr ? 'right' : 'left';
      current.ctx.fillText(ln, x, y);
      y += lineHeight;
    }
  };

  const drawSectionHeading = (title: string) => {
    ensureSpace(64);
    y += 14;
    current.ctx.fillStyle = '#e2efd6';
    current.ctx.fillRect(marginX, y - 26, contentWidth, 38);
    drawWrappedText(title, { fontSize: 22, bold: true, color: '#154c33', lineHeight: 34, indent: 12 });
    y += 4;
  };

  // Document Header
  drawWrappedText(
    isAr
      ? `غِراس (GHIRAS) — التقرير الغذائي الشخصي للطفل: ${report.childName}`
      : `GHIRAS (غِراس) — Personalized Child Nutrition Report: ${report.childName}`,
    { fontSize: 28, bold: true, color: '#154c33', lineHeight: 38 }
  );
  drawWrappedText(
    isAr
      ? `تاريخ الإنشاء: ${new Date(report.generatedAt).toLocaleDateString('ar-EG')} · إرشاد مبني على توصيات WHO و AAP (للتثقيف ومتابعة النمو وليس تشخيصاً طبياً)`
      : `Generated: ${new Date(report.generatedAt).toLocaleDateString('en-US')} · Evidence-based WHO/AAP guidance (Growth screening & education — not a medical diagnosis)`,
    { fontSize: 16, color: '#5d8736', lineHeight: 24 }
  );
  y += 10;

  // 1. Profile Summary
  drawSectionHeading(isAr ? '١. ملخص ملف الطفل والعمر المحسوب' : '1. Child Profile & Calculated Age');
  drawWrappedText(report.profileSummary, { fontSize: 19, lineHeight: 28 });

  // 2. Growth Indicators
  if (report.growthIndicators.length > 0) {
    drawSectionHeading(isAr ? '٢. مؤشرات فحص النمو (معايير منظمة الصحة العالمية)' : '2. Growth Monitoring Indicators (WHO Standards)');
    for (const g of report.growthIndicators) {
      drawWrappedText(
        `• ${isAr ? g.labelAr : g.labelEn}: ${g.valueLabel} (Z: ${g.zScore >= 0 ? '+' : ''}${g.zScore}) — ${
          isAr ? g.interpretationAr : g.interpretationEn
        }`,
        { fontSize: 18, lineHeight: 26, indent: 8 }
      );
    }
  }

  // 3. Nutritional Priorities
  drawSectionHeading(isAr ? '٣. الأولويات الغذائية' : '3. Nutritional Priorities');
  for (const item of report.nutritionalPriorities) {
    drawWrappedText(`• ${item}`, { fontSize: 18, lineHeight: 26, indent: 8 });
  }

  // 4. Recommended Foods
  drawSectionHeading(isAr ? '٤. الأطعمة الموصى بها (آمنة للحساسية)' : '4. Personalized Food Recommendations (Allergy-Safe)');
  for (const group of report.recommendedFoods) {
    drawWrappedText(group.category, { fontSize: 19, bold: true, color: '#154c33', lineHeight: 28, indent: 6 });
    for (const food of group.items) {
      drawWrappedText(`• ${food}`, { fontSize: 18, lineHeight: 25, indent: 16 });
    }
  }

  // 5. Foods to Avoid & Limit
  drawSectionHeading(isAr ? '٥. الأطعمة الممنوعة والتي يُنصح بتقليلها' : '5. Foods to Avoid & Foods to Limit');
  for (const group of report.foodsToAvoid) {
    drawWrappedText(group.reason, { fontSize: 19, bold: true, color: '#b45309', lineHeight: 28, indent: 6 });
    for (const item of group.items) {
      drawWrappedText(`• ${item}`, { fontSize: 18, lineHeight: 25, indent: 16 });
    }
  }
  drawWrappedText(isAr ? 'أطعمة يُنصح بتقليلها:' : 'Foods to Limit:', { fontSize: 19, bold: true, lineHeight: 28, indent: 6 });
  for (const lim of report.foodsToLimit) {
    drawWrappedText(`• ${lim}`, { fontSize: 18, lineHeight: 25, indent: 16 });
  }

  // 6. Suggested Meal Plan
  drawSectionHeading(isAr ? '٦. الخطة اليومية المقترحة للوجبات' : '6. Suggested Daily Meal Plan');
  for (const meal of report.dailyMealPlan) {
    drawWrappedText(`${meal.slot}: ${meal.suggestion}`, { fontSize: 18, lineHeight: 26, indent: 8 });
  }

  // 7. Alternatives for Disliked Foods
  if (report.dislikedAlternatives.length > 0) {
    drawSectionHeading(isAr ? '٧. بدائل صحية للأطعمة غير المفضلة' : '7. Healthy Alternatives for Disliked Foods');
    for (const d of report.dislikedAlternatives) {
      drawWrappedText(`${d.disliked}: ${d.alternatives.join(' · ')}`, { fontSize: 18, lineHeight: 26, indent: 8 });
    }
  }

  // 8. Concerns, Hydration & Recommendations
  drawSectionHeading(isAr ? '٨. الترطيب والملاحظات الغذائية والعملية' : '8. Hydration, Nutritional Concerns & Practical Tips');
  drawWrappedText(`${isAr ? 'الترطيب: ' : 'Hydration: '}${report.hydrationGuidance}`, { fontSize: 18, lineHeight: 26, indent: 8 });
  for (const c of report.nutritionalConcerns) {
    drawWrappedText(`• ${c}`, { fontSize: 18, lineHeight: 26, indent: 8 });
  }
  for (const r of report.practicalRecommendations) {
    drawWrappedText(`• ${r}`, { fontSize: 18, lineHeight: 26, indent: 8 });
  }

  // 9. When to Seek Assessment
  drawSectionHeading(isAr ? '٩. متى تجب مراجعة المختص أو الطوارئ' : '9. When to Seek Professional Assessment');
  for (const w of report.whenToSeekAssessment) {
    drawWrappedText(`• ${w}`, { fontSize: 18, lineHeight: 26, indent: 8 });
  }

  // Render pages into jsPDF
  const pdf = new jsPDF({ orientation: 'portrait', unit: 'pt', format: 'a4' });
  const pdfW = pdf.internal.pageSize.getWidth();
  const pdfH = pdf.internal.pageSize.getHeight();

  pages.forEach((canvas, idx) => {
    if (idx > 0) pdf.addPage();
    // Draw footer page number
    const ctx = canvas.getContext('2d')!;
    ctx.font = '600 14px sans-serif';
    ctx.fillStyle = '#6b7280';
    ctx.textAlign = 'center';
    ctx.fillText(`GHIRAS – غِراس · ${idx + 1} / ${pages.length}`, pageWidthPx / 2, pageHeightPx - 30);

    const imgData = canvas.toDataURL('image/jpeg', 0.92);
    pdf.addImage(imgData, 'JPEG', 0, 0, pdfW, pdfH);
  });

  const safeSlug = report.childName.replace(/[^\w\u0600-\u06FF-]+/g, '_').slice(0, 30) || 'child';
  pdf.save(`GHIRAS_Report_${safeSlug}.pdf`);
}
