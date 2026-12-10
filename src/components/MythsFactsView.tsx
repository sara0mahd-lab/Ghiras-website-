import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, HelpCircle, RotateCcw, XCircle } from 'lucide-react';
import { MYTHS_VS_FACTS } from '../data/educationAndMythsData';
import { Lang } from '../types';
import { formatNum } from '../utils/digits';

interface MythsFactsViewProps {
  lang: Lang;
  onBackToBubbles: () => void;
}

export const MythsFactsView: React.FC<MythsFactsViewProps> = ({ lang, onBackToBubbles }) => {
  const isAr = lang === 'ar';
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<'myth' | 'fact' | null>(null);
  const [score, setScore] = useState(0);
  const [completed, setCompleted] = useState(false);

  const item = MYTHS_VS_FACTS[currentIndex];
  const total = MYTHS_VS_FACTS.length;

  const handleAnswer = (choice: 'myth' | 'fact') => {
    if (selectedAnswer !== null) return;
    setSelectedAnswer(choice);
    if (choice === item.answer) {
      setScore((s) => s + 1);
    }
  };

  const handleNext = () => {
    if (currentIndex + 1 < total) {
      setCurrentIndex((i) => i + 1);
      setSelectedAnswer(null);
    } else {
      setCompleted(true);
    }
  };

  const handleRestart = () => {
    setCurrentIndex(0);
    setSelectedAnswer(null);
    setScore(0);
    setCompleted(false);
  };

  const isCorrect = selectedAnswer !== null && selectedAnswer === item.answer;

  return (
    <div className="max-w-[920px] mx-auto px-4 sm:px-6 py-8 sm:py-12">
      <button
        type="button"
        onClick={onBackToBubbles}
        className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-[#cde0b8] bg-[#eef6e6] hover:bg-[#e2efd6] text-[#154c33] text-sm font-bold mb-6 transition-colors cursor-pointer"
      >
        {isAr ? <ArrowRight className="w-4 h-4" /> : <ArrowLeft className="w-4 h-4" />}
        <span>{isAr ? 'العودة إلى الفقاعات الخمس' : 'Back to the Five Bubbles'}</span>
      </button>

      <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-sm font-bold text-[#db2777] mb-1">
            {isAr ? 'اختبار تفاعلي للتغذية المبنية على الدليل' : 'Interactive Evidence Quiz'}
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#154c33]">
            {isAr ? 'خرافة أم حقيقة؟' : 'Myths vs. Facts'}
          </h1>
        </div>

        <div className="text-sm font-bold text-[#154c33] bg-white px-4 py-2 rounded-2xl border border-[#e5e2d3] tabular-nums">
          {isAr
            ? `النتيجة: ${formatNum(score, lang)} / ${formatNum(total, lang)}`
            : `Score: ${score} / ${total}`}
        </div>
      </div>

      {completed ? (
        <div className="bg-white rounded-3xl p-8 sm:p-10 border border-[#e5e2d3] shadow-sm text-center space-y-5">
          <div className="w-20 h-20 rounded-full bg-[#e2efd6] mx-auto flex items-center justify-center">
            <CheckCircle2 className="w-10 h-10 text-[#5d8736]" />
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#154c33]">
            {isAr ? 'أحسنتِ! أتممتِ الاختبار التفاعلي' : 'Well Done! Quiz Complete'}
          </h2>
          <p className="text-lg text-[#3b5747] tabular-nums">
            {isAr
              ? `لقد أجبتِ بشكل صحيح على ${formatNum(score, lang)} من أصل ${formatNum(total, lang)} عبارات.`
              : `You answered ${score} out of ${total} statements correctly.`}
          </p>
          <button
            type="button"
            onClick={handleRestart}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-[#5d8736] hover:bg-[#4c712b] text-white font-bold cursor-pointer transition-colors"
          >
            <RotateCcw className="w-4 h-4" />
            <span>{isAr ? 'إعادة الاختبار' : 'Play Again'}</span>
          </button>
        </div>
      ) : (
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#e5e2d3] shadow-sm">
          {/* Progress */}
          <div className="flex items-center justify-between text-xs font-bold text-[#5d8736] mb-3 tabular-nums">
            <span>
              {isAr
                ? `العبارة ${formatNum(currentIndex + 1, lang)} من ${formatNum(total, lang)}`
                : `Statement ${currentIndex + 1} of ${total}`}
            </span>
            <span>{Math.round(((currentIndex + 1) / total) * 100)}%</span>
          </div>
          <div className="w-full h-2.5 bg-[#f0ede2] rounded-full overflow-hidden mb-7">
            <div
              style={{ width: `${((currentIndex + 1) / total) * 100}%` }}
              className="h-full bg-[#5d8736] rounded-full transition-all duration-300"
            />
          </div>

          {/* Statement */}
          <div className="bg-[#fbfaf4] rounded-3xl p-6 sm:p-8 border border-[#eae7d9] mb-6">
            <div className="flex items-start gap-3">
              <HelpCircle className="w-7 h-7 text-[#f48c25] shrink-0 mt-1" />
              <h2 className="font-display text-xl sm:text-2xl font-bold text-[#154c33] leading-snug">
                {isAr ? item.statement.ar : item.statement.en}
              </h2>
            </div>
          </div>

          {/* Myth vs Fact Choice Buttons */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
            <button
              type="button"
              disabled={selectedAnswer !== null}
              onClick={() => handleAnswer('myth')}
              className={`py-4 px-6 rounded-2xl border-2 font-display text-lg font-bold transition-all cursor-pointer flex items-center justify-center gap-2.5 ${
                selectedAnswer === null
                  ? 'border-[#fecaca] bg-[#fff5f5] hover:bg-[#fee2e2] text-[#991b1b]'
                  : item.answer === 'myth'
                  ? 'border-[#16a34a] bg-[#dcfce7] text-[#14532d]'
                  : selectedAnswer === 'myth'
                  ? 'border-[#dc2626] bg-[#fee2e2] text-[#991b1b]'
                  : 'border-[#e5e7eb] bg-[#f9fafb] text-[#6b7280]'
              }`}
            >
              <XCircle className="w-5 h-5" />
              <span>{isAr ? 'خرافة' : 'Myth'}</span>
            </button>

            <button
              type="button"
              disabled={selectedAnswer !== null}
              onClick={() => handleAnswer('fact')}
              className={`py-4 px-6 rounded-2xl border-2 font-display text-lg font-bold transition-all cursor-pointer flex items-center justify-center gap-2.5 ${
                selectedAnswer === null
                  ? 'border-[#bbf7d0] bg-[#f0fdf4] hover:bg-[#dcfce7] text-[#166534]'
                  : item.answer === 'fact'
                  ? 'border-[#16a34a] bg-[#dcfce7] text-[#14532d]'
                  : selectedAnswer === 'fact'
                  ? 'border-[#dc2626] bg-[#fee2e2] text-[#991b1b]'
                  : 'border-[#e5e7eb] bg-[#f9fafb] text-[#6b7280]'
              }`}
            >
              <CheckCircle2 className="w-5 h-5" />
              <span>{isAr ? 'حقيقة' : 'Fact'}</span>
            </button>
          </div>

          {/* Revealed Explanation */}
          {selectedAnswer !== null && (
            <div
              className={`rounded-3xl p-5 sm:p-6 border ${
                isCorrect ? 'bg-[#f0fdf4] border-[#bbf7d0]' : 'bg-[#fff7ed] border-[#fed7aa]'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <span className="font-display text-lg font-bold text-[#154c33]">
                  {isCorrect
                    ? isAr
                      ? 'إجابة صحيحة!'
                      : 'Correct!'
                    : isAr
                    ? 'إجابة غير دقيقة — لنتعرف على الحقيقة:'
                    : 'Not quite — here is the evidence:'}
                </span>
                <span className="text-xs font-bold px-2.5 py-1 rounded-lg bg-white text-[#154c33] border border-[#dce4cf]">
                  {item.answer === 'myth'
                    ? isAr
                      ? 'الصحيح: خرافة'
                      : 'Answer: Myth'
                    : isAr
                    ? 'الصحيح: حقيقة'
                    : 'Answer: Fact'}
                </span>
              </div>

              <p className="text-sm sm:text-base text-[#2c4738] leading-relaxed mb-3">
                {isAr ? item.explanation.ar : item.explanation.en}
              </p>

              <p className="text-xs sm:text-sm font-bold text-[#5d8736]">
                {isAr ? 'الخلاصة: ' : 'Key Takeaway: '}
                {isAr ? item.takeaway.ar : item.takeaway.en}
              </p>

              <div className="mt-5 flex justify-end">
                <button
                  type="button"
                  onClick={handleNext}
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-[#154c33] hover:bg-[#1e6343] text-white text-sm font-bold cursor-pointer transition-colors"
                >
                  <span>
                    {currentIndex + 1 < total
                      ? isAr
                        ? 'السؤال التالي'
                        : 'Next Statement'
                      : isAr
                      ? 'عرض النتيجة'
                      : 'See Final Score'}
                  </span>
                  {isAr ? <ArrowLeft className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
