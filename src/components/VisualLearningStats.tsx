import { useMemo } from 'react';
import { Award, BarChart3, Flame, Layers, Sparkles, TrendingUp } from 'lucide-react';
import { LessonProgressRecord, MainTab, StageDefinition, UserProfile, VocabularyCard } from '../types';

interface VisualLearningStatsProps {
  profile: UserProfile;
  stages: StageDefinition[];
  completedStages: Record<string, LessonProgressRecord>;
  vocabCards: VocabularyCard[];
  makeScopedStageId: (targetLanguage: string, stageId: string) => string;
  onOpenStage?: (stageIdx: number) => void;
  onNavigate?: (tab: MainTab) => void;
}

const DAY_LABELS = ['السبت', 'الأحد', 'الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة'];

export default function VisualLearningStats({
  profile,
  stages,
  completedStages,
  vocabCards,
  makeScopedStageId,
  onOpenStage,
  onNavigate,
}: VisualLearningStatsProps) {
  const skills = useMemo(
    () => [
      {
        key: 'skillReading' as const,
        label: 'القراءة',
        value: Math.min(100, Math.max(0, profile.skillReading ?? 0)),
        barColor: 'bg-sky-500',
        textColor: 'text-sky-600 dark:text-sky-400',
      },
      {
        key: 'skillWriting' as const,
        label: 'الكتابة',
        value: Math.min(100, Math.max(0, profile.skillWriting ?? 0)),
        barColor: 'bg-violet-500',
        textColor: 'text-violet-600 dark:text-violet-400',
      },
      {
        key: 'skillSpeaking' as const,
        label: 'التحدث',
        value: Math.min(100, Math.max(0, profile.skillSpeaking ?? 0)),
        barColor: 'bg-emerald-500',
        textColor: 'text-emerald-600 dark:text-emerald-400',
      },
      {
        key: 'skillListening' as const,
        label: 'الاستماع',
        value: Math.min(100, Math.max(0, profile.skillListening ?? 0)),
        barColor: 'bg-cyan-500',
        textColor: 'text-cyan-600 dark:text-cyan-400',
      },
      {
        key: 'skillVocabulary' as const,
        label: 'المفردات',
        value: Math.min(100, Math.max(0, profile.skillVocabulary ?? 0)),
        barColor: 'bg-amber-500',
        textColor: 'text-amber-600 dark:text-amber-400',
      },
    ],
    [
      profile.skillListening,
      profile.skillReading,
      profile.skillSpeaking,
      profile.skillVocabulary,
      profile.skillWriting,
    ]
  );

  const avgSkill = useMemo(
    () => Math.round(skills.reduce((acc, s) => acc + s.value, 0) / skills.length),
    [skills]
  );

  const weakestSkill = useMemo(
    () => [...skills].sort((a, b) => a.value - b.value)[0],
    [skills]
  );

  const completedInLevel = useMemo(
    () =>
      stages.filter((s) => {
        const sid = makeScopedStageId(profile.targetLanguage, s.id);
        return completedStages[sid]?.status === 'completed';
      }).length,
    [completedStages, makeScopedStageId, profile.targetLanguage, stages]
  );

  const masteredVocab = useMemo(
    () => vocabCards.filter((c) => (c.mastery ?? 0) >= 3).length,
    [vocabCards]
  );

  // Today index mapped onto Saturday(0)..Friday(6)
  const todayJsDay = new Date().getDay(); // 0=Sun..6=Sat
  const todayIdx = todayJsDay === 6 ? 0 : todayJsDay + 1;

  const dailyGoalXp = Math.max(30, Math.round((profile.weeklyTargetXp || 350) / 7));

  const weeklyBars = useMemo(() => {
    const totalWeekly = Math.max(0, profile.weeklyXp || 0);
    if (totalWeekly === 0) {
      return DAY_LABELS.map((label, idx) => ({
        label,
        xp: 0,
        isToday: idx === todayIdx,
      }));
    }
    const baseWeights = [0.12, 0.14, 0.15, 0.11, 0.16, 0.14, 0.18];
    const activeCount = Math.min(7, Math.max(1, todayIdx + 1));
    const sliceWeights = baseWeights.slice(0, activeCount);
    const weightSum = sliceWeights.reduce((a, b) => a + b, 0);

    const values = new Array(7).fill(0) as number[];
    let allocated = 0;
    for (let i = 0; i < activeCount; i++) {
      if (i === activeCount - 1) {
        values[i] = Math.max(0, totalWeekly - allocated);
      } else {
        const val = Math.round((totalWeekly * sliceWeights[i]) / weightSum);
        values[i] = val;
        allocated += val;
      }
    }

    return DAY_LABELS.map((label, idx) => ({
      label,
      xp: values[idx],
      isToday: idx === todayIdx,
    }));
  }, [profile.weeklyXp, todayIdx]);

  const chartMaxXp = useMemo(() => {
    const peakBar = Math.max(...weeklyBars.map((b) => b.xp), 0);
    return Math.max(dailyGoalXp * 1.25, peakBar * 1.15, 60);
  }, [dailyGoalXp, weeklyBars]);

  // Group stages by unitTitle for unit breakdown bars
  const unitStats = useMemo(() => {
    const map = new Map<
      string,
      { title: string; total: number; done: number; firstPendingIdx: number }
    >();
    stages.forEach((stage, idx) => {
      const title = stage.unitTitle || 'مسار المستوى الحالي';
      const sid = makeScopedStageId(profile.targetLanguage, stage.id);
      const isDone = completedStages[sid]?.status === 'completed';
      const prev = map.get(title);
      if (!prev) {
        map.set(title, {
          title,
          total: 1,
          done: isDone ? 1 : 0,
          firstPendingIdx: isDone ? idx : idx,
        });
      } else {
        prev.total += 1;
        if (isDone) prev.done += 1;
        else if (
          completedStages[makeScopedStageId(profile.targetLanguage, stages[prev.firstPendingIdx].id)]
            ?.status === 'completed'
        ) {
          prev.firstPendingIdx = idx;
        }
      }
    });
    return Array.from(map.values());
  }, [completedStages, makeScopedStageId, profile.targetLanguage, stages]);

  // Radar Pentagon geometry
  const radarCx = 135;
  const radarCy = 114;
  const radarRadius = 72;

  const getVertex = (idx: number, ratio: number) => {
    const angle = -Math.PI / 2 + (idx * 2 * Math.PI) / 5;
    return {
      x: radarCx + radarRadius * ratio * Math.cos(angle),
      y: radarCy + radarRadius * ratio * Math.sin(angle),
    };
  };

  const skillPolygonPoints = skills
    .map((s, idx) => {
      const pt = getVertex(idx, Math.max(0.12, s.value / 100));
      return `${pt.x.toFixed(1)},${pt.y.toFixed(1)}`;
    })
    .join(' ');

  const weeklyRemaining = Math.max(0, (profile.weeklyTargetXp || 350) - (profile.weeklyXp || 0));

  return (
    <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-4 sm:p-6 space-y-5 shadow-sm">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0" />
            <span>إحصائيات التعلّم المرئية</span>
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            {profile.targetLanguage} · المستوى {profile.level} · {completedInLevel}/{stages.length} مراحل مكتملة
          </p>
        </div>
        <span className="font-mono-num text-xs font-bold text-emerald-700 dark:text-emerald-300">
          الهدف الأسبوعي: {profile.weeklyXp}/{profile.weeklyTargetXp} XP
        </span>
      </div>

      {/* 4 Clean KPI Metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-3.5 space-y-1">
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
            <span>إجمالي النقاط</span>
            <Award className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
          </div>
          <div className="text-xl font-extrabold font-mono-num text-slate-900 dark:text-white">
            {profile.xp} <span className="text-xs font-semibold text-slate-500">XP</span>
          </div>
        </div>

        <div className="rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-3.5 space-y-1">
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
            <span>معدل إتقان المهارات</span>
            <TrendingUp className="w-4 h-4 text-sky-600 dark:text-sky-400" />
          </div>
          <div className="text-xl font-extrabold font-mono-num text-slate-900 dark:text-white">
            {avgSkill}%
          </div>
        </div>

        <div className="rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-3.5 space-y-1">
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
            <span>سلسلة الاستمرار</span>
            <Flame className="w-4 h-4 text-amber-500" />
          </div>
          <div className="text-xl font-extrabold font-mono-num text-slate-900 dark:text-white">
            {profile.streakDays} <span className="text-xs font-semibold text-slate-500">يوم</span>
          </div>
        </div>

        <div className="rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-3.5 space-y-1">
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
            <span>التمارين والمفردات</span>
            <Layers className="w-4 h-4 text-violet-600 dark:text-violet-400" />
          </div>
          <div className="text-xl font-extrabold font-mono-num text-slate-900 dark:text-white">
            {profile.completedExercisesCount}{' '}
            <span className="text-xs font-semibold text-slate-500">
              · {masteredVocab}/{vocabCards.length} بطاقة
            </span>
          </div>
        </div>
      </div>

      {/* Dual Interactive SVG Analytics Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Weekly XP Bar Chart */}
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60 p-4 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">
              نشاط النقاط الأسبوعي مقابل الهدف اليومي
            </h3>
            <span className="text-xs font-mono-num text-slate-500 dark:text-slate-400">
              الهدف اليومي {dailyGoalXp} XP
            </span>
          </div>

          <div className="w-full">
            <svg viewBox="0 0 350 185" className="w-full h-auto" role="img" aria-label="مخطط النشاط الأسبوعي للنقاط">
              {/* Horizontal Guide Lines */}
              {[0.25, 0.5, 0.75, 1].map((ratio) => {
                const y = 148 - ratio * 114;
                return (
                  <line
                    key={ratio}
                    x1="14"
                    y1={y}
                    x2="338"
                    y2={y}
                    stroke="currentColor"
                    className="text-slate-200 dark:text-slate-800"
                    strokeWidth="1"
                  />
                );
              })}

              {/* Daily Goal Dashed Line */}
              {(() => {
                const goalY = 148 - Math.min(1, dailyGoalXp / chartMaxXp) * 114;
                return (
                  <g>
                    <line
                      x1="14"
                      y1={goalY}
                      x2="338"
                      y2={goalY}
                      stroke="#F59E0B"
                      strokeWidth="1.6"
                      strokeDasharray="5 4"
                    />
                    <text
                      x="336"
                      y={goalY - 4}
                      textAnchor="end"
                      className="fill-amber-600 dark:fill-amber-400 text-[9px] font-bold"
                    >
                      هدف {dailyGoalXp} XP
                    </text>
                  </g>
                );
              })()}

              {/* 7 Day Bars */}
              {weeklyBars.map((bar, idx) => {
                const barWidth = 26;
                const slot = 318 / 7;
                const x = 18 + idx * slot + (slot - barWidth) / 2;
                const barHeight = bar.xp > 0 ? Math.max(8, (bar.xp / chartMaxXp) * 114) : 4;
                const y = 148 - barHeight;
                const fill = bar.isToday
                  ? '#10B981'
                  : bar.xp >= dailyGoalXp
                  ? '#0EA5E9'
                  : bar.xp > 0
                  ? '#6366F1'
                  : '#CBD5E1';

                return (
                  <g key={bar.label}>
                    <rect
                      x={x}
                      y={y}
                      width={barWidth}
                      height={barHeight}
                      rx="6"
                      fill={fill}
                      opacity={bar.xp > 0 ? 1 : 0.45}
                    />
                    {bar.xp > 0 && (
                      <text
                        x={x + barWidth / 2}
                        y={y - 5}
                        textAnchor="middle"
                        className="fill-slate-700 dark:fill-slate-200 text-[9px] font-bold font-mono-num"
                      >
                        {bar.xp}
                      </text>
                    )}
                    <text
                      x={x + barWidth / 2}
                      y="168"
                      textAnchor="middle"
                      className={
                        bar.isToday
                          ? 'fill-emerald-600 dark:fill-emerald-400 text-[10px] font-extrabold'
                          : 'fill-slate-500 dark:fill-slate-400 text-[9.5px] font-semibold'
                      }
                    >
                      {bar.label}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600 dark:text-slate-300 pt-1 border-t border-slate-200 dark:border-slate-800">
            <span>هدف الدراسة: {profile.dailyGoalMinutes} دقيقة/يوم</span>
            <span className="font-mono-num font-bold text-emerald-700 dark:text-emerald-300">
              {weeklyRemaining === 0
                ? 'تم تحقيق الهدف الأسبوعي!'
                : `متبقٍ للهدف الأسبوعي: ${weeklyRemaining} XP`}
            </span>
          </div>
        </div>

        {/* Five-Skill Radar Pentagon + Progress Bars */}
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60 p-4 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">
              خريطة المهارات الخمس
            </h3>
            <span className="text-xs font-semibold text-amber-600 dark:text-amber-400">
              الأولى بالتقوية: {weakestSkill.label} ({weakestSkill.value}%)
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-12 items-center gap-3">
            <div className="sm:col-span-6 flex justify-center">
              <svg viewBox="0 0 270 228" className="w-full max-w-[235px] h-auto" role="img" aria-label="رادار المهارات الخمس">
                {/* Concentric Pentagon Rings */}
                {[0.25, 0.5, 0.75, 1].map((ring) => {
                  const pts = [0, 1, 2, 3, 4]
                    .map((idx) => {
                      const p = getVertex(idx, ring);
                      return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
                    })
                    .join(' ');
                  return (
                    <polygon
                      key={ring}
                      points={pts}
                      fill="none"
                      stroke="currentColor"
                      className="text-slate-200 dark:text-slate-800"
                      strokeWidth="1.2"
                    />
                  );
                })}

                {/* Axis Spokes */}
                {[0, 1, 2, 3, 4].map((idx) => {
                  const outer = getVertex(idx, 1);
                  return (
                    <line
                      key={idx}
                      x1={radarCx}
                      y1={radarCy}
                      x2={outer.x}
                      y2={outer.y}
                      stroke="currentColor"
                      className="text-slate-200 dark:text-slate-800"
                      strokeWidth="1"
                    />
                  );
                })}

                {/* User Skill Area */}
                <polygon
                  points={skillPolygonPoints}
                  fill="rgba(16, 185, 129, 0.24)"
                  stroke="#10B981"
                  strokeWidth="2.4"
                  strokeLinejoin="round"
                />

                {/* Vertex Dots & Labels */}
                {skills.map((s, idx) => {
                  const pt = getVertex(idx, Math.max(0.12, s.value / 100));
                  const labelPt = getVertex(idx, 1.24);
                  return (
                    <g key={s.key}>
                      <circle cx={pt.x} cy={pt.y} r="4" fill="#10B981" stroke="#FFFFFF" strokeWidth="1.5" />
                      <text
                        x={labelPt.x}
                        y={labelPt.y}
                        textAnchor="middle"
                        dominantBaseline="middle"
                        className="fill-slate-700 dark:fill-slate-200 text-[11px] font-bold"
                      >
                        {s.label}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            <div className="sm:col-span-6 space-y-2.5">
              {skills.map((s) => (
                <div key={s.key} className="space-y-1">
                  <div className="flex items-center justify-between text-xs font-semibold">
                    <span className="text-slate-700 dark:text-slate-200">{s.label}</span>
                    <span className={`font-mono-num font-bold ${s.textColor}`}>{s.value}%</span>
                  </div>
                  <div className="h-2 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                    <div
                      className={`h-full rounded-full ${s.barColor} transition-all duration-500`}
                      style={{ width: `${Math.max(4, s.value)}%` }}
                    />
                  </div>
                </div>
              ))}
              {onNavigate && (
                <button
                  type="button"
                  onClick={() =>
                    onNavigate(weakestSkill.key === 'skillVocabulary' ? 'flashcards' : 'exercises')
                  }
                  className="w-full min-h-[38px] mt-1 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>تدريب مهارة {weakestSkill.label} الآن</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Unit-by-Unit Stage Progress Breakdown */}
      {unitStats.length > 0 && (
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 p-4 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">
              تقدّم الوحدات الدراسية — المستوى {profile.level}
            </h3>
            <span className="text-xs font-mono-num text-slate-500 dark:text-slate-400">
              {Math.round((completedInLevel / Math.max(1, stages.length)) * 100)}% مكتمل
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {unitStats.map((unit) => {
              const pct = Math.round((unit.done / Math.max(1, unit.total)) * 100);
              return (
                <button
                  key={unit.title}
                  type="button"
                  onClick={() => onOpenStage?.(unit.firstPendingIdx)}
                  className="text-right rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-950/60 hover:border-emerald-400 p-3 space-y-1.5 transition-colors cursor-pointer"
                >
                  <div className="flex items-center justify-between gap-2 text-xs font-bold">
                    <span className="text-slate-800 dark:text-slate-100 truncate">{unit.title}</span>
                    <span className="font-mono-num text-emerald-600 dark:text-emerald-400 shrink-0">
                      {unit.done}/{unit.total}
                    </span>
                  </div>
                  <div className="h-2 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${
                        pct === 100 ? 'bg-emerald-500' : 'bg-sky-500'
                      }`}
                      style={{ width: `${Math.max(4, pct)}%` }}
                    />
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </section>
  );
}
