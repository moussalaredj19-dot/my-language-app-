import { useEffect, useRef, useState } from 'react';
import {
  CheckCircle2,
  Eye,
  EyeOff,
  Mic,
  MicOff,
  RotateCcw,
  Send,
  Turtle,
  Volume2,
  XCircle,
} from 'lucide-react';
import { playFeedbackSound } from '../lib/sound';
import {
  computeWordSimilarity,
  createSpeechRecognizer,
  speakText,
  SpeechRecognitionLike,
} from '../lib/speech';
import { UserProfile } from '../types';
import TalkingAvatar from './TalkingAvatar';
import { BoyEncouragementBanner } from './WelcomeCharacters';

export interface DialoguePhraseItem {
  phrase: string;
  phonetic: string;
  translation: string;
}

interface AvatarDialogueCoachProps {
  profile: UserProfile;
  phrases: DialoguePhraseItem[];
  stageTitle?: string;
  hasEnergy?: boolean;
  onOpenRecharge?: () => void;
  onPracticeSuccess: (xp: number) => Promise<void>;
  onMistake?: () => Promise<boolean>;
}

export default function AvatarDialogueCoach({
  profile,
  phrases,
  stageTitle,
  hasEnergy = true,
  onOpenRecharge,
  onPracticeSuccess,
  onMistake,
}: AvatarDialogueCoachProps) {
  const safePhrases: DialoguePhraseItem[] =
    phrases.length > 0
      ? phrases
      : [
          {
            phrase: 'Hello!',
            phonetic: 'مرحباً',
            translation: 'مرحباً!',
          },
        ];

  const [idx, setIdx] = useState(0);
  const [hideTranscript, setHideTranscript] = useState(false);
  const [writtenReply, setWrittenReply] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const [micError, setMicError] = useState<string | null>(null);
  const [lastReplyMode, setLastReplyMode] = useState<'voice' | 'text' | null>(null);
  const [lastUserReply, setLastUserReply] = useState('');
  const [verdict, setVerdict] = useState<{
    ok: boolean;
    score: number;
    missedWords: string[];
  } | null>(null);

  const recognizerRef = useRef<SpeechRecognitionLike | null>(null);

  useEffect(() => {
    setIdx(0);
    setWrittenReply('');
    setLastUserReply('');
    setLastReplyMode(null);
    setVerdict(null);
    setMicError(null);
  }, [phrases, profile.targetLanguage, profile.level]);

  useEffect(() => {
    return () => {
      recognizerRef.current?.stop();
    };
  }, []);

  const current = safePhrases[idx % safePhrases.length] || safePhrases[0];

  const resetCurrentAttempt = () => {
    setWrittenReply('');
    setLastUserReply('');
    setLastReplyMode(null);
    setVerdict(null);
    setMicError(null);
  };

  const evaluateReply = async (replyText: string, mode: 'voice' | 'text') => {
    const trimmed = replyText.trim();
    if (!trimmed) return;

    const sim = computeWordSimilarity(current.phrase, trimmed);
    const ok = sim.score >= 60;
    setLastReplyMode(mode);
    setLastUserReply(trimmed);
    setVerdict({ ok, score: sim.score, missedWords: sim.missedWords });

    if (ok) {
      playFeedbackSound('success', profile.soundEnabled);
      await onPracticeSuccess(25);
    } else {
      playFeedbackSound('error', profile.soundEnabled);
      await onMistake?.();
    }
  };

  const handleWrittenSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!writtenReply.trim()) return;
    if (!hasEnergy) {
      onOpenRecharge?.();
      return;
    }
    await evaluateReply(writtenReply, 'text');
  };

  const handleToggleVoiceMessage = () => {
    if (isRecording) {
      recognizerRef.current?.stop();
      setIsRecording(false);
      return;
    }

    if (!hasEnergy) {
      onOpenRecharge?.();
      return;
    }

    setMicError(null);
    const rec = createSpeechRecognizer(profile.targetLanguage);
    if (!rec) {
      setMicError(
        'متصفحك الحالي لا يدعم الرسالة الصوتية التلقائية. يمكنك إعادة ما قاله الأفاتار كتابةً في الخانة أدناه أو استخدام التأكيد السريع.'
      );
      return;
    }

    recognizerRef.current = rec;
    setIsRecording(true);
    let latestTranscript = '';

    rec.onresult = (ev) => {
      const last = ev.results.length - 1;
      latestTranscript = ev.results[last][0].transcript;
      setLastUserReply(latestTranscript);
      setLastReplyMode('voice');
      const sim = computeWordSimilarity(current.phrase, latestTranscript);
      setVerdict({ ok: sim.score >= 60, score: sim.score, missedWords: sim.missedWords });
    };

    rec.onerror = (ev) => {
      setMicError(`تعذر تشغيل الميكروفون (${ev.error}). تأكد من منح الإذن أو اكتب العبارة في الخانة.`);
      setIsRecording(false);
    };

    rec.onend = () => {
      setIsRecording(false);
      if (latestTranscript.trim()) {
        void evaluateReply(latestTranscript, 'voice');
      }
    };

    rec.start();
  };

  const avatarMood = verdict ? (verdict.ok ? 'celebrate' : 'encourage') : 'neutral';

  return (
    <section className="bg-white dark:bg-slate-900 border-2 border-emerald-200/80 dark:border-emerald-900/70 rounded-3xl p-5 sm:p-6 space-y-5 shadow-sm">
      {/* Header & Phrase Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="text-xs font-mono-num font-extrabold text-emerald-700 dark:text-emerald-300">
            حوار المدرب الصوتي {idx + 1} / {safePhrases.length}
            {stageTitle ? ` · ${stageTitle}` : ''}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setIdx(0);
              resetCurrentAttempt();
            }}
            className="min-h-[34px] px-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-600 dark:text-slate-300 flex items-center gap-1 cursor-pointer hover:border-emerald-500"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>إعادة</span>
          </button>

          <div className="flex gap-1.5">
            {safePhrases.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => {
                  setIdx(i);
                  resetCurrentAttempt();
                }}
                className={`w-8 h-8 rounded-xl text-xs font-mono-num font-bold cursor-pointer transition-colors ${
                  idx % safePhrases.length === i
                    ? 'bg-emerald-600 text-white'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                }`}
              >
                {i + 1}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* 1. Talking Avatar Area */}
      <div
        className={`rounded-2xl border p-4 sm:p-5 transition-colors ${
          verdict?.ok
            ? 'bg-emerald-50/80 dark:bg-emerald-950/35 border-emerald-300 dark:border-emerald-800'
            : verdict && !verdict.ok
            ? 'bg-amber-50/80 dark:bg-amber-950/35 border-amber-300 dark:border-amber-800'
            : 'bg-sky-50/70 dark:bg-sky-950/25 border-sky-200 dark:border-sky-900/60'
        }`}
      >
        <TalkingAvatar
          text={current.phrase}
          languageName={profile.targetLanguage}
          speechRate={profile.speechRate}
          size="lg"
          variant="emerald"
          mood={avatarMood}
          avatarId={profile.avatarId}
          label="مدربك الصوتي التفاعلي"
          subtitle={
            verdict
              ? verdict.ok
                ? `ممتاز يا ${profile.displayName}! أعدت العبارة بشكل صحيح تماماً.`
                : 'محاولة قريبة! استمع للنطق البطيء ثم أعد العبارة بالكتابة أو عبر الرسالة الصوتية.'
              : 'اضغط للاستماع إلى ما يقوله المدرب، ثم أعد قوله كتابةً أو برسالة صوتية.'
          }
          showControls
        />
      </div>

      {/* 2. Written Box Directly Below Avatar Showing What the Avatar Said */}
      <div className="rounded-2xl bg-slate-50 dark:bg-slate-950 border-2 border-slate-200 dark:border-slate-800 p-4 sm:p-5 space-y-2.5">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-extrabold text-sky-700 dark:text-sky-300">
            ما قاله المدرب (النص المكتوب):
          </span>
          <button
            type="button"
            onClick={() => setHideTranscript((v) => !v)}
            className="min-h-[32px] px-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-[11px] font-bold text-slate-600 dark:text-slate-300 flex items-center gap-1 cursor-pointer"
          >
            {hideTranscript ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
            <span>{hideTranscript ? 'إظهار النص' : 'إخفاء لاختبار السمع'}</span>
          </button>
        </div>

        <div className="rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-3.5 text-center space-y-1.5">
          <div className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white" dir="auto">
            {hideTranscript ? '• • • • • • • •' : current.phrase}
          </div>
          {!hideTranscript && (
            <div className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
              النطق: {current.phonetic}
            </div>
          )}
          <div className="text-xs sm:text-sm font-medium text-slate-600 dark:text-slate-300">
            المعنى: {current.translation}
          </div>
        </div>
      </div>

      {/* 3. Repeat What the Avatar Said: Voice Message Button OR Written Input */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/70 p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs sm:text-sm font-extrabold text-slate-900 dark:text-white">
            أعِد ما قاله المدرب بالصوت أو بالكتابة:
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => speakText(current.phrase, profile.targetLanguage, profile.speechRate)}
              className="min-h-[34px] px-3 rounded-lg bg-sky-100 dark:bg-sky-950 text-sky-700 dark:text-sky-300 text-xs font-bold flex items-center gap-1 cursor-pointer"
            >
              <Volume2 className="w-3.5 h-3.5" />
              <span>سماع</span>
            </button>
            <button
              type="button"
              onClick={() => speakText(current.phrase, profile.targetLanguage, 0.65)}
              className="min-h-[34px] px-3 rounded-lg bg-slate-200/80 dark:bg-slate-800 text-slate-700 dark:text-slate-200 text-xs font-bold flex items-center gap-1 cursor-pointer"
            >
              <Turtle className="w-3.5 h-3.5" />
              <span>بطيء</span>
            </button>
          </div>
        </div>

        {/* Voice Message CTA Button */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <button
            type="button"
            onClick={handleToggleVoiceMessage}
            className={`min-h-[52px] px-5 rounded-2xl border-b-4 font-extrabold text-sm flex items-center justify-center gap-2.5 cursor-pointer transition-all active:translate-y-0.5 shrink-0 ${
              isRecording
                ? 'border-rose-800 bg-rose-600 hover:bg-rose-500 text-white animate-pulse'
                : 'border-emerald-800 bg-emerald-600 hover:bg-emerald-500 text-white'
            }`}
          >
            {isRecording ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
            <span>{isRecording ? 'جاري تسجيل رسالتك الصوتية... إيقاف' : 'زر الرسالة الصوتية (تحدّث الآن)'}</span>
          </button>

          <span className="text-xs font-bold text-slate-400 text-center">أو</span>

          {/* Written Input Form */}
          <form onSubmit={(e) => void handleWrittenSubmit(e)} className="flex-1 flex gap-2">
            <input
              type="text"
              dir="auto"
              value={writtenReply}
              onChange={(e) => setWrittenReply(e.target.value)}
              placeholder={`اكتب ما قاله المدرب بـ ${profile.targetLanguage}...`}
              className="flex-1 min-h-[50px] px-4 rounded-xl border-2 border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm font-bold text-slate-900 dark:text-white focus:outline-none focus:border-emerald-500"
            />
            <button
              type="submit"
              disabled={!writtenReply.trim()}
              className="min-h-[50px] px-4 rounded-xl border-b-4 border-sky-800 bg-sky-600 hover:bg-sky-500 disabled:opacity-50 text-white text-xs sm:text-sm font-extrabold flex items-center gap-1.5 cursor-pointer shrink-0 active:translate-y-0.5"
            >
              <Send className="w-4 h-4" />
              <span>تحقق</span>
            </button>
          </form>
        </div>

        {micError && (
          <div className="rounded-xl bg-amber-50 dark:bg-amber-950/35 border border-amber-200 dark:border-amber-900 p-3 text-xs text-amber-800 dark:text-amber-200 flex flex-wrap items-center justify-between gap-2">
            <span>{micError}</span>
            <button
              type="button"
              onClick={() => void evaluateReply(current.phrase, 'voice')}
              className="px-3 py-1.5 rounded-lg bg-emerald-600 text-white font-bold cursor-pointer whitespace-nowrap"
            >
              نطقتها بنفسي (+25 XP)
            </button>
          </div>
        )}

        {verdict && (
          <div
            className={`rounded-2xl border p-4 space-y-2 ${
              verdict.ok
                ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-300 dark:border-emerald-800'
                : 'bg-rose-50 dark:bg-rose-950/40 border-rose-300 dark:border-rose-800'
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 font-extrabold text-sm">
                {verdict.ok ? (
                  <>
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                    <span className="text-emerald-800 dark:text-emerald-200">
                      {lastReplyMode === 'voice'
                        ? 'رسالة صوتية صحيحة! نطقك ممتاز (+25 XP)'
                        : 'إجابة كتابية صحيحة! أحسنت (+25 XP)'}
                    </span>
                  </>
                ) : (
                  <>
                    <XCircle className="w-5 h-5 text-rose-600 shrink-0" />
                    <span className="text-rose-800 dark:text-rose-200">
                      تحتاج مراجعة — استمع للمدرب وحاول بالصوت أو الكتابة مجدداً
                    </span>
                  </>
                )}
              </div>
              <span className="font-mono-num text-xs font-extrabold px-2.5 py-1 rounded-lg bg-white/80 dark:bg-slate-900 text-slate-800 dark:text-slate-100">
                التطابق: {verdict.score}%
              </span>
            </div>

            <div className="text-xs text-slate-600 dark:text-slate-300">
              إجابتك ({lastReplyMode === 'voice' ? 'بالصوت' : 'بالكتابة'}):{' '}
              <span className="font-bold text-slate-900 dark:text-white">{lastUserReply}</span>
            </div>

            {!verdict.ok && verdict.missedWords.length > 0 && (
              <div className="text-xs text-rose-700 dark:text-rose-300">
                الكلمات المطلوبة: <span className="font-bold">{verdict.missedWords.join(' · ')}</span>
              </div>
            )}

            <div className="flex flex-wrap items-center gap-2 pt-1">
              {idx + 1 < safePhrases.length && (
                <button
                  type="button"
                  onClick={() => {
                    setIdx((i) => (i + 1) % safePhrases.length);
                    resetCurrentAttempt();
                  }}
                  className="min-h-[38px] px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold cursor-pointer"
                >
                  الجملة التالية
                </button>
              )}
              <button
                type="button"
                onClick={resetCurrentAttempt}
                className="min-h-[38px] px-3.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-bold text-slate-700 dark:text-slate-200 cursor-pointer"
              >
                محاولة أخرى
              </button>
            </div>
          </div>
        )}

        {verdict?.ok && (
          <BoyEncouragementBanner
            displayName={profile.displayName}
            targetLanguage={profile.targetLanguage}
            speechRate={profile.speechRate}
            xpEarned={25}
            message={`تحية كبيرة لك يا ${profile.displayName}! نطقك وكتابتك ممتازة — استمر للتمرين التالي!`}
          />
        )}
      </div>
    </section>
  );
}
