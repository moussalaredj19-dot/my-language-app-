import { LessonProgressRecord, MainTab, StageDefinition, UserProfile, VocabularyCard } from '../types';
import { makeScopedStageId } from '../components/views/ExercisesView';

export interface SmartDailyInsight {
  id: string;
  dateKey: string;
  title: string;
  body: string;
  reason: string;
  weakestSkillKey: 'skillReading' | 'skillWriting' | 'skillSpeaking' | 'skillListening' | 'skillVocabulary';
  weakestSkillLabel: string;
  weakestSkillScore: number;
  recommendedTab: MainTab;
  recommendedStageIdx: number;
  recommendedStageTitle: string;
  dueCardsCount: number;
  weeklyRemainingXp: number;
}

const clampText = (value: string, maxLen: number): string => {
  const clean = value.replace(/\s+/g, ' ').trim();
  if (clean.length <= maxLen) return clean;
  return `${clean.slice(0, maxLen - 1).trim()}…`;
};

export function getTodayDateKey(): string {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function buildSmartDailyInsight(
  profile: UserProfile,
  stages: StageDefinition[],
  completedStages: Record<string, LessonProgressRecord>,
  vocabCards: VocabularyCard[]
): SmartDailyInsight {
  const dateKey = getTodayDateKey();

  const skills: {
    key: SmartDailyInsight['weakestSkillKey'];
    label: string;
    value: number;
  }[] = [
    { key: 'skillReading', label: 'القراءة', value: profile.skillReading ?? 0 },
    { key: 'skillWriting', label: 'الكتابة', value: profile.skillWriting ?? 0 },
    { key: 'skillSpeaking', label: 'التحدث', value: profile.skillSpeaking ?? 0 },
    { key: 'skillListening', label: 'الاستماع', value: profile.skillListening ?? 0 },
    { key: 'skillVocabulary', label: 'المفردات', value: profile.skillVocabulary ?? 0 },
  ];

  const sortedSkills = [...skills].sort((a, b) => a.value - b.value);
  const weakest = sortedSkills[0];

  let nextStageIdx = 0;
  let completedCount = 0;
  for (let i = 0; i < stages.length; i++) {
    const sid = makeScopedStageId(profile.targetLanguage, stages[i].id);
    if (completedStages[sid]?.status === 'completed') {
      completedCount++;
      nextStageIdx = Math.min(stages.length - 1, i + 1);
    }
  }
  // Find first uncompleted stage cleanly
  const firstUncompletedIdx = stages.findIndex((s) => {
    const sid = makeScopedStageId(profile.targetLanguage, s.id);
    return completedStages[sid]?.status !== 'completed';
  });
  if (firstUncompletedIdx >= 0) {
    nextStageIdx = firstUncompletedIdx;
  }

  const nextStage = stages[nextStageIdx] ?? stages[0];
  const dueCardsCount = vocabCards.filter((c) => (c.mastery ?? 0) < 3).length;
  const weeklyRemainingXp = Math.max(0, (profile.weeklyTargetXp || 350) - (profile.weeklyXp || 0));

  let recommendedTab: MainTab = 'exercises';
  let title = '';
  let body = '';
  let reason = '';

  if (dueCardsCount >= 3 && weakest.key === 'skillVocabulary') {
    recommendedTab = 'flashcards';
    title = `تذكير ذكي: راجع ${dueCardsCount} بطاقات في ${profile.targetLanguage}`;
    body = `أهلاً ${profile.displayName}! مهارة ${weakest.label} لديك (${weakest.value}%) تحتاج تنشيطاً سريعاً. خصص ${profile.dailyGoalMinutes} دقائق لمراجعة بطاقاتك الآن واكسب نقاطاً إضافية.`;
    reason = `رصد النظام ${dueCardsCount} بطاقات مفردات بحاجة للمراجعة، مع انخفاض مؤشر المفردات إلى ${weakest.value}%.`;
  } else if (completedCount >= stages.length && stages.length > 0) {
    recommendedTab = weakest.key === 'skillSpeaking' ? 'chat' : 'exercises';
    title = `أتممت مراحل المستوى ${profile.level} في ${profile.targetLanguage}!`;
    body = `عمل رائع يا ${profile.displayName}! حافظ على سلسلة ${profile.streakDays} أيام عبر مراجعة المرحلة "${nextStage?.title || 'الختامية'}" أو التدرّب في المحادثة لرفع مهارة ${weakest.label}.`;
    reason = `أنهيت جميع مراحل المستوى ${profile.level}، والخطوة المثالية الآن تعزيز مهارة ${weakest.label} (${weakest.value}%).`;
  } else if (weeklyRemainingXp > 0 && weeklyRemainingXp <= 80) {
    recommendedTab = 'exercises';
    title = `اقتربت من هدفك الأسبوعي — متبقٍ ${weeklyRemainingXp} XP فقط!`;
    body = `يا ${profile.displayName}، أكمل مرحلة "${nextStage?.title || 'اليوم'}" في ${profile.targetLanguage} لتحقق هدفك الأسبوعي وتقوّي مهارة ${weakest.label} (${weakest.value}%).`;
    reason = `يتبقى ${weeklyRemainingXp} نقطة فقط لإكمال هدفك الأسبوعي (${profile.weeklyTargetXp} XP).`;
  } else {
    recommendedTab = 'exercises';
    title = `خطتك الذكية اليوم في ${profile.targetLanguage}: ${nextStage?.title || 'تمرين جديد'}`;
    body = `مرحباً ${profile.displayName}! تذكيرك اليومي (${profile.reminderTime}): ابدأ "${nextStage?.title || 'المرحلة التالية'}" لتطوير مهارة ${weakest.label} (${weakest.value}%) خلال ${profile.dailyGoalMinutes} دقيقة.`;
    reason = `بناءً على تحليل مستواك، مهارة ${weakest.label} (${weakest.value}%) هي الأجدر بالتدريب اليوم بجانب المرحلة ${nextStageIdx + 1}.`;
  }

  return {
    id: `daily-${dateKey}`,
    dateKey,
    title: clampText(title, 115),
    body: clampText(body, 290),
    reason,
    weakestSkillKey: weakest.key,
    weakestSkillLabel: weakest.label,
    weakestSkillScore: weakest.value,
    recommendedTab,
    recommendedStageIdx: nextStageIdx,
    recommendedStageTitle: nextStage?.title || 'المرحلة التالية',
    dueCardsCount,
    weeklyRemainingXp,
  };
}
