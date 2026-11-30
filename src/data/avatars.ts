import { CharacterAccessory, CharacterGender } from '../components/WelcomeCharacters';

export interface AvatarPreset {
  id: string;
  label: string;
  gender: CharacterGender;
  bgFrom: string;
  bgTo: string;
  accessory: CharacterAccessory;
}

export const AVATAR_PRESETS: AvatarPreset[] = [
  {
    id: 'boy',
    label: 'الولد (الطالب)',
    gender: 'boy',
    bgFrom: '#fef9c3',
    bgTo: '#bae6fd',
    accessory: 'none',
  },
  {
    id: 'girl',
    label: 'البنت (الطالبة)',
    gender: 'girl',
    bgFrom: '#fdf2f8',
    bgTo: '#fbcfe8',
    accessory: 'none',
  },
  {
    id: 'boy_notebook',
    label: 'الولد · الدفتر',
    gender: 'boy',
    bgFrom: '#ecfdf5',
    bgTo: '#a7f3d0',
    accessory: 'notebook',
  },
  {
    id: 'girl_notebook',
    label: 'البنت · الدفتر',
    gender: 'girl',
    bgFrom: '#fff1f2',
    bgTo: '#fecdd3',
    accessory: 'notebook',
  },
  {
    id: 'boy_headphones',
    label: 'الولد · صوتي',
    gender: 'boy',
    bgFrom: '#e0f2fe',
    bgTo: '#93c5fd',
    accessory: 'headphones',
  },
  {
    id: 'girl_headphones',
    label: 'البنت · صوتية',
    gender: 'girl',
    bgFrom: '#f5f3ff',
    bgTo: '#ddd6fe',
    accessory: 'headphones',
  },
  {
    id: 'boy_glasses',
    label: 'الولد · باحث',
    gender: 'boy',
    bgFrom: '#fef3c7',
    bgTo: '#fde68a',
    accessory: 'glasses',
  },
  {
    id: 'girl_glasses',
    label: 'البنت · باحثة',
    gender: 'girl',
    bgFrom: '#fae8ff',
    bgTo: '#f5d0fe',
    accessory: 'glasses',
  },
];

export function getAvatarPreset(avatarId?: string): AvatarPreset {
  const direct = AVATAR_PRESETS.find((a) => a.id === avatarId);
  if (direct) return direct;
  if (avatarId === 'artist') return AVATAR_PRESETS[1];
  if (avatarId === 'polyglot') return AVATAR_PRESETS[4];
  if (avatarId === 'scholar') return AVATAR_PRESETS[6];
  return AVATAR_PRESETS[0];
}

export function getCharacterGenderFromAvatar(avatarId?: string): CharacterGender {
  if (!avatarId) return 'boy';
  if (avatarId.startsWith('girl') || avatarId === 'artist') return 'girl';
  return 'boy';
}

const PHOTO_KEY_PREFIX = 'my_language_photo_';

export function getLocalProfilePhoto(uid?: string): string | null {
  if (typeof window === 'undefined' || !uid) return null;
  try {
    return window.localStorage.getItem(`${PHOTO_KEY_PREFIX}${uid}`);
  } catch {
    return null;
  }
}

export function saveLocalProfilePhoto(uid: string, dataUrl: string): void {
  if (typeof window === 'undefined' || !uid) return;
  try {
    window.localStorage.setItem(`${PHOTO_KEY_PREFIX}${uid}`, dataUrl);
  } catch {
    // Storage full fallback ignored
  }
}

export function clearLocalProfilePhoto(uid: string): void {
  if (typeof window === 'undefined' || !uid) return;
  try {
    window.localStorage.removeItem(`${PHOTO_KEY_PREFIX}${uid}`);
  } catch {
    // Ignored
  }
}

export function compressImageFileToAvatar(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const size = 180;
        const canvas = document.createElement('canvas');
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          reject(new Error('تعذر معالجة الصورة'));
          return;
        }
        const minSide = Math.min(img.width, img.height);
        const sx = (img.width - minSide) / 2;
        const sy = (img.height - minSide) / 2;
        ctx.drawImage(img, sx, sy, minSide, minSide, 0, 0, size, size);
        resolve(canvas.toDataURL('image/jpeg', 0.82));
      };
      img.onerror = () => reject(new Error('الملف المحدد ليس صورة صالحة.'));
      img.src = String(reader.result);
    };
    reader.onerror = () => reject(new Error('تعذر قراءة ملف الصورة.'));
    reader.readAsDataURL(file);
  });
}
