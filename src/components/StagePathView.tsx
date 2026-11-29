import { useMemo, useState } from 'react';
import {
  Award,
  BookOpen,
  Check,
  Headphones,
  Languages,
  Layers,
  Lock,
  Mic,
  PenTool,
  Play,
  Sparkles,
  Star,
  Trophy,
  Zap,
} from 'lucide-react';
import { ExerciseMode, LessonProgressRecord, StageDefinition, UserProfile } from '../types';

interface StagePathViewProps {
  profile: UserProfile;
  stages: StageDefinition[];
  completedStages: Record<string, LessonProgressRecord>;
  activeStageIdx: number;
  highestUnlockedIdx: number;
  makeScopedStageId: (targetLanguage: string, stageId: string) => string;
  onSelectStage: (idx: number) => void;
}

function PathCompanionIllustration({ variant }: { variant: number }) {
  const kind = variant % 4;
  if (kind === 0) {
    // Original My Language friendly learner with headphones & star book
    return (
      <svg viewBox="0 0 110 110" className="w-16 h-16 sm:w-24 sm:h-24 drop-shadow-sm" aria-hidden="true">
        <ellipse cx="55" cy="98" rx="34" ry="7" fill="currentColor" className="text-slate-200 dark:text-slate-800" />
        {/* Body */}
        <path d="M 32 95 C 34 73 43 68 55 68 C 67 68 76 73 78 95 Z" fill="#0284C7" />
        {/* Book */}
        <rect x="35" y="75" width="40" height="18" rx="4" fill="#FBBF24" stroke="#B45309" strokeWidth="2" />
        <line x1="55" y1="75" x2="55" y2="93" stroke="#B45309" strokeWidth="2" />
        {/* Head */}
        <circle cx="55" cy="46" r="19" fill="#FED7AA" />
        {/* Hair */}
        <path d="M 36 42 C 36 23 74 23 74 42 C 66 34 44 34 36 42 Z" fill="#1E293B" />
        {/* Headphones */}
        <path d="M 34 46 C 34 24 76 24 76 46" fill="none" stroke="#10B981" strokeWidth="4.5" strokeLinecap="round" />
        <rect x="30" y="40" width="7" height="14" rx="3.5" fill="#059669" />
        <rect x="73" y="40" width="7" height="14" rx="3.5" fill="#059669" />
        {/* Eyes & Smile */}
        <circle cx="48" cy="46" r="2.6" fill="#0F172A" />
        <circle cx="62" cy="46" r="2.6" fill="#0F172A" />
        <path d="M 48 54 Q 55 60 62 54" fill="none" stroke="#9A3412" strokeWidth="2.4" strokeLinecap="round" />
        {/* Floating sparkle badge */}
        <circle cx="88" cy="24" r="9" fill="#FEF3C7" />
        <path d="M 88 18 L 90 22 L 94 24 L 90 26 L 88 30 L 86 26 L 82 24 L 86 22 Z" fill="#F59E0B" />
      </svg>
    );
  }
  if (kind === 1) {
    // Learner with coffee mug & notebook
    return (
      <svg viewBox="0 0 110 110" className="w-16 h-16 sm:w-24 sm:h-24 drop-shadow-sm" aria-hidden="true">
        <ellipse cx="55" cy="98" rx="34" ry="7" fill="currentColor" className="text-slate-200 dark:text-slate-800" />
        <path d="M 31 95 C 33 73 43 68 55 68 C 67 68 77 73 79 95 Z" fill="#7C3AED" />
        <circle cx="55" cy="45" r="19" fill="#FDBA74" />
        <path d="M 35 43 C 35 24 75 24 75 43 C 66 34 45 34 35 43 Z" fill="#0F172A" />
        <circle cx="48" cy="46" r="2.6" fill="#0F172A" />
        <circle cx="62" cy="46" r="2.6" fill="#0F172A" />
        <path d="M 49 54 Q 55 59 61 54" fill="none" stroke="#7C2D12" strokeWidth="2.4" strokeLinecap="round" />
        {/* Coffee cup */}
        <rect x="69" y="72" width="16" height="17" rx="4" fill="#FFFFFF" stroke="#475569" strokeWidth="2" />
        <path d="M 85 76 C 90 76 90 84 85 84" fill="none" stroke="#475569" strokeWidth="2" />
        <path d="M 74 66 Q 76 62 74 58" fill="none" stroke="#94A3B8" strokeWidth="2" strokeLinecap="round" />
        <path d="M 80 66 Q 82 62 80 58" fill="none" stroke="#94A3B8" strokeWidth="2" strokeLinecap="round" />
      </svg>
    );
  }
  if (kind === 2) {
    // Traveler with compass badge
    return (
      <svg viewBox="0 0 110 110" className="w-16 h-16 sm:w-24 sm:h-24 drop-shadow-sm" aria-hidden="true">
        <ellipse cx="55" cy="98" rx="34" ry="7" fill="currentColor" className="text-slate-200 dark:text-slate-800" />
        <path d="M 32 95 C 34 73 43 68 55 68 C 67 68 76 73 78 95 Z" fill="#059669" />
        <circle cx="55" cy="45" r="19" fill="#FED7AA" />
        {/* Cap */}
        <path d="M 35 38 C 38 22 72 22 75 38 Z" fill="#0EA5E9" />
        <rect x="33" y="36" width="46" height="5" rx="2.5" fill="#0284C7" />
        <circle cx="48" cy="47" r="2.6" fill="#0F172A" />
        <circle cx="62" cy="47" r="2.6" fill="#0F172A" />
        <path d="M 48 54 Q 55 59 62 54" fill="none" stroke="#9A3412" strokeWidth="2.4" strokeLinecap="round" />
        {/* Map card */}
        <rect x="26" y="75" width="24" height="17" rx="3" fill="#BAE6FD" stroke="#0284C7" strokeWidth="2" />
        <circle cx="38" cy="83" r="3" fill="#EF4444" />
      </svg>
    );
  }
  // Trophy cheerer
  return (
    <svg viewBox="0 0 110 110" className="w-16 h-16 sm:w-24 sm:h-24 drop-shadow-sm" aria-hidden="true">
      <ellipse cx="55" cy="98" rx="34" ry="7" fill="currentColor" className="text-slate-200 dark:text-slate-800" />
      <path d="M 32 95 C 34 73 43 68 55 68 C 67 68 76 73 78 95 Z" fill="#D97706" />
      <circle cx="55" cy="45" r="19" fill="#FED7AA" />
      <path d="M 36 42 C 36 24 74 24 74 42 C 66 34 44 34 36 42 Z" fill="#334155" />
      <circle cx="48" cy="46" r="2.6" fill="#0F172A" />
      <circle cx="62" cy="46" r="2.6" fill="#0F172A" />
      <path d="M 47 54 Q 55 61 63 54" fill="none" stroke="#9A3412" strokeWidth="2.4" strokeLinecap="round" />
      {/* Mini Trophy */}
      <path d="M 73 68 H 89 V 76 C 89 81 85 84 81 84 C 77 84 73 81 73 76 Z" fill="#FBBF24" stroke="#B45309" strokeWidth="2" />
      <rect x="79" y="84" width="4" height="6" fill="#B45309" />
      <rect x="74" y="90" width="14" height="4" rx="2" fill="#B45309" />
    </svg>
  );
}

