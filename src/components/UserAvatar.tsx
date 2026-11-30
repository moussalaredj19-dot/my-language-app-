import { getAvatarPreset, getLocalProfilePhoto } from '../data/avatars';
import { WelcomeCharacterSvg } from './WelcomeCharacters';

interface UserAvatarProps {
  uid?: string;
  displayName?: string;
  avatarId?: string;
  customPhotoUrl?: string | null;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}

const SIZE_MAP = {
  xs: 'w-8 h-8',
  sm: 'w-10 h-10',
  md: 'w-12 h-12',
  lg: 'w-16 h-16',
  xl: 'w-20 h-20',
};

export default function UserAvatar({
  uid,
  displayName = 'متعلم',
  avatarId = 'boy',
  customPhotoUrl,
  size = 'md',
  className = '',
}: UserAvatarProps) {
  const localPhoto = customPhotoUrl !== undefined ? customPhotoUrl : getLocalProfilePhoto(uid);
  const preset = getAvatarPreset(avatarId);

  if (localPhoto && avatarId === 'custom') {
    return (
      <div
        className={`${SIZE_MAP[size]} rounded-2xl overflow-hidden border-2 border-emerald-400/70 shadow-sm shrink-0 bg-slate-900 ${className}`}
      >
        <img
          src={localPhoto}
          alt={displayName}
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
      </div>
    );
  }

  return (
    <div
      className={`${SIZE_MAP[size]} rounded-2xl overflow-hidden border border-slate-200 dark:border-white/20 shadow-sm shrink-0 avatar-stable-frame ${className}`}
      title={displayName}
    >
      <WelcomeCharacterSvg
        gender={preset.gender}
        accessory={preset.accessory}
        portraitOnly
        bgFrom={preset.bgFrom}
        bgTo={preset.bgTo}
        className="w-full h-full block"
        ariaLabel={displayName}
      />
    </div>
  );
}
