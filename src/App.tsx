import { useCallback, useEffect, useRef, useState } from 'react';
import { onAuthStateChanged, signOut, User } from 'firebase/auth';
import { doc, getDoc, onSnapshot, serverTimestamp, setDoc, updateDoc } from 'firebase/firestore';
import AuthScreen, { AuthDirectPrefs } from './components/AuthScreen';
import ErrorBoundary from './components/ErrorBoundary';
import MainShell from './components/MainShell';
import WelcomeScreen from './components/WelcomeScreen';
import { PROFICIENCY_LEVELS, WORLD_LANGUAGES } from './data/languages';
import { auth, db, handleFirestoreError, OperationType } from './lib/firebase';
import { AppScreen, UserProfile } from './types';

function applyThemeToDocument(theme: 'light' | 'dark', isSpaceScreen: boolean) {
  if (typeof document === 'undefined') return;
  const isDark = theme === 'dark';
  document.documentElement.classList.toggle('dark', isDark);
  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme) {
    metaTheme.setAttribute('content', isSpaceScreen ? '#02040a' : isDark ? '#020617' : '#ffffff');
  }
}

function getInitialSavedTheme(): 'light' | 'dark' {
  if (typeof window === 'undefined') return 'light';
  try {
    return window.localStorage.getItem('ml_theme') === 'dark' ? 'dark' : 'light';
  } catch {
    return 'light';
  }
}