const MODE_ICON_MAP: Record<ExerciseMode, typeof Star> = {
  alphabet: Languages,
  sprint: Zap,
  writing: PenTool,
  speaking: Headphones,
  fillBlank: Sparkles,
  matching: Layers,
  reading: BookOpen,
};

const UNIT_PALETTES = [
  {
    banner: 'bg-sky-500 border-sky-700 text-white',
    nodeActive: 'bg-sky-500 border-sky-700 text-white',
    nodeDone: 'bg-amber-400 border-amber-600 text-amber-950',
    ring: 'ring-sky-400/50',
    tabActive: 'bg-sky-600 text-white border-sky-800',
  },
  {
    banner: 'bg-emerald-500 border-emerald-700 text-white',
    nodeActive: 'bg-emerald-500 border-emerald-700 text-white',
    nodeDone: 'bg-amber-400 border-amber-600 text-amber-950',
    ring: 'ring-emerald-400/50',
    tabActive: 'bg-emerald-600 text-white border-emerald-800',
  },
  {
    banner: 'bg-violet-500 border-violet-700 text-white',
    nodeActive: 'bg-violet-500 border-violet-700 text-white',
    nodeDone: 'bg-amber-400 border-amber-600 text-amber-950',
    ring: 'ring-violet-400/50',
    tabActive: 'bg-violet-600 text-white border-violet-800',
  },
  {
    banner: 'bg-amber-500 border-amber-700 text-white',
    nodeActive: 'bg-amber-500 border-amber-700 text-white',
    nodeDone: 'bg-emerald-500 border-emerald-700 text-white',
    ring: 'ring-amber-400/50',
    tabActive: 'bg-amber-600 text-white border-amber-800',
  },
];

