import { ArrowLeft, CheckCircle2, Flame, Sparkles, Trophy } from 'lucide-react';
import { WORLD_LANGUAGES } from '../../data/languages';
import { playFeedbackSound } from '../../lib/sound';
import { MainTab, UserProfile, WeeklyChallengeProgress } from '../../types';
import LanguageFlag from '../LanguageFlag';

interface ChallengesViewProps {
  profile: UserProfile;
  challenges: WeeklyChallengeProgress[];
  onAdvanceChallenge: (challenge: WeeklyChallengeProgress) => Promise<void>;
  onNavigate?: (tab: MainTab) => void;
}

function resolveDynamicChallengeTitle(
  ch: WeeklyChallengeProgress,
  targetLanguage: string
): string {
  if (ch.id === 'week-lessons') {
    return `أكمل ${ch.targetTasks} مراحل تمارين في ${targetLanguage}`;
  }
  if (ch.id === 'week-speaking') {
    return `أنجز ${ch.targetTasks} تمارين نطق ورسائل صوتية في ${targetLanguage}`;
  }

  // Replace any stale language name from previous selections with the active targetLanguage
  let cleaned = ch.title || '';
  for (const lang of WORLD_LANGUAGES) {
    if (lang.nameAr !== targetLanguage && cleaned.includes(lang.nameAr)) {
      cleaned = cleaned.split(lang.nameAr).join(targetLanguage);
    }
  }
  return cleaned || `مهمة تدريبية في ${targetLanguage}`;
}

export default function ChallengesView({
  profile,
  challenges,
  onAdvanceChallenge,
  onNavigate,
}: ChallengesViewProps) {
  const weeklyPct = Math.min(
    100,
    Math.round((profile.weeklyXp / Math.max(1, profile.weeklyTargetXp)) * 100)
  );

  return (
    <div className="space-y-5">
      {/* Weekly Banner */}
      <section className="bg-gradient-to-l from-amber-500 via-orange-500 to-rose-500 text-white rounded-3xl p-5 sm:p-6 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-amber-100">
              <Trophy className="w-4 h-4 shrink-0" />
              <span>التحدي الأسبوعي النشط</span>
              <span aria-hidden="true">·</span>
              <LanguageFlag
                language={profile.targetLanguage}
                arabicCountryCode={profile.arabicCountryCode}
                size="xs"
              />
              <span>{profile.targetLanguage}</span>
            </div>
            <h1 className="text-xl sm:text-2xl font-extrabold">
              تحدي الإتقان المستمر في {profile.targetLanguage}
            </h1>
            <p className="text-xs sm:text-sm text-white/95">
              أكمل مهام الأسبوع الخاصة بلغة{' '}
              <span className="font-extrabold">{profile.targetLanguage}</span> واجمع{' '}
              <span className="font-mono-num font-bold">{profile.weeklyTargetXp}</span> نقطة XP لفتح وسام الأسبوع الذهبي.
            </p>
          </div>
          <div className="bg-white/15 backdrop-blur-sm rounded-2xl p-4 text-center shrink-0 min-w-[136px] border border-white/20">
            <div className="text-3xl font-extrabold font-mono-num">{weeklyPct}%</div>
            <div className="text-xs font-mono-num mt-1">
              {profile.weeklyXp} / {profile.weeklyTargetXp} XP
            </div>
          </div>
        </div>
      </section>

      {/* Weekly Missions List */}
      <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-base font-extrabold text-slate-900 dark:text-white">
            مهام هذا الأسبوع — {profile.targetLanguage} (المستوى {profile.level})
          </h2>
          <div className="flex items-center gap-1.5 text-xs font-semibold text-amber-600 dark:text-amber-400">
            <Flame className="w-4 h-4" />
            <span className="font-mono-num">{profile.streakDays} أيام متواصلة</span>
          </div>
        </div>

        <div className="space-y-3">
          {challenges.map((ch) => {
            const pct = Math.min(
              100,
              Math.round((ch.completedTasks / Math.max(1, ch.targetTasks)) * 100)
            );
            const done = ch.status === 'completed';
            const displayTitle = resolveDynamicChallengeTitle(ch, profile.targetLanguage);

            return (
              <div
                key={ch.id}
                className="rounded-2xl border border-slate-200 dark:border-slate-800 p-4 space-y-3 bg-slate-50/70 dark:bg-slate-950/50"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="min-w-0">
                    <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">
                      {displayTitle}
                    </h3>
                    <div className="text-xs text-slate-500 dark:text-slate-400 font-mono-num mt-0.5">
                      التقدم: {ch.completedTasks} / {ch.targetTasks} · المكافأة: +{ch.xpReward} XP
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    {done ? (
                      <span className="flex items-center gap-1 text-xs font-extrabold text-emerald-600 dark:text-emerald-400">
                        <CheckCircle2 className="w-4 h-4" />
                        <span>مكتمل</span>
                      </span>
                    ) : (
                      <button
                        type="button"
                        onClick={async () => {
                          await onAdvanceChallenge(ch);
                          playFeedbackSound('success', profile.soundEnabled);
                        }}
                        className="min-h-[42px] px-4 rounded-xl border-b-4 border-emerald-800 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-extrabold cursor-pointer whitespace-nowrap active:translate-y-0.5"
                      >
                        تسجيل مهمة (+1)
                      </button>
                    )}
                  </div>
                </div>

                <div className="h-2.5 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-300 ${
                      done ? 'bg-emerald-600' : 'bg-amber-500'
                    }`}
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            );
          })}

          {challenges.length === 0 && (
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 p-5 text-center space-y-2 bg-slate-50 dark:bg-slate-950">
              <Sparkles className="w-6 h-6 text-amber-500 mx-auto" />
              <p className="text-sm font-bold text-slate-800 dark:text-slate-100">
                أنجز مراحل {profile.targetLanguage} اليوم لرفع نقاطك الأسبوعية!
              </p>
            </div>
          )}
        </div>

        {onNavigate && (
          <div className="pt-2 flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={() => onNavigate('exercises')}
              className="min-h-[44px] px-5 rounded-xl border-b-4 border-amber-700 bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs sm:text-sm font-extrabold flex items-center gap-2 cursor-pointer active:translate-y-0.5"
            >
              <span>التوجه لتمارين {profile.targetLanguage}</span>
              <ArrowLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('chat')}
              className="min-h-[44px] px-5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-white text-xs sm:text-sm font-bold cursor-pointer"
            >
              التدرب في المحادثة
            </button>
          </div>
        )}
      </section>
    </div>
  );
}
