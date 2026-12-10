import React, { useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  RotateCcw,
  Send,
  ShieldCheck,
  Sparkles,
  UserCheck,
} from 'lucide-react';
import { ChildProfile, Lang } from '../types';
import { calculateExactAge } from '../utils/digits';
import { BubbleIllustration } from './GhirasArtwork';

interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

interface ChatbotViewProps {
  lang: Lang;
  onBackToBubbles: () => void;
  availableProfiles: ChildProfile[];
}

export const ChatbotView: React.FC<ChatbotViewProps> = ({
  lang,
  onBackToBubbles,
  availableProfiles,
}) => {
  const isAr = lang === 'ar';
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: 'model',
      text: isAr
        ? 'أهلاً بك في "اسأل غِراس"! أنا مساعدك المتخصص في تغذية الرضع والأطفال من الولادة حتى ٦ سنوات وفق توصيات منظمة الصحة العالمية (WHO) والأكاديمية الأمريكية لطب الأطفال (AAP). كيف يمكنني مساعدتك اليوم؟'
        : 'Welcome to Ask GHIRAS! I am your evidence-based child nutrition assistant (birth to 6 years), grounded in WHO and AAP guidance. How can I help you and your child today?',
    },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [lastFailedPrompt, setLastFailedPrompt] = useState<string | null>(null);
  const [shareProfileId, setShareProfileId] = useState<string>('none');
  const bottomRef = useRef<HTMLDivElement>(null);

  const selectedProfile = availableProfiles.find(
    (p, idx) => (p.id || `guest-${idx}`) === shareProfileId
  );

  const quickQuestions = isAr
    ? [
        'ما هي علامات استعداد طفلي للأكل بعمر ٦ أشهر؟',
        'كيف أرفع الحديد لرضيع بعمر ٨ أشهر؟',
        'طفلي عمره سنتان ويرفض الخضار، ماذا أفعل؟',
        'متى يكون العسل آمناً للأطفال؟',
      ]
    : [
        'What are readiness signs for starting solids at 6 months?',
        'How can I boost iron for an 8-month-old baby?',
        'My 2-year-old refuses vegetables — what helps?',
        'How much milk and water should a toddler drink daily?',
      ];

  const formatChatError = (raw: string): string => {
    let text = raw;
    try {
      const parsed = JSON.parse(raw);
      if (parsed?.error?.message) text = parsed.error.message;
    } catch {
      // plain string
    }
    const lower = text.toLowerCase();
    if (lower.includes('high demand') || lower.includes('unavailable') || lower.includes('503')) {
      return isAr
        ? 'المساعد الغذائي مشغول مؤقتاً بسبب ضغط الطلبات. يرجى المحاولة مرة أخرى بعد لحظات.'
        : 'The nutrition assistant is temporarily busy due to high demand. Please retry in a moment.';
    }
    return text;
  };

  const sendMessage = async (textToSend?: string, isRetry = false) => {
    const trimmed = (textToSend ?? input).trim();
    if (!trimmed || loading) return;

    const historyForRequest = isRetry
      ? messages.filter((_, idx) => idx < messages.length - 1).slice(-10)
      : messages.slice(-10);

    if (!isRetry) {
      const userMsg: ChatMessage = { role: 'user', text: trimmed };
      setMessages((prev) => [...prev, userMsg]);
      setInput('');
    }
    setErrorMsg(null);
    setLastFailedPrompt(null);
    setLoading(true);

    let sharedChildContext: Record<string, unknown> | undefined;
    if (selectedProfile) {
      const age = calculateExactAge(
        selectedProfile.dob,
        selectedProfile.isPremature,
        selectedProfile.gestationalAgeWeeks
      );
      sharedChildContext = {
        name: selectedProfile.name,
        sex: selectedProfile.sex,
        ageMonths: age?.totalMonths ?? null,
        correctedAgeMonths: age?.correctedMonths ?? null,
        weightKg: selectedProfile.weightKg,
        heightCm: selectedProfile.heightCm,
        allergies: selectedProfile.medical.allergies,
        customAllergies: selectedProfile.medical.customAllergies,
        conditions: selectedProfile.medical.chronicConditions,
        milkType: selectedProfile.habits.milkType,
        dislikedFoods: selectedProfile.habits.dislikedFoods,
      };
    }

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: trimmed,
          lang,
          history: historyForRequest,
          sharedChildProfile: sharedChildContext,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Unable to get a response right now.');
      }
      setMessages((prev) => [...prev, { role: 'model', text: data.reply }]);
      setTimeout(() => bottomRef.current?.scrollIntoView({ behavior: 'smooth' }), 50);
    } catch (err: unknown) {
      const rawMessage =
        err instanceof Error
          ? err.message
          : isAr
          ? 'حدث خطأ أثناء الاتصال بالمساعد الغذائي.'
          : 'Failed to reach the nutrition assistant.';
      setErrorMsg(formatChatError(rawMessage));
      setLastFailedPrompt(trimmed);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-[980px] mx-auto px-4 sm:px-6 py-8 sm:py-12">
      <button
        type="button"
        onClick={onBackToBubbles}
        className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-[#cde0b8] bg-[#eef6e6] hover:bg-[#e2efd6] text-[#154c33] text-sm font-bold mb-6 transition-colors cursor-pointer"
      >
        {isAr ? <ArrowRight className="w-4 h-4" /> : <ArrowLeft className="w-4 h-4" />}
        <span>{isAr ? 'العودة إلى الفقاعات الخمس' : 'Back to the Five Bubbles'}</span>
      </button>

      <div className="bg-white rounded-3xl border border-[#e5e2d3] shadow-sm overflow-hidden">
        {/* Assistant Header */}
        <div className="bg-[#eef6e6] px-6 py-5 border-b border-[#dce6cd] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="w-14 h-14 rounded-full bg-white border border-[#cde0b8] flex items-center justify-center shrink-0">
              <BubbleIllustration kind="chatbot" />
            </div>
            <div>
              <h1 className="font-display text-2xl font-bold text-[#154c33]">
                {isAr ? 'اسأل غِراس' : 'Ask GHIRAS'}
              </h1>
              <p className="text-xs sm:text-sm text-[#436150]">
                {isAr
                  ? 'مساعد تغذية الرضع والأطفال · مستند لتوصيات WHO و AAP'
                  : 'Infant & Child Nutrition Assistant · WHO & AAP Grounded'}
              </p>
            </div>
          </div>

          {/* Explicit Opt-in Child Profile Sharing */}
          {availableProfiles.length > 0 && (
            <div className="flex items-center gap-2 bg-white px-3 py-2 rounded-2xl border border-[#d6e2c8]">
              <UserCheck className="w-4 h-4 text-[#5d8736] shrink-0" />
              <select
                value={shareProfileId}
                onChange={(e) => setShareProfileId(e.target.value)}
                aria-label={isAr ? 'مشاركة ملف الطفل في المحادثة' : 'Share child profile for chat'}
                className="text-xs sm:text-sm font-semibold text-[#154c33] bg-transparent focus:outline-none"
              >
                <option value="none">
                  {isAr ? 'بدون مشاركة ملف طفل' : 'Do not share child profile'}
                </option>
                {availableProfiles.map((p, idx) => (
                  <option key={p.id || idx} value={p.id || `guest-${idx}`}>
                    {isAr ? `مشاركة ملف: ${p.name}` : `Share profile: ${p.name}`}
                  </option>
                ))}
              </select>
            </div>
          )}
        </div>

        {/* Emergency & Scope Notice */}
        <div className="bg-[#fffbeb] border-b border-[#fde68a] px-6 py-2.5 flex items-center gap-2 text-xs text-[#92400e]">
          <ShieldCheck className="w-4 h-4 shrink-0 text-[#d97706]" />
          <span>
            {isAr
              ? 'إرشاد تثقيفي مبني على الدليل ولا يُغني عن طبيب الأطفال. في حالات صعوبة التنفس، الاختناق، أو الجفاف الشديد توجهي للطوارئ فوراً.'
              : 'Educational guidance only — never replaces a pediatrician or dietitian. For breathing difficulty, choking, or severe dehydration, seek emergency care immediately.'}
          </span>
        </div>

        {/* Chat Messages */}
        <div className="p-5 sm:p-6 space-y-4 max-h-[470px] overflow-y-auto bg-[#fbfaf4]/60">
          {messages.map((msg, idx) => {
            const isUser = msg.role === 'user';
            return (
              <div
                key={idx}
                className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[85%] sm:max-w-[78%] rounded-2xl px-4 py-3 text-sm sm:text-[15px] leading-relaxed whitespace-pre-wrap ${
                    isUser
                      ? 'bg-[#5d8736] text-white rounded-ee-sm'
                      : 'bg-white border border-[#e5e2d3] text-[#154c33] rounded-es-sm shadow-xs'
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            );
          })}

          {loading && (
            <div className="flex justify-start">
              <div className="bg-white border border-[#e5e2d3] rounded-2xl px-4 py-3 text-sm text-[#5d8736] font-semibold flex items-center gap-2">
                <Sparkles className="w-4 h-4 animate-pulse" />
                <span>{isAr ? 'جاري إعداد الإجابة الموثقة...' : 'Preparing evidence-based guidance...'}</span>
              </div>
            </div>
          )}

          {errorMsg && (
            <div className="bg-[#fef2f2] border border-[#fecaca] rounded-2xl p-3.5 text-sm text-[#991b1b] flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{errorMsg}</span>
              </div>
              {lastFailedPrompt && (
                <button
                  type="button"
                  onClick={() => sendMessage(lastFailedPrompt, true)}
                  disabled={loading}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white hover:bg-[#fee2e2] border border-[#fca5a5] text-xs font-bold text-[#991b1b] transition-colors cursor-pointer shrink-0"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>{isAr ? 'إعادة المحاولة' : 'Retry'}</span>
                </button>
              )}
            </div>
          )}

          <div ref={bottomRef} />
        </div>

        {/* Starter Question Chips */}
        <div className="px-5 sm:px-6 pt-3 pb-2 border-t border-[#efece0] bg-white flex flex-wrap gap-2">
          {quickQuestions.map((q, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => sendMessage(q)}
              disabled={loading}
              className="text-xs font-semibold px-3 py-1.5 rounded-xl bg-[#f4f8ee] hover:bg-[#e2efd6] text-[#154c33] border border-[#dce6cd] transition-colors cursor-pointer text-start"
            >
              {q}
            </button>
          ))}
        </div>

        {/* Input Form */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            sendMessage();
          }}
          className="p-4 sm:p-5 bg-white flex items-center gap-3"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={
              isAr
                ? 'اكتبي سؤالك حول الرضاعة، الطعام التكميلي، الحساسية، أو نمو طفلك...'
                : 'Ask about breastfeeding, starting solids, allergies, picky eating, or growth...'
            }
            className="flex-1 px-4 py-3 rounded-2xl border border-[#d6d2c0] bg-[#fbfaf4] text-sm sm:text-base text-[#154c33] focus:outline-none focus:border-[#5d8736]"
          />
          <button
            type="submit"
            disabled={loading || !input.trim()}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-[#5d8736] hover:bg-[#4a7029] disabled:opacity-50 text-white font-bold text-sm transition-colors cursor-pointer shrink-0"
          >
            <Send className="w-4 h-4" />
            <span className="hidden sm:inline">{isAr ? 'إرسال' : 'Send'}</span>
          </button>
        </form>
      </div>
    </div>
  );
};
