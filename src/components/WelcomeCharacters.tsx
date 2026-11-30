import { useEffect, useState } from 'react';
import { ArrowLeft, Sparkles, Volume2 } from 'lucide-react';
import { speakText } from '../lib/speech';

export type CharacterGender = 'boy' | 'girl';
export type CharacterAccessory = 'none' | 'notebook' | 'headphones' | 'glasses';
export type CharacterPose = 'idle' | 'wave' | 'notebook' | 'trophy';

interface WelcomeCharacterSvgProps {
  gender: CharacterGender;
  accessory?: CharacterAccessory;
  pose?: CharacterPose;
  mood?: 'neutral' | 'celebrate' | 'encourage';
  mouthStep?: number;
  portraitOnly?: boolean;
  bgFrom?: string;
  bgTo?: string;
  className?: string;
  ariaLabel?: string;
}

export function WelcomeCharacterSvg({
  gender,
  accessory = 'none',
  pose = 'idle',
  mood = 'neutral',
  mouthStep = 0,
  portraitOnly = false,
  bgFrom,
  bgTo,
  className = 'w-full h-full',
  ariaLabel,
}: WelcomeCharacterSvgProps) {
  const [blinking, setBlinking] = useState(false);

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setBlinking(true);
      window.setTimeout(() => setBlinking(false), 145);
    }, 3400);
    return () => window.clearInterval(intervalId);
  }, []);

  const isGirl = gender === 'girl';
  const defaultBgFrom = isGirl ? '#fdf2f8' : '#fefce8';
  const defaultBgTo = isGirl ? '#fbcfe8' : '#bae6fd';
  const gradId = `wc-${gender}-${accessory}-${portraitOnly ? 'p' : 'f'}`;

  const renderMouth = (cy: number) => {
    if (mouthStep === 1) {
      return <ellipse cx="60" cy={cy} rx="5.5" ry="3.2" fill="#9f1239" />;
    }
    if (mouthStep === 2) {
      return <ellipse cx="60" cy={cy + 0.5} rx="6.5" ry="4.8" fill="#9f1239" />;
    }
    if (mouthStep === 3) {
      return <ellipse cx="60" cy={cy} rx="4.2" ry="4.2" fill="#9f1239" />;
    }
    if (mood === 'celebrate') {
      return (
        <path
          d={`M 51 ${cy - 2} Q 60 ${cy + 9} 69 ${cy - 2} Z`}
          fill="#9f1239"
          stroke="#7c2d12"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
      );
    }
    if (mood === 'encourage') {
      return (
        <path
          d={`M 53 ${cy + 1} Q 60 ${cy - 1} 67 ${cy + 1}`}
          fill="none"
          stroke="#7c2d12"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
      );
    }
    return (
      <path
        d={`M 52 ${cy - 1} Q 60 ${cy + 6} 68 ${cy - 1}`}
        fill="none"
        stroke="#7c2d12"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
    );
  };

  if (portraitOnly) {
    return (
      <svg
        viewBox="0 0 120 120"
        className={className}
        aria-label={ariaLabel}
        aria-hidden={!ariaLabel}
      >
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={bgFrom || defaultBgFrom} />
            <stop offset="100%" stopColor={bgTo || defaultBgTo} />
          </linearGradient>
        </defs>
        <rect width="120" height="120" fill={`url(#${gradId})`} />
        <circle cx="98" cy="22" r="22" fill="rgba(255,255,255,0.28)" />

        {/* Back hair for Girl */}
        {isGirl && (
          <path
            d="M 27 56 C 24 80, 29 102, 40 108 L 80 108 C 91 102, 96 80, 93 56 C 90 25, 30 25, 27 56 Z"
            fill="#5C3317"
          />
        )}

        {/* Outfit & White Collar */}
        {isGirl ? (
          <g>
            {/* White blouse sleeves & shoulders */}
            <path d="M 18 120 C 21 90, 99 90, 102 120 Z" fill="#FFFFFF" />
            {/* Pink sweater vest */}
            <path d="M 33 120 C 35 92, 85 92, 87 120 Z" fill="#F43F5E" />
            <path d="M 46 92 L 60 105 L 74 92" fill="none" stroke="#E11D48" strokeWidth="3" strokeLinecap="round" />
            {/* White pointed collar */}
            <polygon points="44,90 58,98 51,105" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1" />
            <polygon points="76,90 62,98 69,105" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1" />
          </g>
        ) : (
          <g>
            {/* Yellow sweater */}
            <path d="M 18 120 C 21 90, 99 90, 102 120 Z" fill="#FACC15" />
            <path d="M 44 91 Q 60 105 76 91" fill="none" stroke="#CA8A04" strokeWidth="3" strokeLinecap="round" />
            {/* White shirt collar */}
            <polygon points="44,89 59,97 51,104" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1" />
            <polygon points="76,89 61,97 69,104" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1" />
          </g>
        )}

        {/* Neck */}
        <rect x="51" y="75" width="18" height="17" rx="8" fill="#FCD5B5" />

        {/* Ears */}
        <circle cx="31" cy="57" r="6" fill="#FCD5B5" />
        <circle cx="89" cy="57" r="6" fill="#FCD5B5" />

        {/* Face */}
        <ellipse cx="60" cy="55" rx="27" ry="26" fill="#FCD5B5" />

        {/* Rosy Cheeks */}
        <ellipse cx="41" cy="63" rx="5" ry="3" fill="#FB7185" opacity="0.45" />
        <ellipse cx="79" cy="63" rx="5" ry="3" fill="#FB7185" opacity="0.45" />

        {/* Hair Front & Headband */}
        {isGirl ? (
          <g>
            <path
              d="M 32 52 C 32 24, 88 24, 88 52 C 78 39, 64 36, 56 44 C 48 37, 38 42, 32 52 Z"
              fill="#6B3A24"
            />
            {/* Pink Headband matching welcome image */}
            <path
              d="M 33 44 C 42 26, 78 26, 87 44"
              fill="none"
              stroke="#F472B6"
              strokeWidth="6.5"
              strokeLinecap="round"
            />
          </g>
        ) : (
          <path
            d="M 31 52 C 30 22, 88 20, 90 51 C 84 40, 74 35, 64 41 C 55 34, 42 36, 31 52 Z"
            fill="#6B3A24"
          />
        )}

        {/* Eyebrows */}
        <path d="M 43 46 Q 48 43 53 46" fill="none" stroke="#4A2511" strokeWidth="2.2" strokeLinecap="round" />
        <path d="M 67 46 Q 72 43 77 46" fill="none" stroke="#4A2511" strokeWidth="2.2" strokeLinecap="round" />

        {/* Blinking Eyes */}
        {blinking ? (
          <>
            <path d="M 43 56 Q 48 59 53 56" stroke="#29170D" strokeWidth="2.6" fill="none" strokeLinecap="round" />
            <path d="M 67 56 Q 72 59 77 56" stroke="#29170D" strokeWidth="2.6" fill="none" strokeLinecap="round" />
          </>
        ) : (
          <>
            <ellipse cx="48" cy="56" rx="4.2" ry="4.6" fill="#FFFFFF" />
            <ellipse cx="72" cy="56" rx="4.2" ry="4.6" fill="#FFFFFF" />
            <circle cx="48.5" cy="56" r="3.1" fill="#3E2012" />
            <circle cx="72.5" cy="56" r="3.1" fill="#3E2012" />
            <circle cx="49.7" cy="54.7" r="1.2" fill="#FFFFFF" />
            <circle cx="73.7" cy="54.7" r="1.2" fill="#FFFFFF" />
          </>
        )}

        {/* Mouth */}
        {renderMouth(68)}

        {/* Accessories */}
        {accessory === 'glasses' && (
          <g fill="none" stroke="#0f172a" strokeWidth="2.2">
            <circle cx="48" cy="56" r="7.5" />
            <circle cx="72" cy="56" r="7.5" />
            <line x1="55.5" y1="56" x2="64.5" y2="56" />
          </g>
        )}
        {accessory === 'headphones' && (
          <g>
            <path
              d="M 27 56 C 27 20, 93 20, 93 56"
              fill="none"
              stroke={isGirl ? '#EC4899' : '#10B981'}
              strokeWidth="5"
              strokeLinecap="round"
            />
            <rect x="22" y="48" width="8" height="17" rx="4" fill={isGirl ? '#EC4899' : '#10B981'} />
            <rect x="90" y="48" width="8" height="17" rx="4" fill={isGirl ? '#EC4899' : '#10B981'} />
          </g>
        )}
        {accessory === 'notebook' && (
          <g transform="translate(80, 82) rotate(-10)">
            <rect x="0" y="0" width="22" height="26" rx="3" fill="#FFFFFF" stroke="#475569" strokeWidth="1.8" />
            <line x1="5" y1="7" x2="17" y2="7" stroke="#94A3B8" strokeWidth="1.8" />
            <line x1="5" y1="13" x2="17" y2="13" stroke="#94A3B8" strokeWidth="1.8" />
            <line x1="5" y1="19" x2="14" y2="19" stroke="#94A3B8" strokeWidth="1.8" />
          </g>
        )}
      </svg>
    );
  }

  // Full animated character illustration (for celebrations, path companions, talking coach)
  return (
    <svg
      viewBox="0 0 120 132"
      className={className}
      aria-label={ariaLabel}
      aria-hidden={!ariaLabel}
    >
      {/* Ground shadow */}
      <ellipse cx="60" cy="124" rx="32" ry="6" fill="rgba(15, 23, 42, 0.14)" />

      {/* Back Hair for Girl */}
      {isGirl && (
        <path
          d="M 32 48 C 28 70, 34 86, 44 90 L 76 90 C 86 86, 92 70, 88 48 C 85 20, 35 20, 32 48 Z"
          fill="#5C3317"
        />
      )}

      {/* Lower Body (Pants / Skirt) */}
      {isGirl ? (
        <path d="M 39 102 L 81 102 L 86 121 L 34 121 Z" fill="#475569" />
      ) : (
        <g>
          <rect x="42" y="102" width="15" height="20" rx="5" fill="#475569" />
          <rect x="63" y="102" width="15" height="20" rx="5" fill="#475569" />
        </g>
      )}

      {/* Left Arm (stationary or holding notebook) */}
      {pose === 'notebook' ? (
        <g>
          <path d="M 37 78 Q 28 92 43 96" fill="none" stroke={isGirl ? '#FFFFFF' : '#FACC15'} strokeWidth="9" strokeLinecap="round" />
          <circle cx="44" cy="96" r="5" fill="#FCD5B5" />
        </g>
      ) : (
        <g>
          <path d="M 37 78 Q 27 90 32 101" fill="none" stroke={isGirl ? '#FFFFFF' : '#FACC15'} strokeWidth="9" strokeLinecap="round" />
          <circle cx="32" cy="102" r="5" fill="#FCD5B5" />
        </g>
      )}

      {/* Right Arm (animated waving when pose === 'wave' or mood === 'celebrate'!) */}
      {pose === 'wave' || mood === 'celebrate' ? (
        <g className="animate-character-wave">
          <path
            d="M 82 78 Q 98 62 99 42"
            fill="none"
            stroke={isGirl ? '#FFFFFF' : '#FACC15'}
            strokeWidth="9"
            strokeLinecap="round"
          />
          <circle cx="99" cy="40" r="5.5" fill="#FCD5B5" />
          {/* Little sparkle lines around waving hand */}
          <path d="M 107 34 L 111 31" stroke="#F59E0B" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M 108 42 L 113 42" stroke="#10B981" strokeWidth="2.2" strokeLinecap="round" />
        </g>
      ) : pose === 'trophy' ? (
        <g>
          <path
            d="M 82 78 Q 94 72 95 58"
            fill="none"
            stroke={isGirl ? '#FFFFFF' : '#FACC15'}
            strokeWidth="9"
            strokeLinecap="round"
          />
          <circle cx="95" cy="56" r="5" fill="#FCD5B5" />
          {/* Mini Trophy */}
          <path d="M 88 38 H 104 V 46 C 104 51 100 54 96 54 C 92 54 88 51 88 46 Z" fill="#FBBF24" stroke="#B45309" strokeWidth="1.8" />
          <rect x="94" y="54" width="4" height="5" fill="#B45309" />
          <rect x="90" y="58" width="12" height="3" rx="1.5" fill="#B45309" />
        </g>
      ) : (
        <g>
          <path d="M 83 78 Q 93 90 88 101" fill="none" stroke={isGirl ? '#FFFFFF' : '#FACC15'} strokeWidth="9" strokeLinecap="round" />
          <circle cx="88" cy="102" r="5" fill="#FCD5B5" />
        </g>
      )}

      {/* Torso / Outfit */}
      {isGirl ? (
        <g>
          <path d="M 38 74 C 38 70, 82 70, 82 74 L 84 104 L 36 104 Z" fill="#F43F5E" rx="8" />
          <polygon points="48,71 60,78 53,84" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1" />
          <polygon points="72,71 60,78 67,84" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1" />
        </g>
      ) : (
        <g>
          <path d="M 37 74 C 37 70, 83 70, 83 74 L 84 104 L 36 104 Z" fill="#FACC15" />
          <polygon points="48,71 60,78 53,84" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1" />
          <polygon points="72,71 60,78 67,84" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1" />
          <path d="M 37 101 H 83" stroke="#EAB308" strokeWidth="3" />
        </g>
      )}

      {/* Notebook if pose === 'notebook' */}
      {pose === 'notebook' && (
        <g transform="translate(42, 81) rotate(-6)">
          <rect x="0" y="0" width="24" height="28" rx="3" fill="#FFFFFF" stroke="#475569" strokeWidth="2" />
          <line x1="6" y1="8" x2="18" y2="8" stroke="#94A3B8" strokeWidth="2" />
          <line x1="6" y1="14" x2="18" y2="14" stroke="#94A3B8" strokeWidth="2" />
          <line x1="6" y1="20" x2="15" y2="20" stroke="#94A3B8" strokeWidth="2" />
        </g>
      )}

      {/* Neck */}
      <rect x="53" y="61" width="14" height="13" rx="6" fill="#FCD5B5" />

      {/* Ears */}
      <circle cx="35" cy="45" r="5" fill="#FCD5B5" />
      <circle cx="85" cy="45" r="5" fill="#FCD5B5" />

      {/* Head */}
      <ellipse cx="60" cy="44" rx="23" ry="22" fill="#FCD5B5" />

      {/* Rosy Cheeks */}
      <ellipse cx="44" cy="51" rx="4.2" ry="2.6" fill="#FB7185" opacity="0.45" />
      <ellipse cx="76" cy="51" rx="4.2" ry="2.6" fill="#FB7185" opacity="0.45" />

      {/* Hair & Headband */}
      {isGirl ? (
        <g>
          <path
            d="M 36 42 C 36 18, 84 18, 84 42 C 75 30, 63 29, 57 36 C 50 30, 41 33, 36 42 Z"
            fill="#6B3A24"
          />
          <path
            d="M 37 34 C 45 19, 75 19, 83 34"
            fill="none"
            stroke="#F472B6"
            strokeWidth="5.5"
            strokeLinecap="round"
          />
        </g>
      ) : (
        <path
          d="M 35 42 C 34 17, 84 15, 86 41 C 80 31, 71 27, 63 32 C 55 27, 44 29, 35 42 Z"
          fill="#6B3A24"
        />
      )}

      {/* Eyebrows */}
      <path d="M 45 36 Q 49.5 33.5 54 36" fill="none" stroke="#4A2511" strokeWidth="2" strokeLinecap="round" />
      <path d="M 66 36 Q 70.5 33.5 75 36" fill="none" stroke="#4A2511" strokeWidth="2" strokeLinecap="round" />

      {/* Blinking Eyes */}
      {blinking ? (
        <>
          <path d="M 45 45 Q 49.5 47.5 54 45" stroke="#29170D" strokeWidth="2.4" fill="none" strokeLinecap="round" />
          <path d="M 66 45 Q 70.5 47.5 75 45" stroke="#29170D" strokeWidth="2.4" fill="none" strokeLinecap="round" />
        </>
      ) : (
        <>
          <ellipse cx="49.5" cy="45" rx="3.8" ry="4.2" fill="#FFFFFF" />
          <ellipse cx="70.5" cy="45" rx="3.8" ry="4.2" fill="#FFFFFF" />
          <circle cx="50" cy="45" r="2.8" fill="#3E2012" />
          <circle cx="71" cy="45" r="2.8" fill="#3E2012" />
          <circle cx="51.1" cy="43.8" r="1" fill="#FFFFFF" />
          <circle cx="72.1" cy="43.8" r="1" fill="#FFFFFF" />
        </>
      )}

      {/* Mouth */}
      {renderMouth(56)}

      {/* Accessories */}
      {accessory === 'glasses' && (
        <g fill="none" stroke="#0f172a" strokeWidth="2">
          <circle cx="49.5" cy="45" r="6.5" />
          <circle cx="70.5" cy="45" r="6.5" />
          <line x1="56" y1="45" x2="64" y2="45" />
        </g>
      )}
      {accessory === 'headphones' && (
        <g>
          <path
            d="M 32 45 C 32 14, 88 14, 88 45"
            fill="none"
            stroke={isGirl ? '#EC4899' : '#10B981'}
            strokeWidth="4.5"
            strokeLinecap="round"
          />
          <rect x="28" y="38" width="7" height="14" rx="3.5" fill={isGirl ? '#EC4899' : '#10B981'} />
          <rect x="85" y="38" width="7" height="14" rx="3.5" fill={isGirl ? '#EC4899' : '#10B981'} />
        </g>
      )}
    </svg>
  );
}