function AppContent() {
  const [screen, setScreen] = useState<AppScreen>('welcome');
  const [authUser, setAuthUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [profileLoaded, setProfileLoaded] = useState(false);
  const [localTheme, setLocalTheme] = useState<'light' | 'dark'>(getInitialSavedTheme);
  const [profileInitError, setProfileInitError] = useState<string | null>(null);

  const pendingPrefsRef = useRef<AuthDirectPrefs | undefined>(undefined);
  const autoProvisionedUidRef = useRef<string | null>(null);

  const ensureDirectUserProfile = useCallback(
    async (user: User, prefs?: AuthDirectPrefs) => {
      const userRef = doc(db, 'users', user.uid);
      setProfileInitError(null);

      try {
        const existingSnap = await getDoc(userRef);
        if (existingSnap.exists()) {
          const existingData = existingSnap.data() as UserProfile;
          if (!existingData.onboardingCompleted) {
            await updateDoc(userRef, {
              onboardingCompleted: true,
              updatedAt: serverTimestamp(),
            });
          }
          return;
        }

        const requestedTarget = prefs?.targetLanguage;
        const safeTarget = WORLD_LANGUAGES.some((l) => l.nameAr === requestedTarget)
          ? (requestedTarget as string)
          : 'الإنجليزية';
        const safeNative = safeTarget === 'العربية' ? 'الإنجليزية' : 'العربية';
        const safeLevel: 1 | 2 | 3 | 4 | 5 =
          prefs?.level && prefs.level >= 1 && prefs.level <= 5 ? prefs.level : 1;
        const levelDef =
          PROFICIENCY_LEVELS.find((l) => l.level === safeLevel) || PROFICIENCY_LEVELS[0];
        const rawName = (
          prefs?.displayName ||
          user.displayName ||
          user.email?.split('@')[0] ||
          'متعلم'
        )
          .trim()
          .slice(0, 80);
        const safeName = rawName.length >= 1 ? rawName : 'متعلم';

        await setDoc(userRef, {
          uid: user.uid,
          displayName: safeName,
          email: (user.email || '').slice(0, 120),
          nativeLanguage: safeNative,
          targetLanguage: safeTarget,
          level: safeLevel,
          levelLabel: levelDef.label.slice(0, 50),
          purpose: 'التواصل اليومي',
          purposeFocus: 'مسار شامل للقراءة والنطق والمحادثة',
          learningStyle: 'متوازن (قراءة + كتابة + صوت)',
          dailyGoalMinutes: 15,
          xp: 50,
          streakDays: 1,
          completedLessonsCount: 0,
          completedExercisesCount: 0,
          weeklyXp: 50,
          weeklyTargetXp: 350,
          onboardingCompleted: true,
          theme: localTheme,
          soundEnabled: true,
          speechRate: 1.0,
          notificationsEnabled: true,
          reminderTime: '20:00',
          skillReading: 15,
          skillWriting: 15,
          skillSpeaking: 15,
          skillListening: 15,
          skillVocabulary: 15,
          avatarId: 'boy',
          arabicCountryCode: 'DZ',
          energy: 5,
          maxEnergy: 5,
          gems: 100,
          lastEnergyDate: new Date().toISOString().slice(0, 10),
          subscriptionTier: 'free',
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });

        const c1Ref = doc(db, 'users', user.uid, 'weeklyChallenges', 'week-lessons');
        await setDoc(c1Ref, {
          userId: user.uid,
          title: `أكمل 3 مراحل تمارين في ${safeTarget}`,
          targetTasks: 3,
          completedTasks: 0,
          xpReward: 120,
          status: 'active',
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });

        const c2Ref = doc(db, 'users', user.uid, 'weeklyChallenges', 'week-speaking');
        await setDoc(c2Ref, {
          userId: user.uid,
          title: 'أنجز 5 تمارين نطق وقراءة صوتية',
          targetTasks: 5,
          completedTasks: 0,
          xpReward: 150,
          status: 'active',
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });

        const nRef = doc(db, 'users', user.uid, 'notifications', 'welcome-notif');
        await setDoc(nRef, {
          userId: user.uid,
          title: 'مرحباً بك في مسارك التعليمي!',
          body: `تم إعداد مراحلك الخاصة في ${safeTarget} (${levelDef.label}) بنجاح. وحصلت على +50 XP للانطلاقة!`,
          category: 'achievement',
          read: false,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      } catch (err) {
        console.error('Profile initialization error:', err);
        setProfileInitError('تعذر إعداد الحساب حالياً. يرجى المحاولة مجدداً.');
      }
    },
    [localTheme]
  );

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (user) => {
      setAuthUser(user);
      setAuthReady(true);
      if (!user) {
        setProfile(null);
        setProfileLoaded(false);
        autoProvisionedUidRef.current = null;
        pendingPrefsRef.current = undefined;
      }
    });
    return unsub;
  }, []);

  // Subscribe to user's Firestore profile when authenticated
  useEffect(() => {
    if (!authReady || !authUser) return;

    const ref = doc(db, 'users', authUser.uid);
    const unsub = onSnapshot(
      ref,
      (snap) => {
        if (snap.exists()) {
          const data = snap.data() as UserProfile;
          setProfile(data);
          if (data.theme === 'dark' || data.theme === 'light') {
            setLocalTheme(data.theme);
            try {
              window.localStorage.setItem('ml_theme', data.theme);
            } catch {
              // Ignored
            }
          }
          setProfileLoaded(true);
          setScreen((prev) =>
            prev === 'auth' || prev === 'onboarding_1' || prev === 'onboarding_2' ? 'main' : prev
          );
        } else {
          setProfile(null);
          setProfileLoaded(true);
          if (autoProvisionedUidRef.current !== authUser.uid) {
            autoProvisionedUidRef.current = authUser.uid;
            void ensureDirectUserProfile(authUser, pendingPrefsRef.current);
          }
        }
      },
      (err) => handleFirestoreError(err, OperationType.GET, `users/${authUser.uid}`)
    );

    return unsub;
  }, [authReady, authUser, ensureDirectUserProfile]);

  // Apply Tailwind dark mode class + theme-color meta cleanly across screens
  useEffect(() => {
    const activeTheme = profile?.theme || localTheme;
    const isSpaceScreen = screen !== 'main';
    applyThemeToDocument(activeTheme, isSpaceScreen);
  }, [profile?.theme, localTheme, screen]);

  const handleStartFromWelcome = () => {
    if (authUser && profileLoaded) {
      if (!profile && autoProvisionedUidRef.current !== authUser.uid) {
        autoProvisionedUidRef.current = authUser.uid;
        void ensureDirectUserProfile(authUser);
      }
      setScreen('main');
    } else {
      setScreen('auth');
    }
  };

  const handleAuthenticated = (prefs?: AuthDirectPrefs) => {
    pendingPrefsRef.current = prefs;
    const currentUser = auth.currentUser;
    if (currentUser && !profile && autoProvisionedUidRef.current !== currentUser.uid) {
      autoProvisionedUidRef.current = currentUser.uid;
      void ensureDirectUserProfile(currentUser, prefs);
    }
    setScreen('main');
  };

  const handleThemeSync = (nextTheme: 'light' | 'dark') => {
    setLocalTheme(nextTheme);
    try {
      window.localStorage.setItem('ml_theme', nextTheme);
    } catch {
      // Ignored
    }
    applyThemeToDocument(nextTheme, screen !== 'main');
  };

  const handleSignOut = async () => {
    await signOut(auth);
    setScreen('welcome');
  };

  if (screen === 'welcome') {
    return <WelcomeScreen onStart={handleStartFromWelcome} />;
  }

  if (screen === 'auth') {
    return (
      <AuthScreen
        onBack={() => setScreen('welcome')}
        onAuthenticated={handleAuthenticated}
      />
    );
  }

  if (!profile) {
    return (
      <div className="min-h-[100dvh] bg-[#02040a] flex flex-col items-center justify-center gap-4 p-6 text-center">
        <div className="text-sm font-semibold text-slate-200">
          {profileInitError || 'جاري تجهيز صفحتك التعليمية...'}
        </div>
        {profileInitError && authUser && (
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => {
                autoProvisionedUidRef.current = authUser.uid;
                void ensureDirectUserProfile(authUser, pendingPrefsRef.current);
              }}
              className="min-h-[44px] px-5 rounded-xl bg-emerald-500 text-slate-950 text-sm font-bold cursor-pointer"
            >
              إعادة المحاولة
            </button>
            <button
              type="button"
              onClick={() => void handleSignOut()}
              className="min-h-[44px] px-4 rounded-xl border border-white/15 text-slate-200 text-sm font-semibold cursor-pointer"
            >
              العودة
            </button>
          </div>
        )}
      </div>
    );
  }

  return <MainShell profile={profile} onThemeSync={handleThemeSync} onSignOut={handleSignOut} />;
}

export default function App() {
  return (
    <ErrorBoundary>
      <AppContent />
    </ErrorBoundary>
  );
}
