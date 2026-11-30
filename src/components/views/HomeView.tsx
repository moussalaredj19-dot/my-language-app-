import { useMemo, useState } from 'react';
import {
  Award,
  Bell,
  Flame,
  Languages,
  Layers,
  MessageSquare,
  PenTool,
  Settings,
  Sparkles,
  Trophy,
  User,
  Volume2,
  Zap,
} from 'lucide-react';
import { getOppositePronunciation, getStarterAlphabet } from '../../data/alphabets';
import { getStagesForLevel } from '../../data/curriculum';
import { getLanguageByName } from '../../data/languages';
import { translateQuickPhrase } from '../../lib/gemini';
import { SmartDailyInsight } from '../../lib/smartNotifications';
import { speakText } from '../../lib/speech';
import { LessonProgressRecord, MainTab, UserProfile, VocabularyCard } from '../../types';
import LanguageFlag from '../LanguageFlag';
import StagePathView from '../StagePathView';
import TalkingAvatar from '../TalkingAvatar';
import UserAvatar from '../UserAvatar';
import VisualLearningStats from '../VisualLearningStats';

interface HomeViewProps {
  profile: UserProfile;
  unreadNotifications: number;
  completedStages: Record<string, LessonProgressRecord>;
  vocabCards: VocabularyCard[];
  smartInsight?: SmartDailyInsight;
  makeScopedStageId: (targetLanguage: string, stageId: string) => string;
  onNavigate: (tab: MainTab) => void;
  onOpenStage: (stageIdx: number) => void;
  onOpenRecharge?: () => void;
}

