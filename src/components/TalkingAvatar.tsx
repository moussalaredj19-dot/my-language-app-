import { useEffect, useState } from 'react';
import { Turtle, Volume2 } from 'lucide-react';
import { getAvatarPreset } from '../data/avatars';
import { speakText, subscribeSpeakingState } from '../lib/speech';
import { CharacterGender, WelcomeCharacterSvg } from './WelcomeCharacters';

interface TalkingAvatarProps {
  text?: string;
  languageName?: string;
  speechRate?: number;
  label?: string;
  subtitle?: string;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'emerald' | 'sky' | 'violet';
  mood?: 'neutral' | 'celebrate' | 'encourage';
  character?: CharacterGender;
  avatarId?: string;
  showControls?: boolean;
  forceSpeaking?: boolean;
}

export default function TalkingAvatar({
  text,
  languageName = 'الإنجليزية',
  speechRate = 1.0,
  label = 'المدرب الصوتي',
  subtitle,
  size = 'md',
  variant = 'emerald',
  mood = 'neutral',
  character,
  avatarId,
  showControls = false,
  forceSpeaking = false,
}: TalkingAvatarProps) {
  const [globalSpeaking, setGlobalSpeaking] = useState(false);
  const [mouthStep, setMouthStep] = useState(0);

  useEffect(() => {
    return subscribeSpeakingState((isSpeaking, spoken) => {
      if (!text) {
        setGlobalSpeaking(isSpeaking);
      } else {
        setGlobalSpeaking(isSpeaking && (spoken === text.trim() || spoken.includes(text.trim())));
      }
    });
  }, [text]);

  const isTalking = forceSpeaking || globalSpeaking;

  useEffect(() => {
    if (!isTalking) {
      setMouthStep(0);
      return;
    }
    const id = window.setInterval(() => {
      setMouthStep((prev) => (prev + 1) % 4);
    }, 135);
    return () => window.clearInterval(id);
  }, [isTalking]);

  const preset = getAvatarPreset(avatarId || 'boy');
  const gender: CharacterGender = character || preset.gender;

  const dimCls =
    size === 'sm' ? 'w-16 h-16' : size === 'lg' ? 'w-24 h-24' : 'w-20 h-20';

  const palette = {
    emerald: {
      ring: 'border-emerald-400/70',
      bg: 'from-amber-50 via-emerald-50 to-sky-100 dark:from-emerald-950/60 dark:via-slate-900 dark:to-sky-950/60',
    },
    sky: {
      ring: 'border-sky-400/70',
      bg: 'from-sky-50 via-cyan-50 to-indigo-100 dark:from-sky-950/60 dark:via-slate-900 dark:to-indigo-950/60',
    },
    violet: {
      ring: 'border-violet-400/70',
      bg: 'from-pink-50 via-violet-50 to-sky-100 dark:from-violet-950/60 dark:via-slate-900 dark:to-sky-950/60',
    },
  }[variant];

  return (
    <div className="flex flex-wrap items-center gap-4">
      <div className={`relative ${dimCls} shrink-0 flex items-center justify-center avatar-stable-frame`}>
        {isTalking && (
          <>
            <span
              aria-hidden="true"
              className={`absolute inset-0 rounded-full border-2 ${palette.ring} animate-avatar-ring pointer-events-none`}
            />
            <span
              aria-hidden="true"
              className={`absolute inset-0 rounded-full border-2 ${palette.ring} animate-avatar-ring pointer-events-none`}
              style={{ animationDelay: '0.55s' }}
            />
          </>
        )}

        <div
          className={`relative w-full h-full rounded-full bg-gradient-to-br ${palette.bg} border-2 ${
            isTalking ? palette.ring : 'border-slate-200 dark:border-slate-700'
          } shadow-md flex items-center justify-center overflow-hidden`}
        >
          <WelcomeCharacterSvg
            gender={gender}
            accessory={preset.accessory}
            pose={mood === 'celebrate' ? 'wave' : preset.accessory === 'notebook' ? 'notebook' : 'idle'}
            mood={mood}
            mouthStep={mouthStep}
            portraitOnly={mood !== 'celebrate'}
            bgFrom={preset.bgFrom}
            bgTo={preset.bgTo}
            className="w-full h-full block"
          />
        </div>
      </div>

      {(showControls || subtitle || label) && (
        <div className="flex-1 min-w-[180px] space-y-2">
          <div>
            <div className="flex items-center gap-2 text-xs font-extrabold text-emerald-700 dark:text-emerald-300">
              <span>{label}</span>
              {isTalking && (
                <span className="inline-flex items-center gap-0.5 text-[11px] text-sky-600 dark:text-sky-300">
                  <span className="w-1 h-2.5 bg-current rounded-full animate-pulse" />
                  <span className="w-1 h-3.5 bg-current rounded-full animate-pulse" />
                  <span className="w-1 h-2 bg-current rounded-full animate-pulse" />
                  <span>يتحدث الآن</span>
                </span>
              )}
            </div>
            {subtitle && (
              <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5">{subtitle}</p>
            )}
          </div>

          {showControls && text && (
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => speakText(text, languageName, speechRate)}
                className="min-h-[42px] px-4 rounded-xl border-b-4 border-sky-700 bg-sky-500 hover:bg-sky-400 text-white font-bold text-xs flex items-center gap-1.5 cursor-pointer active:translate-y-0.5"
              >
                <Volume2 className="w-4 h-4" />
                <span>استمع للرسالة الصوتية</span>
              </button>
              <button
                type="button"
                onClick={() => speakText(text, languageName, 0.65)}
                className="min-h-[42px] px-3.5 rounded-xl border-2 border-sky-200 dark:border-sky-800 border-b-4 bg-sky-50 dark:bg-sky-950/50 text-sky-700 dark:text-sky-300 font-bold text-xs flex items-center gap-1.5 cursor-pointer active:translate-y-0.5"
                title="نطق بطيء"
              >
                <Turtle className="w-4 h-4" />
                <span>بطيء</span>
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