export default function StagePathView({
  profile,
  stages,
  completedStages,
  activeStageIdx,
  highestUnlockedIdx,
  makeScopedStageId,
  onSelectStage,
}: StagePathViewProps) {
  const [selectedSectionIdx, setSelectedSectionIdx] = useState<'all' | number>('all');
  const [lockedNotice, setLockedNotice] = useState<string | null>(null);

  const groupedUnits = useMemo(() => {
    const groups: {
      unitTitle: string;
      cleanTitle: string;
      items: { stage: StageDefinition; idx: number }[];
    }[] = [];

    stages.forEach((stage, idx) => {
      const unitTitle = stage.unitTitle || 'المسار التعليمي المتدرج';
      const cleanTitle = unitTitle.replace(/^الوحدة\s*\d+\s*:\s*/, '').trim();
      const existing = groups.find((g) => g.unitTitle === unitTitle);
      if (existing) {
        existing.items.push({ stage, idx });
      } else {
        groups.push({ unitTitle, cleanTitle, items: [{ stage, idx }] });
      }
    });
    return groups;
  }, [stages]);

  const visibleUnits =
    selectedSectionIdx === 'all'
      ? groupedUnits.map((g, i) => ({ group: g, unitIdx: i }))
      : groupedUnits[selectedSectionIdx]
      ? [{ group: groupedUnits[selectedSectionIdx], unitIdx: selectedSectionIdx }]
      : groupedUnits.map((g, i) => ({ group: g, unitIdx: i }));

  // Gentle horizontal serpentine offsets that stay comfortably inside 360px+ viewports
  const curveOffsets = [0, 20, 32, 16, -16, -30, -14];

  return (
    <div className="space-y-5">
      {/* Section Switcher Bar (Clean, Wrap-safe, Zero Overlapping) */}
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => setSelectedSectionIdx('all')}
          className={`min-h-[40px] px-3.5 rounded-xl border border-b-[3px] text-xs font-extrabold cursor-pointer transition-all whitespace-nowrap ${
            selectedSectionIdx === 'all'
              ? 'bg-[#081B3E] dark:bg-emerald-600 text-white border-slate-950 dark:border-emerald-800'
              : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:border-emerald-500'
          }`}
        >
          كل الأقسام ({groupedUnits.length})
        </button>

        {groupedUnits.map((unit, uIdx) => {
          const palette = UNIT_PALETTES[uIdx % UNIT_PALETTES.length];
          const isSelected = selectedSectionIdx === uIdx;
          return (
            <button
              key={unit.unitTitle}
              type="button"
              onClick={() => setSelectedSectionIdx(uIdx)}
              className={`min-h-[40px] px-3.5 rounded-xl border border-b-[3px] text-xs font-extrabold cursor-pointer transition-all whitespace-nowrap ${
                isSelected
                  ? palette.tabActive
                  : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:border-emerald-500'
              }`}
            >
              القسم {uIdx + 1}: {unit.cleanTitle}
            </button>
          );
        })}
      </div>

      {lockedNotice && (
        <div
          role="status"
          className="rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-300 dark:border-amber-800 px-4 py-2.5 text-xs font-bold text-amber-800 dark:text-amber-200 flex items-center justify-between gap-2"
        >
          <span>{lockedNotice}</span>
          <button
            type="button"
            onClick={() => setLockedNotice(null)}
            className="text-amber-700 dark:text-amber-300 underline cursor-pointer shrink-0"
          >
            إغلاق
          </button>
        </div>
      )}

      {/* Units & Circular Winding Path */}
      <div className="space-y-8">
        {visibleUnits.map(({ group, unitIdx }) => {
          const palette = UNIT_PALETTES[unitIdx % UNIT_PALETTES.length];
          const firstUnlockedInUnit =
            group.items.find(({ idx }) => idx <= highestUnlockedIdx)?.idx ?? group.items[0]?.idx ?? 0;

          return (
            <div key={group.unitTitle} className="space-y-5">
              {/* Unit Header Card (Matches Reference Banner Layout Without Overlap) */}
              <div
                className={`rounded-2xl border-b-4 px-4 py-3.5 flex items-center justify-between gap-3 shadow-sm ${palette.banner}`}
              >
                <div className="min-w-0 flex-1 space-y-0.5">
                  <div className="text-xs font-bold opacity-90">
                    القسم {unitIdx + 1}، الوحدة {unitIdx + 1} · {profile.targetLanguage}
                  </div>
                  <h3 className="text-base sm:text-lg font-extrabold leading-snug truncate">
                    {group.cleanTitle}
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    if (firstUnlockedInUnit <= highestUnlockedIdx) {
                      onSelectStage(firstUnlockedInUnit);
                    } else {
                      setLockedNotice(`أكمل المرحلة ${highestUnlockedIdx + 1} أولاً لفتح هذا القسم.`);
                    }
                  }}
                  className="min-h-[44px] px-3.5 rounded-xl bg-white/15 hover:bg-white/25 border border-white/25 text-white text-xs font-extrabold flex items-center gap-2 shrink-0 cursor-pointer transition-colors"
                  title="فتح تمارين هذا القسم"
                >
                  <BookOpen className="w-4 h-4" />
                  <span className="hidden sm:inline">ابدأ القسم</span>
                </button>
              </div>

              {/* Winding Circular Stage Nodes with Non-Overlapping Side Companions */}
              <div className="max-w-md mx-auto py-2 flex flex-col items-center gap-6">
                {group.items.map(({ stage: st, idx }, localIdx) => {
                  const scopedId = makeScopedStageId(profile.targetLanguage, st.id);
                  const done = completedStages[scopedId]?.status === 'completed';
                  const unlocked = idx <= highestUnlockedIdx;
                  const currentActive = idx === activeStageIdx;
                  const ModeIcon = MODE_ICON_MAP[st.mode] || Star;
                  const offsetPx = curveOffsets[idx % curveOffsets.length];
                  const showCompanionHere = localIdx === 1 || (group.items.length >= 4 && localIdx === 3);
                  const companionOnLeft = localIdx % 2 === 1;

                  return (
                    <div
                      key={st.id}
                      className="w-full flex items-center justify-center gap-4 px-2"
                    >
                      {/* Left Spacer / Companion Column (Dedicated Space, Zero Overlap) */}
                      <div className="flex flex-1 justify-end items-center min-w-[52px]">
                        {showCompanionHere && companionOnLeft && (
                          <div className="pointer-events-none select-none opacity-95">
                            <PathCompanionIllustration variant={unitIdx + localIdx} />
                          </div>
                        )}
                      </div>

                      {/* Center Winding Circular Stage Node */}
                      <div
                        className="flex flex-col items-center shrink-0 transition-transform"
                        style={{ transform: `translateX(${offsetPx}px)` }}
                      >
                        {currentActive && (
                          <div className="mb-2 px-3 py-1 rounded-xl bg-white dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 text-emerald-700 dark:text-emerald-300 text-xs font-extrabold shadow-sm flex items-center gap-1 whitespace-nowrap">
                            <Play className="w-3 h-3 fill-current" />
                            <span>{done ? 'مراجعة' : 'ابدأ'}</span>
                          </div>
                        )}

                        <button
                          type="button"
                          onClick={() => {
                            if (!unlocked) {
                              setLockedNotice(
                                `أكمل المرحلة ${highestUnlockedIdx + 1} أولاً لفتح "${st.title}".`
                              );
                              return;
                            }
                            setLockedNotice(null);
                            onSelectStage(idx);
                          }}
                          aria-label={`المرحلة ${st.order}: ${st.title}`}
                          className={`relative w-[76px] h-[76px] rounded-full border-b-[6px] flex items-center justify-center transition-all cursor-pointer active:translate-y-1 ${
                            !unlocked
                              ? 'bg-slate-200 dark:bg-slate-800 border-slate-300 dark:border-slate-700 text-slate-400'
                              : done
                              ? `${palette.nodeDone} shadow-md`
                              : currentActive
                              ? `${palette.nodeActive} ring-4 ${palette.ring} shadow-lg`
                              : 'bg-sky-500 border-sky-700 text-white shadow-md hover:brightness-105'
                          }`}
                        >
                          {!unlocked ? (
                            <Lock className="w-7 h-7" />
                          ) : done ? (
                            <Check className="w-8 h-8 stroke-[3]" />
                          ) : st.mode === 'speaking' ? (
                            <Mic className="w-7 h-7" />
                          ) : idx === stages.length - 1 ? (
                            <Trophy className="w-7 h-7" />
                          ) : (
                            <ModeIcon className="w-7 h-7" />
                          )}
                        </button>

                        {/* Clean Stage Caption & Stars Below Node (Zero Overlap) */}
                        <div className="mt-2 text-center max-w-[165px] space-y-0.5">
                          {done && (
                            <div className="flex items-center justify-center gap-0.5 text-amber-400">
                              <Star className="w-3.5 h-3.5 fill-amber-400" />
                              <Star className="w-3.5 h-3.5 fill-amber-400" />
                              <Star className="w-3.5 h-3.5 fill-amber-400" />
                            </div>
                          )}
                          <div className="text-xs font-extrabold text-slate-800 dark:text-slate-100 leading-snug">
                            {st.order}. {st.title}
                          </div>
                          <div className="text-[11px] font-mono-num font-bold text-slate-500 dark:text-slate-400 flex items-center justify-center gap-1">
                            <Award className="w-3 h-3 text-emerald-500" />
                            <span>+{st.xpReward} XP</span>
                          </div>
                        </div>
                      </div>

                      {/* Right Spacer / Companion Column (Dedicated Space, Zero Overlap) */}
                      <div className="flex flex-1 justify-start items-center min-w-[52px]">
                        {showCompanionHere && !companionOnLeft && (
                          <div className="pointer-events-none select-none opacity-95">
                            <PathCompanionIllustration variant={unitIdx + localIdx + 2} />
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
