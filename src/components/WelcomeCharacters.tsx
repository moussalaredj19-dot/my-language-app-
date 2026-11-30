import { useId } from 'react';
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

/**
 * High-detail studio-illustrated cartoon Boy & Girl matching the welcome screen classroom scene,
 * with shaded faces, layered hair, expressive eyes, real 5-finger hands, and zero-shift CSS blinking.
 */
export function WelcomeCharacterSvg({
  gender,
  accessory = 'none',
  pose = 'idle',
  mood = 'neutral',
  mouthStep = 0,
  portraitOnly = false,
  bgFrom,
  bgTo,
  className = 'w-full h-full block',
  ariaLabel,
}: WelcomeCharacterSvgProps) {
  const rawUid = useId();
  const uid = rawUid.replace(/:/g, '');
  const isGirl = gender === 'girl';

  const defaultBgFrom = isGirl ? '#fdf2f8' : '#fefce8';
  const defaultBgTo = isGirl ? '#fbcfe8' : '#bae6fd';

  const bgGradId = `bg-${uid}`;
  const skinGradId = `sk-${uid}`;
  const hairGradId = `hr-${uid}`;
  const outfitGradId = `of-${uid}`;
  const cheekGradId = `ck-${uid}`;

  const outline = '#361D12';

  const renderMouth = (cy: number) => {
    if (mouthStep === 1) {
      return <ellipse cx="70" cy={cy} rx="5.5" ry="3.2" fill="#881337" stroke={outline} strokeWidth="1.5" />;
    }
    if (mouthStep === 2) {
      return (
        <g>
          <ellipse cx="70" cy={cy + 0.5} rx="6.8" ry="5" fill="#881337" stroke={outline} strokeWidth="1.5" />
          <ellipse cx="70" cy={cy + 3.2} rx="4" ry="1.8" fill="#FB7185" />
        </g>
      );
    }
    if (mouthStep === 3) {
      return <ellipse cx="70" cy={cy} rx="4.4" ry="4.4" fill="#881337" stroke={outline} strokeWidth="1.5" />;
    }
    if (mood === 'encourage') {
      return (
        <path
          d={`M 62 ${cy + 1} Q 70 ${cy - 1.5} 78 ${cy + 1}`}
          fill="none"
          stroke={outline}
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      );
    }
    // Natural joyful open smile with teeth & tongue matching the welcome illustration
    return (
      <g>
        <path
          d={`M 60 ${cy - 1.8} Q 70 ${cy + 10.5} 80 ${cy - 1.8} Q 70 ${cy - 0.5} 60 ${cy - 1.8} Z`}
          fill="#7F1D2E"
          stroke={outline}
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path d={`M 62.5 ${cy - 1.2} Q 70 ${cy + 1.5} 77.5 ${cy - 1.2} L 76.2 ${cy + 1.2} Q 70 ${cy + 2.2} 63.8 ${cy + 1.2} Z`} fill="#FFFFFF" />
        <ellipse cx="70" cy={cy + 4.3} rx="4.4" ry="2.1" fill="#F47280" />
      </g>
    );
  };

  // Detailed open 5-finger waving hand (used for raised cheering hand)
  const renderOpenWavingHand = (cx: number, cy: number, flip = false) => (
    <g transform={`translate(${cx}, ${cy}) ${flip ? 'scale(-1, 1)' : ''}`}>
      {/* Wrist & Forearm junction */}
      <path
        d="M -4 8 L -5 2 Q -9 0 -10 -4 C -10.5 -6.5 -7.5 -7.5 -5.5 -4.5 L -4 -2 L -4.5 -10 C -4.5 -12.5 -1.5 -12.8 -1 -10 L 0 -3 L 1.5 -12 C 1.8 -14.5 4.8 -14.2 4.8 -11.5 L 4.2 -3 L 6.5 -10.5 C 7 -12.8 9.8 -12 9.4 -9.5 L 7.5 -2 L 10.2 -6.5 C 11 -8.5 13.5 -7.2 12.2 -4.8 L 8.2 4 C 7 7 4 8.5 1 8.5 Z"
        fill={`url(#${skinGradId})`}
        stroke={outline}
        strokeWidth="1.45"
        strokeLinejoin="round"
      />
      {/* Subtle palm crease */}
      <path d="M -2 2 Q 2 0.5 5 2.5" fill="none" stroke="#C97D56" strokeWidth="1" strokeLinecap="round" />
    </g>
  );

  // Detailed gripping 5-finger hand for holding notebook
  const renderNotebookGripHand = (side: 'left' | 'right', x: number, y: number) => {
    const dir = side === 'left' ? 1 : -1;
    return (
      <g transform={`translate(${x}, ${y}) scale(${dir}, 1)`}>
        {/* Palm backing */}
        <ellipse cx="0" cy="0" rx="5.5" ry="6.2" fill={`url(#${skinGradId})`} stroke={outline} strokeWidth="1.4" />
        {/* Thumb */}
        <path
          d="M 1 -5 C 4 -7 7 -5 5.5 -2.5 L 2 -1.5"
          fill={`url(#${skinGradId})`}
          stroke={outline}
          strokeWidth="1.35"
          strokeLinecap="round"
        />
        {/* 4 Curled gripping fingers clearly separated */}
        <rect x="2.2" y="-3.2" width="6.2" height="2.6" rx="1.3" fill={`url(#${skinGradId})`} stroke={outline} strokeWidth="1.25" />
        <rect x="2.6" y="-0.6" width="6.6" height="2.6" rx="1.3" fill={`url(#${skinGradId})`} stroke={outline} strokeWidth="1.25" />
        <rect x="2.4" y="2.0" width="6.2" height="2.6" rx="1.3" fill={`url(#${skinGradId})`} stroke={outline} strokeWidth="1.25" />
        <rect x="1.8" y="4.5" width="5.4" height="2.4" rx="1.2" fill={`url(#${skinGradId})`} stroke={outline} strokeWidth="1.25" />
      </g>
    );
  };

  // Girl's iconic clasped 5-finger hands in front of chest (exact match to welcome classroom image!)
  const renderGirlClaspedHands = (cx: number, cy: number) => (
    <g transform={`translate(${cx}, ${cy})`}>
      {/* Left & Right white blouse sleeves coming inward */}
      <path
        d="M -24 14 Q -17 7 -9 4"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="9.5"
        strokeLinecap="round"
      />
      <path
        d="M -24 14 Q -17 7 -9 4"
        fill="none"
        stroke={outline}
        strokeWidth="1.5"
        strokeLinecap="round"
        opacity="0.35"
      />
      <path
        d="M 24 14 Q 17 7 9 4"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="9.5"
        strokeLinecap="round"
      />
      <path
        d="M 24 14 Q 17 7 9 4"
        fill="none"
        stroke={outline}
        strokeWidth="1.5"
        strokeLinecap="round"
        opacity="0.35"
      />
      {/* Left palm & thumb */}
      <ellipse cx="-3.5" cy="1.5" rx="6.5" ry="7.8" fill={`url(#${skinGradId})`} stroke={outline} strokeWidth="1.45" />
      {/* Right palm */}
      <ellipse cx="3.8" cy="1.5" rx="6.5" ry="7.8" fill={`url(#${skinGradId})`} stroke={outline} strokeWidth="1.45" />
      {/* Clasped interlaced fingers (clear, crisp finger contours) */}
      <rect x="-4.5" y="-5.5" width="8.5" height="2.8" rx="1.4" fill={`url(#${skinGradId})`} stroke={outline} strokeWidth="1.3" />
      <rect x="-5.0" y="-2.5" width="9.5" height="2.9" rx="1.4" fill={`url(#${skinGradId})`} stroke={outline} strokeWidth="1.3" />
      <rect x="-4.8" y="0.5" width="9.5" height="2.9" rx="1.4" fill={`url(#${skinGradId})`} stroke={outline} strokeWidth="1.3" />
      <rect x="-4.2" y="3.5" width="8.4" height="2.8" rx="1.4" fill={`url(#${skinGradId})`} stroke={outline} strokeWidth="1.3" />
      {/* Thumbs resting upward together */}
      <path d="M -3.5 -5.5 C -4 -9.5 -0.5 -10.5 0 -6.2" fill={`url(#${skinGradId})`} stroke={outline} strokeWidth="1.35" />
      <path d="M 3.5 -5.5 C 4 -9.5 0.5 -10.5 0 -6.2" fill={`url(#${skinGradId})`} stroke={outline} strokeWidth="1.35" />
    </g>
  );

  // Realistic spiral notebook
  const renderSpiralNotebook = (x: number, y: number, rotateDeg = -8) => (
    <g transform={`translate(${x}, ${y}) rotate(${rotateDeg})`}>
      <rect x="0" y="3" width="26" height="31" rx="3" fill="#CBD5E1" stroke={outline} strokeWidth="1.4" />
      <rect x="1.5" y="1" width="25.5" height="30.5" rx="3" fill="#FFFFFF" stroke={outline} strokeWidth="1.5" />
      {/* Spiral rings on top */}
      {[4, 8.5, 13, 17.5, 22].map((rx) => (
        <path
          key={rx}
          d={`M ${rx} -1.5 C ${rx - 1} 1, ${rx + 1} 3.5, ${rx + 2} 1.5`}
          fill="none"
          stroke="#475569"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      ))}
      <line x1="5.5" y1="9" x2="21.5" y2="9" stroke="#94A3B8" strokeWidth="1.6" strokeLinecap="round" />
      <line x1="5.5" y1="14.5" x2="21.5" y2="14.5" stroke="#94A3B8" strokeWidth="1.6" strokeLinecap="round" />
      <line x1="5.5" y1="20" x2="18.5" y2="20" stroke="#94A3B8" strokeWidth="1.6" strokeLinecap="round" />
      <line x1="5.5" y1="25" x2="15" y2="25" stroke="#10B981" strokeWidth="1.6" strokeLinecap="round" />
    </g>
  );

  const renderSharedDefs = () => (
    <defs>
      <linearGradient id={bgGradId} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor={bgFrom || defaultBgFrom} />
        <stop offset="100%" stopColor={bgTo || defaultBgTo} />
      </linearGradient>
      <radialGradient id={skinGradId} cx="42%" cy="35%" r="68%">
        <stop offset="0%" stopColor="#FFE4CE" />
        <stop offset="68%" stopColor="#FAD0B0" />
        <stop offset="100%" stopColor="#E9A87E" />
      </radialGradient>
      <linearGradient id={hairGradId} x1="0" y1="0" x2="0.4" y2="1">
        <stop offset="0%" stopColor="#854D2F" />
        <stop offset="55%" stopColor="#5E311A" />
        <stop offset="100%" stopColor="#3F1F10" />
      </linearGradient>
      <linearGradient id={outfitGradId} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor={isGirl ? '#F16A82' : '#F8C446'} />
        <stop offset="100%" stopColor={isGirl ? '#CE3B56' : '#DC9714'} />
      </linearGradient>
      <radialGradient id={cheekGradId} cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#F46B7D" stopOpacity="0.6" />
        <stop offset="100%" stopColor="#F46B7D" stopOpacity="0" />
      </radialGradient>
    </defs>
  );

  // Expressive Eyes with pure CSS GPU-composited blinking (NO DOM swaps, NO fill-box!)
  const renderEyes = (eyeY: number) => (
    <g
      className="animate-eye-blink"
      style={{ transformOrigin: `70px ${eyeY}px` }}
    >
      {/* Left Eye */}
      <ellipse cx="57" cy={eyeY} rx="5.1" ry="5.6" fill="#FFFFFF" stroke={outline} strokeWidth="1.2" />
      <circle cx="57.6" cy={eyeY + 0.3} r="3.6" fill="#633319" />
      <circle cx="57.8" cy={eyeY + 0.4} r="2.1" fill="#231007" />
      <circle cx="56.2" cy={eyeY - 1.3} r="1.45" fill="#FFFFFF" />
      <circle cx="59.2" cy={eyeY + 1.5} r="0.7" fill="#FFFFFF" />
      {/* Almond Upper Lash Arc */}
      <path
        d={
          isGirl
            ? `M 50.8 ${eyeY - 2} Q 57 ${eyeY - 7} 62.6 ${eyeY - 2.2}`
            : `M 51.5 ${eyeY - 2.2} Q 57 ${eyeY - 6.8} 62.5 ${eyeY - 2.2}`
        }
        fill="none"
        stroke="#271209"
        strokeWidth="2.4"
        strokeLinecap="round"
      />

      {/* Right Eye */}
      <ellipse cx="83" cy={eyeY} rx="5.1" ry="5.6" fill="#FFFFFF" stroke={outline} strokeWidth="1.2" />
      <circle cx="82.4" cy={eyeY + 0.3} r="3.6" fill="#633319" />
      <circle cx="82.2" cy={eyeY + 0.4} r="2.1" fill="#231007" />
      <circle cx="80.8" cy={eyeY - 1.3} r="1.45" fill="#FFFFFF" />
      <circle cx="83.8" cy={eyeY + 1.5} r="0.7" fill="#FFFFFF" />
      <path
        d={
          isGirl
            ? `M 77.4 ${eyeY - 2.2} Q 83 ${eyeY - 7} 89.2 ${eyeY - 2}`
            : `M 77.5 ${eyeY - 2.2} Q 83 ${eyeY - 6.8} 88.5 ${eyeY - 2.2}`
        }
        fill="none"
        stroke="#271209"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
    </g>
  );

  // Chest-up high-detail bust portrait (shows clear face AND real 5-finger hands in every avatar!)
  if (portraitOnly) {
    const isBoyWaving = !isGirl && (pose === 'wave' || mood === 'celebrate');
    return (
      <svg
        viewBox="0 0 140 140"
        className={className}
        aria-label={ariaLabel}
        aria-hidden={!ariaLabel}
      >
        {renderSharedDefs()}
        <rect width="140" height="140" fill={`url(#${bgGradId})`} />
        <circle cx="114" cy="24" r="28" fill="rgba(255,255,255,0.32)" />
        <circle cx="24" cy="118" r="24" fill="rgba(255,255,255,0.18)" />

        {/* Back hair for Girl */}
        {isGirl && (
          <path
            d="M 35 60 C 31 86, 36 108, 46 116 L 94 116 C 104 108, 109 86, 105 60 C 101 25, 39 25, 35 60 Z"
            fill="#4B2513"
            stroke={outline}
            strokeWidth="1.8"
          />
        )}

        {/* Shoulders & Outfit */}
        {isGirl ? (
          <g>
            {/* White blouse shoulders */}
            <path d="M 24 140 C 27 100, 113 100, 116 140 Z" fill="#FFFFFF" stroke={outline} strokeWidth="1.7" />
            {/* Coral-pink sweater vest */}
            <path d="M 41 140 C 43 102, 97 102, 99 140 Z" fill={`url(#${outfitGradId})`} stroke={outline} strokeWidth="1.6" />
            <path d="M 55 101 L 70 115 L 85 101" fill="none" stroke="#B92D47" strokeWidth="2.4" strokeLinecap="round" />
            {/* Crisp white pointed shirt collar */}
            <polygon points="53,99 69,108 61,115" fill="#FFFFFF" stroke={outline} strokeWidth="1.35" strokeLinejoin="round" />
            <polygon points="87,99 71,108 79,115" fill="#FFFFFF" stroke={outline} strokeWidth="1.35" strokeLinejoin="round" />
          </g>
        ) : (
          <g>
            {/* Yellow V-neck sweater */}
            <path d="M 24 140 C 27 100, 113 100, 116 140 Z" fill={`url(#${outfitGradId})`} stroke={outline} strokeWidth="1.7" />
            <path d="M 54 101 Q 70 116 86 101" fill="none" stroke="#C6800E" strokeWidth="2.4" strokeLinecap="round" />
            {/* Crisp white pointed shirt collar */}
            <polygon points="53,98 69,107 61,114" fill="#FFFFFF" stroke={outline} strokeWidth="1.35" strokeLinejoin="round" />
            <polygon points="87,98 71,107 79,114" fill="#FFFFFF" stroke={outline} strokeWidth="1.35" strokeLinejoin="round" />
          </g>
        )}

        {/* Neck & Chin Shadow */}
        <rect x="61" y="83" width="18" height="20" rx="8" fill={`url(#${skinGradId})`} stroke={outline} strokeWidth="1.5" />
        <ellipse cx="70" cy="86" rx="9" ry="4" fill="#D48B62" opacity="0.55" />

        {/* Ears with inner curve */}
        <circle cx="38.5" cy="63" r="7" fill={`url(#${skinGradId})`} stroke={outline} strokeWidth="1.6" />
        <path d="M 37 60 Q 39.5 63 37.5 66" fill="none" stroke="#C57B56" strokeWidth="1.3" strokeLinecap="round" />
        <circle cx="101.5" cy="63" r="7" fill={`url(#${skinGradId})`} stroke={outline} strokeWidth="1.6" />
        <path d="M 103 60 Q 100.5 63 102.5 66" fill="none" stroke="#C57B56" strokeWidth="1.3" strokeLinecap="round" />

        {/* Head */}
        <ellipse cx="70" cy="60" rx="30" ry="28.5" fill={`url(#${skinGradId})`} stroke={outline} strokeWidth="1.7" />

        {/* Rosy Cheeks */}
        <ellipse cx="49" cy="69" rx="7" ry="4.4" fill={`url(#${cheekGradId})`} />
        <ellipse cx="91" cy="69" rx="7" ry="4.4" fill={`url(#${cheekGradId})`} />

        {/* Subtle Sculpted Nose */}
        <path d="M 69.5 61 Q 72.8 65.5 68.5 67.5" fill="none" stroke="#BF734D" strokeWidth="1.7" strokeLinecap="round" />

        {/* Layered Hair & Headband */}
        {isGirl ? (
          <g>
            <path
              d="M 38 56 C 38 25, 102 25, 102 56 C 92 43, 78 39, 68 48 C 58 39, 46 44, 38 56 Z"
              fill={`url(#${hairGradId})`}
              stroke={outline}
              strokeWidth="1.7"
              strokeLinejoin="round"
            />
            {/* Hair highlights */}
            <path d="M 48 40 Q 62 32 76 37" fill="none" stroke="#9B5F3D" strokeWidth="2" strokeLinecap="round" opacity="0.7" />
            {/* Signature Coral-Pink Headband */}
            <path
              d="M 39 48 C 48 25, 92 25, 101 48 C 94 35, 82 30, 70 30 C 58 30, 46 35, 39 48 Z"
              fill="#EA7295"
              stroke={outline}
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
            <path d="M 52 33 Q 70 28 88 33" fill="none" stroke="#FAD0DF" strokeWidth="2" strokeLinecap="round" opacity="0.7" />
          </g>
        ) : (
          <g>
            <path
              d="M 37 56 C 35 28, 56 17, 74 20 C 86 16, 103 28, 103 55 C 96 43, 86 38, 75 45 C 66 37, 50 40, 37 56 Z"
              fill={`url(#${hairGradId})`}
              stroke={outline}
              strokeWidth="1.7"
              strokeLinejoin="round"
            />
            {/* Tousled top tufts matching welcome Boy */}
            <path d="M 48 27 Q 58 20 68 24" fill="none" stroke="#9B5F3D" strokeWidth="2" strokeLinecap="round" opacity="0.7" />
            <path d="M 74 23 Q 84 20 92 28" fill="none" stroke="#9B5F3D" strokeWidth="1.8" strokeLinecap="round" opacity="0.65" />
          </g>
        )}

        {/* Eyebrows */}
        <path d="M 50 51 Q 56.5 47 62.5 50.5" fill="none" stroke="#3B1D0E" strokeWidth="2.4" strokeLinecap="round" />
        <path d="M 77.5 50.5 Q 83.5 47 90 51" fill="none" stroke="#3B1D0E" strokeWidth="2.4" strokeLinecap="round" />

        {/* Expressive Eyes with zero-shift CSS blink */}
        {renderEyes(60)}

        {/* Mouth */}
        {renderMouth(75)}

        {/* Accessories */}
        {accessory === 'glasses' && (
          <g fill="none" stroke="#1E293B" strokeWidth="2.3">
            <circle cx="57" cy="60" r="8.5" />
            <circle cx="83" cy="60" r="8.5" />
            <line x1="65.5" y1="60" x2="74.5" y2="60" />
          </g>
        )}
        {accessory === 'headphones' && (
          <g>
            <path
              d="M 34 62 C 34 21, 106 21, 106 62"
              fill="none"
              stroke={isGirl ? '#EC4899' : '#059669'}
              strokeWidth="5.5"
              strokeLinecap="round"
            />
            <rect x="28" y="52" width="10" height="21" rx="5" fill={isGirl ? '#EC4899' : '#059669'} stroke={outline} strokeWidth="1.4" />
            <rect x="102" y="52" width="10" height="21" rx="5" fill={isGirl ? '#EC4899' : '#059669'} stroke={outline} strokeWidth="1.4" />
          </g>
        )}

        {/* Real 5-finger hands right in the bust portrait! */}
        {isGirl ? (
          renderGirlClaspedHands(70, 125)
        ) : isBoyWaving ? (
          <g>
            <g
              className="animate-character-wave"
              style={{ transformOrigin: '104px 124px' }}
            >
              <path d="M 102 126 Q 114 114 117 98" fill="none" stroke="#F4B832" strokeWidth="10" strokeLinecap="round" />
              <path d="M 102 126 Q 114 114 117 98" fill="none" stroke={outline} strokeWidth="1.5" strokeLinecap="round" opacity="0.5" />
              {renderOpenWavingHand(118, 92)}
            </g>
            {accessory === 'notebook' && renderSpiralNotebook(30, 106, -8)}
          </g>
        ) : (
          <g>
            {renderSpiralNotebook(56, 106, -5)}
            {renderNotebookGripHand('left', 55, 125)}
            {renderNotebookGripHand('right', 85, 124)}
          </g>
        )}
      </svg>
    );
  }

  // Full animated character illustration (for celebrations, path companions, TalkingAvatar celebrate)
  return (
    <svg
      viewBox="0 0 140 152"
      className={className}
      aria-label={ariaLabel}
      aria-hidden={!ariaLabel}
    >
      {renderSharedDefs()}

      {/* Ground shadow */}
      <ellipse cx="70" cy="143" rx="34" ry="6.5" fill="rgba(15, 23, 42, 0.14)" />

      {/* Back Hair for Girl */}
      {isGirl && (
        <path
          d="M 40 54 C 35 78, 41 96, 51 102 L 89 102 C 99 96, 105 78, 100 54 C 96 22, 44 22, 40 54 Z"
          fill="#4B2513"
          stroke={outline}
          strokeWidth="1.7"
        />
      )}

      {/* Lower Body (Pleated Slate Skirt or Jeans) */}
      {isGirl ? (
        <g>
          <path d="M 48 114 L 92 114 L 98 139 L 42 139 Z" fill="#4C647B" stroke={outline} strokeWidth="1.6" strokeLinejoin="round" />
          <line x1="60" y1="115" x2="57" y2="138" stroke="#374C61" strokeWidth="1.5" />
          <line x1="70" y1="115" x2="70" y2="138" stroke="#374C61" strokeWidth="1.5" />
          <line x1="80" y1="115" x2="83" y2="138" stroke="#374C61" strokeWidth="1.5" />
        </g>
      ) : (
        <g>
          <rect x="49" y="114" width="18" height="25" rx="6" fill="#4C647B" stroke={outline} strokeWidth="1.6" />
          <rect x="73" y="114" width="18" height="25" rx="6" fill="#4C647B" stroke={outline} strokeWidth="1.6" />
          <line x1="58" y1="116" x2="58" y2="137" stroke="#374C61" strokeWidth="1.3" />
          <line x1="82" y1="116" x2="82" y2="137" stroke="#374C61" strokeWidth="1.3" />
        </g>
      )}

      {/* Left Arm & Real Hand (when not Girl clasped pose) */}
      {!(isGirl && pose === 'idle' && mood !== 'celebrate') && (
        pose === 'notebook' ? (
          <g>
            <path d="M 46 88 Q 34 102 48 108" fill="none" stroke={isGirl ? '#FFFFFF' : '#F4B832'} strokeWidth="10" strokeLinecap="round" />
            <path d="M 46 88 Q 34 102 48 108" fill="none" stroke={outline} strokeWidth="1.4" strokeLinecap="round" opacity="0.45" />
          </g>
        ) : (
          <g>
            <path d="M 46 88 Q 34 102 38 114" fill="none" stroke={isGirl ? '#FFFFFF' : '#F4B832'} strokeWidth="10" strokeLinecap="round" />
            <path d="M 46 88 Q 34 102 38 114" fill="none" stroke={outline} strokeWidth="1.4" strokeLinecap="round" opacity="0.45" />
            {renderOpenWavingHand(37, 118, true)}
          </g>
        )
      )}

      {/* Right Arm & Real 5-Finger Waving Hand / Trophy Hand */}
      {pose === 'wave' || mood === 'celebrate' ? (
        <g
          className="animate-character-wave"
          style={{ transformOrigin: '94px 89px' }}
        >
          <path
            d="M 94 89 Q 112 72 114 50"
            fill="none"
            stroke={isGirl ? '#FFFFFF' : '#F4B832'}
            strokeWidth="10.5"
            strokeLinecap="round"
          />
          <path
            d="M 94 89 Q 112 72 114 50"
            fill="none"
            stroke={outline}
            strokeWidth="1.5"
            strokeLinecap="round"
            opacity="0.45"
          />
          {renderOpenWavingHand(115, 43)}
          <path d="M 127 32 L 132 28" stroke="#F59E0B" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M 129 42 L 135 42" stroke="#10B981" strokeWidth="2.2" strokeLinecap="round" />
        </g>
      ) : pose === 'trophy' ? (
        <g>
          <path
            d="M 94 89 Q 108 82 110 66"
            fill="none"
            stroke={isGirl ? '#FFFFFF' : '#F4B832'}
            strokeWidth="10"
            strokeLinecap="round"
          />
          {/* Trophy */}
          <path d="M 101 44 H 121 V 54 C 121 60 116 64 111 64 C 106 64 101 60 101 54 Z" fill="#FBBF24" stroke="#92400E" strokeWidth="1.7" />
          <rect x="109" y="64" width="4" height="6" fill="#92400E" />
          <rect x="104" y="69" width="14" height="3.5" rx="1.5" fill="#92400E" />
          {renderNotebookGripHand('right', 110, 66)}
        </g>
      ) : !(isGirl && pose === 'idle') && pose !== 'notebook' ? (
        <g>
          <path d="M 94 88 Q 106 102 102 114" fill="none" stroke={isGirl ? '#FFFFFF' : '#F4B832'} strokeWidth="10" strokeLinecap="round" />
          {renderOpenWavingHand(103, 118, false)}
        </g>
      ) : null}

      {/* Torso / Outfit */}
      {isGirl ? (
        <g>
          <path d="M 46 84 C 46 80, 94 80, 94 84 L 96 116 L 44 116 Z" fill={`url(#${outfitGradId})`} stroke={outline} strokeWidth="1.6" />
          <path d="M 44 113 H 96" stroke="#B92D47" strokeWidth="2.8" />
          <polygon points="57,80 70,88 63,94" fill="#FFFFFF" stroke={outline} strokeWidth="1.3" strokeLinejoin="round" />
          <polygon points="83,80 70,88 77,94" fill="#FFFFFF" stroke={outline} strokeWidth="1.3" strokeLinejoin="round" />
        </g>
      ) : (
        <g>
          <path d="M 45 84 C 45 80, 95 80, 95 84 L 96 116 L 44 116 Z" fill={`url(#${outfitGradId})`} stroke={outline} strokeWidth="1.6" />
          <path d="M 44 113 H 96" stroke="#C6800E" strokeWidth="2.8" />
          <polygon points="57,80 70,88 63,94" fill="#FFFFFF" stroke={outline} strokeWidth="1.3" strokeLinejoin="round" />
          <polygon points="83,80 70,88 77,94" fill="#FFFFFF" stroke={outline} strokeWidth="1.3" strokeLinejoin="round" />
        </g>
      )}

      {/* Girl's iconic clasped hands on idle */}
      {isGirl && pose === 'idle' && mood !== 'celebrate' && renderGirlClaspedHands(70, 99)}

      {/* Boy's spiral notebook + both real 5-finger gripping hands */}
      {pose === 'notebook' && (
        <g>
          <path d="M 94 88 Q 104 101 89 107" fill="none" stroke={isGirl ? '#FFFFFF' : '#F4B832'} strokeWidth="10" strokeLinecap="round" />
          {renderSpiralNotebook(56, 86, -6)}
          {renderNotebookGripHand('left', 54, 105)}
          {renderNotebookGripHand('right', 85, 104)}
        </g>
      )}

      {/* Neck & Chin Shadow */}
      <rect x="63" y="69" width="14" height="15" rx="6.5" fill={`url(#${skinGradId})`} stroke={outline} strokeWidth="1.4" />
      <ellipse cx="70" cy="72" rx="7" ry="3.2" fill="#D48B62" opacity="0.55" />

      {/* Ears */}
      <circle cx="44" cy="52" r="5.6" fill={`url(#${skinGradId})`} stroke={outline} strokeWidth="1.5" />
      <circle cx="96" cy="52" r="5.6" fill={`url(#${skinGradId})`} stroke={outline} strokeWidth="1.5" />

      {/* Head */}
      <ellipse cx="70" cy="50" rx="25" ry="24" fill={`url(#${skinGradId})`} stroke={outline} strokeWidth="1.7" />

      {/* Rosy Cheeks */}
      <ellipse cx="52" cy="57.5" rx="5.5" ry="3.4" fill={`url(#${cheekGradId})`} />
      <ellipse cx="88" cy="57.5" rx="5.5" ry="3.4" fill={`url(#${cheekGradId})`} />

      {/* Nose */}
      <path d="M 69.5 51 Q 72 54.5 68.5 56" fill="none" stroke="#BF734D" strokeWidth="1.5" strokeLinecap="round" />

      {/* Layered Hair & Headband */}
      {isGirl ? (
        <g>
          <path
            d="M 43 47 C 43 21, 97 21, 97 47 C 88 35, 76 32, 68 40 C 60 32, 50 37, 43 47 Z"
            fill={`url(#${hairGradId})`}
            stroke={outline}
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M 44 40 C 52 20, 88 20, 96 40 C 89 29, 79 25, 70 25 C 61 25, 51 29, 44 40 Z"
            fill="#EA7295"
            stroke={outline}
            strokeWidth="1.5"
          />
        </g>
      ) : (
        <g>
          <path
            d="M 42 47 C 41 22, 58 14, 74 17 C 84 14, 98 23, 98 46 C 91 36, 83 32, 74 37 C 66 30, 52 33, 42 47 Z"
            fill={`url(#${hairGradId})`}
            stroke={outline}
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path d="M 52 23 Q 61 17 70 20" fill="none" stroke="#9B5F3D" strokeWidth="1.8" strokeLinecap="round" opacity="0.65" />
        </g>
      )}

      {/* Eyebrows */}
      <path d="M 53 42 Q 58 39 63 42" fill="none" stroke="#3B1D0E" strokeWidth="2.1" strokeLinecap="round" />
      <path d="M 77 42 Q 82 39 87 42" fill="none" stroke="#3B1D0E" strokeWidth="2.1" strokeLinecap="round" />

      {/* Expressive Eyes with pure CSS GPU-composited blink */}
      {renderEyes(50)}

      {/* Mouth */}
      {renderMouth(63)}

      {/* Accessories */}
      {accessory === 'glasses' && (
        <g fill="none" stroke="#1E293B" strokeWidth="2">
          <circle cx="57" cy="50" r="7" />
          <circle cx="83" cy="50" r="7" />
          <line x1="64" y1="50" x2="76" y2="50" />
        </g>
      )}
      {accessory === 'headphones' && (
        <g>
          <path
            d="M 40 52 C 40 16, 100 16, 100 52"
            fill="none"
            stroke={isGirl ? '#EC4899' : '#059669'}
            strokeWidth="4.8"
            strokeLinecap="round"
          />
          <rect x="35" y="43" width="8" height="17" rx="4" fill={isGirl ? '#EC4899' : '#059669'} stroke={outline} strokeWidth="1.3" />
          <rect x="97" y="43" width="8" height="17" rx="4" fill={isGirl ? '#EC4899' : '#059669'} stroke={outline} strokeWidth="1.3" />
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
        <div className="w-24 h-24 sm:w-28 sm:h-28 shrink-0 overflow-hidden avatar-stable-frame">
          <div className="w-full h-full animate-character-float">
            <WelcomeCharacterSvg
              gender="boy"
              pose="wave"
              mood="celebrate"
              ariaLabel="الولد يحييك ويشجعك على الاستمرار"
            />
          </div>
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