export default function HomeView({
  profile,
  unreadNotifications,
  completedStages,
  vocabCards,
  smartInsight,
  makeScopedStageId,
  onNavigate,
  onOpenStage,
  onOpenRecharge,
}: HomeViewProps) {
  const [quickText, setQuickText] = useState('');
  const [translating, setTranslating] = useState(false);
  const [translateResult, setTranslateResult] = useState<{
    translation: string;
    pronunciation: string;
    example: string;
    exampleTranslation: string;
  } | null>(null);
  const [translateErr, setTranslateErr] = useState<string | null>(null);

  const langMeta = getLanguageByName(profile.targetLanguage);
  const weeklyPct = Math.min(
    100,
    Math.round((profile.weeklyXp / Math.max(1, profile.weeklyTargetXp)) * 100)
  );
  const starterAlphabet = getStarterAlphabet(profile.targetLanguage);
  const spotlightLetter = starterAlphabet
    ? starterAlphabet.letters[new Date().getDate() % starterAlphabet.letters.length]
    : null;

  const stages = useMemo(
    () => getStagesForLevel(profile.targetLanguage, profile.level),
    [profile.targetLanguage, profile.level]
  );

  const highestUnlockedIdx = useMemo(() => {
    let idx = 0;
    for (let i = 0; i < stages.length; i++) {
      const scopedId = makeScopedStageId(profile.targetLanguage, stages[i].id);
      if (completedStages[scopedId]?.status === 'completed') {
        idx = Math.min(stages.length - 1, i + 1);
      } else {
        break;
      }
    }
    return idx;
  }, [completedStages, makeScopedStageId, profile.targetLanguage, stages]);

  const completedInLevel = useMemo(
    () =>
      stages.filter((s) => {
        const sid = makeScopedStageId(profile.targetLanguage, s.id);
        return completedStages[sid]?.status === 'completed';
      }).length,
    [completedStages, makeScopedStageId, profile.targetLanguage, stages]
  );

  const handleQuickTranslate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!quickText.trim()) return;
    setTranslating(true);
    setTranslateErr(null);
    try {
      const data = await translateQuickPhrase({
        text: quickText.trim(),
        sourceLanguage: profile.nativeLanguage,
        targetLanguage: profile.targetLanguage,
      });
      setTranslateResult(data);
    } catch (err) {
      setTranslateErr(err instanceof Error ? err.message : 'تعذر الترجمة حالياً.');
    } finally {
      setTranslating(false);
    }
  };

  const quickCards: {
    id: MainTab;
    title: string;
    subtitle: string;
    icon: typeof PenTool;
    accent: string;
  }[] = [
    {
      id: 'exercises',
      title: 'المراحل والتمارين',
      subtitle: `${completedInLevel}/${stages.length} مراحل مكتملة`,
      icon: PenTool,
      accent: 'bg-emerald-600 text-white',
    },
    {
      id: 'chat',
      title: 'محادثة الأصدقاء',
      subtitle: 'تحدث وتدرّب صوتياً',
      icon: MessageSquare,
      accent: 'bg-sky-600 text-white',
    },
    {
      id: 'challenges',
      title: 'التحدي الأسبوعي',
      subtitle: `تحديات ${profile.targetLanguage}`,
      icon: Trophy,
      accent: 'bg-amber-500 text-white',
    },
    {
      id: 'flashcards',
      title: 'البطاقات الذكية',
      subtitle: 'مراجعة المفردات بالنطق',
      icon: Layers,
      accent: 'bg-indigo-600 text-white',
    },
    {
      id: 'notifications',
      title: 'الإشعارات',
      subtitle: unreadNotifications > 0 ? `${unreadNotifications} تنبيه جديد` : 'كل التنبيهات مقروءة',
      icon: Bell,
      accent: 'bg-rose-600 text-white',
    },
    {
      id: 'account',
      title: 'حسابي',
      subtitle: 'اللغة والمستوى والصورة',
      icon: User,
      accent: 'bg-violet-600 text-white',
    },
    {
      id: 'settings',
      title: 'الإعدادات',
      subtitle: 'الوضع الليلي وسرعة الصوت',
      icon: Settings,
      accent: 'bg-cyan-600 text-white',
    },
  ];

  return (
    <div className="space-y-6">
      {/* Compact Welcome Hero Summary (Clean Spacing, Zero Overlapping Buttons) */}
      <section className="bg-gradient-to-br from-[#081B3E] via-[#0F2F6B] to-[#065F46] text-white rounded-3xl p-5 sm:p-6 shadow-md">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div className="space-y-3 min-w-0">
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-emerald-300">
              <LanguageFlag
                language={profile.nativeLanguage}
                arabicCountryCode={profile.arabicCountryCode}
                size="xs"
              />
              <span>{profile.nativeLanguage}</span>
              <span aria-hidden="true">←</span>
              <LanguageFlag
                language={profile.targetLanguage}
                arabicCountryCode={profile.arabicCountryCode}
                size="xs"
              />
              <span>
                {profile.targetLanguage} ({langMeta.nativeName}) · المستوى {profile.level} ({profile.levelLabel})
              </span>
            </div>

            <div className="flex items-center gap-3">
              <UserAvatar
                uid={profile.uid}
                displayName={profile.displayName}
                avatarId={profile.avatarId}
                size="md"
                className="ring-2 ring-emerald-400/60 shrink-0"
              />
              <div className="min-w-0">
                <h1 className="text-xl sm:text-2xl font-extrabold text-balance leading-snug">
                  أهلاً {profile.displayName}، واصل مراحل تعلمك
                </h1>
                <p className="text-xs sm:text-sm text-slate-200 mt-0.5">
                  أنجزت <span className="font-mono-num font-bold text-emerald-300">{completedInLevel} / {stages.length}</span> مراحل في المستوى {profile.level}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => onOpenStage(highestUnlockedIdx)}
                className="min-h-[44px] px-5 rounded-xl border-b-4 border-emerald-700 bg-emerald-400 hover:bg-emerald-300 active:translate-y-0.5 text-[#081B3E] font-extrabold text-xs sm:text-sm transition-all cursor-pointer whitespace-nowrap"
              >
                متابعة المرحلة {highestUnlockedIdx + 1}
              </button>
              <button
                type="button"
                onClick={() => onNavigate('chat')}
                className="min-h-[44px] px-4 rounded-xl bg-white/15 hover:bg-white/25 text-white font-semibold text-xs sm:text-sm transition-colors cursor-pointer whitespace-nowrap"
              >
                محادثة الأصدقاء
              </button>
              {onOpenRecharge && (
                <button
                  type="button"
                  onClick={onOpenRecharge}
                  className="min-h-[44px] px-4 rounded-xl bg-amber-400/20 hover:bg-amber-400/30 border border-amber-300/40 text-amber-200 font-bold text-xs flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
                >
                  <Zap className="w-4 h-4 text-amber-300" />
                  <span>
                    {(profile.subscriptionTier || 'free') !== 'free'
                      ? 'طاقة ∞ بلس'
                      : `الطاقة: ${profile.energy ?? 5}/${profile.maxEnergy ?? 5}`}
                  </span>
                </button>
              )}
            </div>
          </div>

          {/* Weekly XP Ring & Metrics */}
          <div className="flex items-center gap-4 bg-white/10 backdrop-blur-sm rounded-2xl p-4 shrink-0 border border-white/15 self-start lg:self-auto">
            <div className="relative w-16 h-16 flex items-center justify-center shrink-0">
              <svg className="w-16 h-16 -rotate-90" viewBox="0 0 80 80">
                <circle cx="40" cy="40" r="34" fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="7" />
                <circle
                  cx="40"
                  cy="40"
                  r="34"
                  fill="none"
                  stroke="#4ADE80"
                  strokeWidth="7"
                  strokeLinecap="round"
                  strokeDasharray={`${2 * Math.PI * 34}`}
                  strokeDashoffset={`${2 * Math.PI * 34 * (1 - weeklyPct / 100)}`}
                />
              </svg>
              <span className="font-mono-num font-bold text-xs">{weeklyPct}%</span>
            </div>
            <div className="space-y-1 text-xs sm:text-sm">
              <div className="flex items-center gap-1.5">
                <Flame className="w-4 h-4 text-amber-400 shrink-0" />
                <span className="font-mono-num font-bold">{profile.streakDays}</span>
                <span className="text-slate-200">أيام متتالية</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Award className="w-4 h-4 text-emerald-300 shrink-0" />
                <span className="font-mono-num font-bold">{profile.xp}</span>
                <span className="text-slate-200">نقطة XP</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Smart Daily Notification & Personalized Study Plan */}
      {smartInsight && (
        <section className="bg-gradient-to-l from-amber-50 via-white to-emerald-50 dark:from-amber-950/30 dark:via-slate-900 dark:to-emerald-950/30 border border-amber-200 dark:border-amber-900/60 rounded-2xl p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-sm">
          <div className="flex items-start gap-3 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-amber-500 text-white flex items-center justify-center shrink-0">
              <Bell className="w-5 h-5" />
            </div>
            <div className="space-y-1 min-w-0">
              <div className="flex flex-wrap items-center gap-2 text-xs font-extrabold text-amber-700 dark:text-amber-300">
                <span>إشعار يومي ذكي</span>
                <span>·</span>
                <span className="font-mono-num">موعد التذكير {profile.reminderTime}</span>
              </div>
              <h2 className="text-sm sm:text-base font-extrabold text-slate-900 dark:text-white leading-snug">
                {smartInsight.title}
              </h2>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                {smartInsight.reason}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => {
                if (smartInsight.recommendedTab === 'exercises') {
                  onOpenStage(smartInsight.recommendedStageIdx);
                } else {
                  onNavigate(smartInsight.recommendedTab);
                }
              }}
              className="min-h-[42px] px-4 rounded-xl border-b-4 border-emerald-800 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-extrabold cursor-pointer active:translate-y-0.5 whitespace-nowrap"
            >
              ابدأ التوصية الآن
            </button>
            <button
              type="button"
              onClick={() => onNavigate('notifications')}
              className="min-h-[42px] px-3.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 text-xs font-bold cursor-pointer whitespace-nowrap"
            >
              التنبيهات ({unreadNotifications})
            </button>
          </div>
        </section>
      )}

      {/* Visual Learning Statistics */}
      <VisualLearningStats
        profile={profile}
        stages={stages}
        completedStages={completedStages}
        vocabCards={vocabCards}
        makeScopedStageId={makeScopedStageId}
        onOpenStage={onOpenStage}
        onNavigate={onNavigate}
      />

      {/* Main Interactive Sections & Circular Winding Stage Path (Directly on Home Screen!) */}
      <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-4 sm:p-6 space-y-5 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
              <Trophy className="w-5 h-5 text-amber-500 shrink-0" />
              <span>الأقسام ومراحل التعلّم — {profile.targetLanguage}</span>
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              {profile.level === 1
                ? 'المستوى المبتدئ: الحروف، الأرقام، النطق، الكتابة وتكوين الجمل الأولى'
                : `المستوى ${profile.level} (${profile.levelLabel}): اضغط على أي مرحلة مفتوحة لبدء التمرين مباشرة`}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('exercises')}
            className="min-h-[40px] px-4 rounded-xl border border-emerald-300 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 text-xs font-extrabold cursor-pointer whitespace-nowrap"
          >
            فتح شاشة التمارين الكاملة
          </button>
        </div>

        <StagePathView
          profile={profile}
          stages={stages}
          completedStages={completedStages}
          activeStageIdx={highestUnlockedIdx}
          highestUnlockedIdx={highestUnlockedIdx}
          makeScopedStageId={makeScopedStageId}
          onSelectStage={onOpenStage}
        />
      </section>

      {/* Guided Avatar Daily Reminder & Encouragement Card */}
      <section className="bg-white dark:bg-slate-900 border-2 border-emerald-200 dark:border-emerald-900/70 rounded-3xl p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-sm">
        <div className="flex-1 min-w-0">
          <TalkingAvatar
            avatarId={profile.avatarId}
            text={
              spotlightLetter?.exampleWord
                ? `${spotlightLetter.exampleWord}`
                : langMeta.nativeName
            }
            languageName={profile.targetLanguage}
            speechRate={profile.speechRate}
            size="md"
            variant="emerald"
            mood="celebrate"
            label={`تذكير وتشجيع يومي من مدربك في ${profile.targetLanguage}`}
            subtitle={
              profile.streakDays > 0
                ? `رائع يا ${profile.displayName}! حافظت على سلسلة ${profile.streakDays} أيام — تدرب ${profile.dailyGoalMinutes} دقيقة اليوم.`
                : `أهلاً ${profile.displayName}! خصص ${profile.dailyGoalMinutes} دقيقة الآن لتدريب النطق وفتح المرحلة التالية.`
            }
            showControls
          />
        </div>
        <button
          type="button"
          onClick={() => onOpenStage(highestUnlockedIdx)}
          className="min-h-[44px] px-5 rounded-xl border-b-4 border-emerald-800 bg-emerald-600 hover:bg-emerald-500 text-white text-xs sm:text-sm font-extrabold cursor-pointer active:translate-y-0.5 shrink-0"
        >
          ابدأ التدريب مع المدرب
        </button>
      </section>

      {/* Daily Letter & Opposite Pronunciation Spotlight */}
      {spotlightLetter && (
        <section className="bg-gradient-to-l from-emerald-50 via-white to-sky-50 dark:from-emerald-950/40 dark:via-slate-900 dark:to-sky-950/40 border border-emerald-200 dark:border-emerald-900/70 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3.5 min-w-0">
            <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-white dark:bg-slate-800 border-2 border-emerald-400 dark:border-emerald-600 flex flex-col items-center justify-center shrink-0">
              <span className="text-xl font-extrabold text-slate-900 dark:text-white leading-none" dir="ltr">
                {spotlightLetter.letter}
              </span>
              <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 mt-1">
                {getOppositePronunciation(spotlightLetter, profile.nativeLanguage)}
              </span>
            </div>
            <div className="space-y-0.5 min-w-0">
              <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-700 dark:text-emerald-400">
                <LanguageFlag
                  language={profile.targetLanguage}
                  arabicCountryCode={profile.arabicCountryCode}
                  size="xs"
                />
                <span>حرف اليوم في {profile.targetLanguage}</span>
              </div>
              <div className="text-sm font-bold text-slate-900 dark:text-white truncate">
                {spotlightLetter.exampleWord} ({spotlightLetter.examplePronunciation}) —{' '}
                <span className="text-sky-700 dark:text-sky-300">{spotlightLetter.exampleMeaning}</span>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2">
                {spotlightLetter.soundHint}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() =>
              speakText(
                `${spotlightLetter.letter.split(' ')[0]}. ${spotlightLetter.exampleWord}`,
                profile.targetLanguage,
                profile.speechRate
              )
            }
            className="min-h-[42px] px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer shrink-0"
          >
            <Volume2 className="w-4 h-4" />
            <span>نطق الحرف</span>
          </button>
        </section>
      )}

      {/* All Main App Sections Grid (Clean Non-Overlapping Grid) */}
      <section className="space-y-3">
        <h2 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white">
          أقسام التطبيق
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {quickCards.map((card) => {
            const Icon = card.icon;
            return (
              <button
                key={card.id}
                type="button"
                onClick={() => onNavigate(card.id)}
                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-emerald-500/70 rounded-2xl p-4 text-right transition-all flex items-center gap-3.5 cursor-pointer group"
              >
                <div className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${card.accent}`}>
                  <Icon className="w-5 h-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="font-bold text-sm text-slate-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors truncate">
                    {card.title}
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 truncate">
                    {card.subtitle}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Quick Instant Translator & Pronunciation Lab */}
      <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 space-y-4">
        <div className="flex items-center justify-between gap-2">
          <h2 className="flex items-center gap-2 text-base font-bold text-slate-900 dark:text-white">
            <Languages className="w-5 h-5 text-emerald-600 shrink-0" />
            <span>مترجم ومختبر النطق الفوري</span>
          </h2>
          <span className="text-xs text-slate-500 dark:text-slate-400 whitespace-nowrap">
            {profile.nativeLanguage} → {profile.targetLanguage}
          </span>
        </div>

        <form onSubmit={handleQuickTranslate} className="flex gap-2">
          <input
            type="text"
            value={quickText}
            onChange={(e) => setQuickText(e.target.value)}
            placeholder={`اكتب كلمة أو جملة لترجمتها إلى ${profile.targetLanguage}...`}
            className="flex-1 min-w-0 min-h-[46px] px-3.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
          <button
            type="submit"
            disabled={translating || !quickText.trim()}
            className="min-h-[46px] px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold flex items-center gap-1.5 cursor-pointer disabled:opacity-50 whitespace-nowrap shrink-0"
          >
            <Sparkles className="w-4 h-4" />
            <span>{translating ? 'جاري...' : 'ترجمة'}</span>
          </button>
        </form>

        {translateErr && (
          <p className="text-xs text-rose-600 dark:text-rose-400">{translateErr}</p>
        )}

        {translateResult && (
          <div className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-4 space-y-2">
            <div className="flex items-center justify-between gap-2">
              <div className="text-lg font-bold text-[#081B3E] dark:text-emerald-300">
                {translateResult.translation}
              </div>
              <button
                type="button"
                onClick={() =>
                  speakText(translateResult.translation, profile.targetLanguage, profile.speechRate)
                }
                className="min-h-[40px] min-w-[40px] rounded-xl bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 flex items-center justify-center cursor-pointer shrink-0"
                aria-label="استماع للنطق"
              >
                <Volume2 className="w-4 h-4" />
              </button>
            </div>
            <div className="text-xs text-slate-500 dark:text-slate-400">
              النطق: {translateResult.pronunciation}
            </div>
            <div className="pt-2 border-t border-slate-200 dark:border-slate-800 text-xs space-y-1">
              <div className="font-semibold text-slate-800 dark:text-slate-200">
                {translateResult.example}
              </div>
              <div className="text-slate-500 dark:text-slate-400">
                {translateResult.exampleTranslation}
              </div>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