interface BoyEncouragementBannerProps {
  displayName: string;
  targetLanguage: string;
  speechRate?: number;
  message?: string;
  xpEarned?: number;
  actionLabel?: string;
  onAction?: () => void;
}

export function BoyEncouragementBanner({
  displayName,
  targetLanguage,
  speechRate = 1.0,
  message,
  xpEarned,
  actionLabel,
  onAction,
}: BoyEncouragementBannerProps) {
  const spokenCheer = `أحسنت يا ${displayName}! عمل رائع، واصل التعلّم!`;
  const textToShow =
    message ||
    `تحية كبيرة لك يا ${displayName}! أحسنت — واصل تقدمك الرائع في ${targetLanguage}.`;

  return (
    <div className="rounded-2xl border-2 border-emerald-300 dark:border-emerald-800 bg-gradient-to-l from-emerald-50 via-white to-amber-50 dark:from-emerald-950/45 dark:via-slate-900 dark:to-amber-950/30 p-4 sm:p-5 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-sm">
      <div className="flex items-center gap-4 min-w-0">
        <div className="w-20 h-22 sm:w-24 sm:h-26 shrink-0 animate-character-float">
          <WelcomeCharacterSvg
            gender="boy"
            pose="wave"
            mood="celebrate"
            ariaLabel="الولد يحييك ويشجعك على الاستمرار"
          />
        </div>
        <div className="space-y-1.5 min-w-0">
          <div className="flex flex-wrap items-center gap-2 text-xs font-extrabold text-emerald-700 dark:text-emerald-300">
            <Sparkles className="w-4 h-4 text-amber-500 shrink-0" />
            <span>تحية تشجيعية من صديق الدراسة</span>
            {typeof xpEarned === 'number' && xpEarned > 0 && (
              <span className="font-mono-num text-amber-600 dark:text-amber-300">
                · +{xpEarned} XP
              </span>
            )}
          </div>
          <p className="text-sm sm:text-base font-extrabold text-slate-900 dark:text-white leading-snug">
            {textToShow}
          </p>
          <div className="flex flex-wrap items-center gap-2 pt-0.5">
            <button
              type="button"
              onClick={() => speakText(spokenCheer, 'العربية', speechRate)}
              className="min-h-[36px] px-3 rounded-xl bg-sky-100 dark:bg-sky-950/60 text-sky-700 dark:text-sky-300 text-xs font-bold flex items-center gap-1.5 cursor-pointer hover:brightness-95"
            >
              <Volume2 className="w-3.5 h-3.5" />
              <span>استمع للتحية</span>
            </button>
          </div>
        </div>
      </div>

      {actionLabel && onAction && (
        <button
          type="button"
          onClick={onAction}
          className="min-h-[46px] px-5 rounded-xl border-b-4 border-emerald-800 bg-emerald-600 hover:bg-emerald-500 text-white text-xs sm:text-sm font-extrabold flex items-center gap-2 cursor-pointer shrink-0 active:translate-y-0.5"
        >
          <span>{actionLabel}</span>
          <ArrowLeft className="w-4 h-4" />
        </button>
      )}
    </div>
  );
}
