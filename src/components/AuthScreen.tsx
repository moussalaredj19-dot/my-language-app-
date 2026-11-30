import { useState } from 'react';
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  updateProfile,
} from 'firebase/auth';
import { ArrowLeft, ArrowRight, Eye, EyeOff, Lock, Mail, User } from 'lucide-react';
import { PROFICIENCY_LEVELS, WORLD_LANGUAGES } from '../data/languages';
import { auth } from '../lib/firebase';
import SpaceBackdrop from './SpaceBackdrop';

export interface AuthDirectPrefs {
  displayName?: string;
  targetLanguage?: string;
  level?: 1 | 2 | 3 | 4 | 5;
}

interface AuthScreenProps {
  onBack: () => void;
  onAuthenticated: (prefs?: AuthDirectPrefs) => void;
}

export default function AuthScreen({ onBack, onAuthenticated }: AuthScreenProps) {
  const [mode, setMode] = useState<'login' | 'signup'>('login');
  const [displayName, setDisplayName] = useState('');
  const [targetLanguage, setTargetLanguage] = useState('الإنجليزية');
  const [level, setLevel] = useState<1 | 2 | 3 | 4 | 5>(1);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const mapAuthError = (err: unknown): string => {
    const code = (err as { code?: string })?.code || '';
    switch (code) {
      case 'auth/invalid-email':
        return 'صيغة البريد الإلكتروني غير صحيحة.';
      case 'auth/user-not-found':
      case 'auth/invalid-credential':
        return 'البريد الإلكتروني أو كلمة السر غير صحيحة.';
      case 'auth/wrong-password':
        return 'كلمة السر غير صحيحة.';
      case 'auth/email-already-in-use':
        return 'هذا البريد الإلكتروني مسجل مسبقاً. يمكنك تسجيل الدخول مباشرة.';
      case 'auth/weak-password':
        return 'كلمة السر يجب أن تكون 6 أحرف على الأقل.';
      case 'auth/too-many-requests':
        return 'محاولات كثيرة متكررة. يرجى الانتظار قليلاً ثم المحاولة مجدداً.';
      case 'auth/network-request-failed':
        return 'تعذر الاتصال بالخادم. تحقق من اتصال الإنترنت وحاول مجدداً.';
      case 'auth/operation-not-allowed':
        return 'خدمة التسجيل بالبريد الإلكتروني وكلمة السر غير مفعّلة حالياً في إعدادات المصادقة.';
      default:
        return 'حدث خطأ أثناء التحقق من الحساب. يرجى المحاولة مجدداً.';
    }
  };

  const handleEmailSubmit = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setErrorMsg(null);

    const cleanedEmail = email.trim();
    if (!cleanedEmail || !password.trim()) {
      setErrorMsg('يرجى إدخال البريد الإلكتروني وكلمة السر.');
      return;
    }

    if (mode === 'signup' && password.length < 6) {
      setErrorMsg('كلمة السر يجب أن تكون 6 أحرف على الأقل.');
      return;
    }

    setLoading(true);
    try {
      if (mode === 'signup') {
        const cred = await createUserWithEmailAndPassword(auth, cleanedEmail, password);
        const safeName = (displayName.trim() || cleanedEmail.split('@')[0] || 'متعلم').slice(0, 80);
        try {
          await updateProfile(cred.user, { displayName: safeName });
        } catch {
          // Non-blocking profile displayName update
        }
        onAuthenticated({
          displayName: safeName,
          targetLanguage,
          level,
        });
      } else {
        await signInWithEmailAndPassword(auth, cleanedEmail, password);
        onAuthenticated();
      }
    } catch (err) {
      setErrorMsg(mapAuthError(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[100dvh] bg-[#02040a] text-white flex flex-col relative overflow-hidden">
      <SpaceBackdrop />

      {/* Minimal Header — No app names, logos, or external links */}
      <header className="relative z-10 px-4 sm:px-8 h-16 flex items-center justify-between border-b border-white/10 bg-slate-950/60 backdrop-blur-xl">
        <button
          type="button"
          onClick={onBack}
          className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl text-slate-200 hover:bg-white/10 transition-colors cursor-pointer"
          aria-label="العودة"
        >
          <ArrowRight className="w-5 h-5" />
        </button>
        <div className="text-sm font-bold text-slate-200">
          {mode === 'login' ? 'تسجيل الدخول' : 'إنشاء حساب'}
        </div>
        <div className="w-11" aria-hidden="true" />
      </header>

      {/* Main Content */}
      <main className="relative z-10 flex-1 flex items-center justify-center px-4 py-8">
        <div className="w-full max-w-md bg-slate-950/75 backdrop-blur-2xl border border-white/15 rounded-3xl p-6 sm:p-8 shadow-[0_0_50px_rgba(16,185,129,0.12)]">
          <div className="mb-6">
            <h1 className="text-2xl font-bold text-white text-balance">
              {mode === 'login' ? 'تسجيل الدخول' : 'إنشاء حساب جديد'}
            </h1>
            <p className="mt-1.5 text-sm text-slate-300">
              {mode === 'login'
                ? 'أدخل بريدك الإلكتروني وكلمة السر للدخول مباشرة.'
                : 'أنشئ حسابك بالبريد الإلكتروني للدخول مباشرة وبدء التمارين.'}
            </p>
          </div>

          {/* Mode Toggle */}
          <div className="grid grid-cols-2 gap-1 p-1 bg-white/5 border border-white/10 rounded-xl mb-6">
            <button
              type="button"
              onClick={() => {
                setMode('login');
                setErrorMsg(null);
              }}
              className={`min-h-[40px] rounded-lg text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                mode === 'login'
                  ? 'bg-emerald-500 text-slate-950 shadow-sm'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              تسجيل الدخول
            </button>
            <button
              type="button"
              onClick={() => {
                setMode('signup');
                setErrorMsg(null);
              }}
              className={`min-h-[40px] rounded-lg text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                mode === 'signup'
                  ? 'bg-emerald-500 text-slate-950 shadow-sm'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              حساب جديد
            </button>
          </div>

          <form onSubmit={handleEmailSubmit} className="space-y-4">
            {mode === 'signup' && (
              <>
                <div>
                  <label htmlFor="auth-name" className="block text-sm font-semibold text-slate-200 mb-1.5">
                    الاسم
                  </label>
                  <div className="relative">
                    <User className="w-5 h-5 text-slate-400 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      id="auth-name"
                      type="text"
                      maxLength={80}
                      autoComplete="name"
                      value={displayName}
                      onChange={(e) => setDisplayName(e.target.value)}
                      placeholder="اسمك الكامل"
                      className="w-full min-h-[48px] pr-11 pl-4 rounded-xl border border-white/15 bg-black/50 text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-400"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="auth-target-lang" className="block text-xs font-semibold text-slate-200 mb-1.5">
                      اللغة المستهدفة
                    </label>
                    <select
                      id="auth-target-lang"
                      value={targetLanguage}
                      onChange={(e) => setTargetLanguage(e.target.value)}
                      className="w-full min-h-[46px] px-3 rounded-xl border border-white/15 bg-black/60 text-sm text-white focus:outline-none focus:ring-2 focus:ring-emerald-400"
                    >
                      {WORLD_LANGUAGES.filter((l) => l.nameAr !== 'العربية').map((lang) => (
                        <option key={lang.id} value={lang.nameAr} className="bg-slate-950 text-white">
                          {lang.nameAr}
                        </option>
                      ))}
                      <option value="العربية" className="bg-slate-950 text-white">
                        العربية
                      </option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="auth-level" className="block text-xs font-semibold text-slate-200 mb-1.5">
                      المستوى
                    </label>
                    <select
                      id="auth-level"
                      value={level}
                      onChange={(e) => setLevel(Number(e.target.value) as 1 | 2 | 3 | 4 | 5)}
                      className="w-full min-h-[46px] px-3 rounded-xl border border-white/15 bg-black/60 text-sm text-white focus:outline-none focus:ring-2 focus:ring-emerald-400"
                    >
                      {PROFICIENCY_LEVELS.map((lvl) => (
                        <option key={lvl.level} value={lvl.level} className="bg-slate-950 text-white">
                          {lvl.level}. {lvl.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </>
            )}

            <div>
              <label htmlFor="auth-email" className="block text-sm font-semibold text-slate-200 mb-1.5">
                البريد الإلكتروني
              </label>
              <div className="relative">
                <Mail className="w-5 h-5 text-slate-400 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="auth-email"
                  type="email"
                  dir="ltr"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="w-full min-h-[48px] pr-11 pl-4 rounded-xl border border-white/15 bg-black/50 text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-400 text-left"
                />
              </div>
            </div>

            <div>
              <label htmlFor="auth-password" className="block text-sm font-semibold text-slate-200 mb-1.5">
                كلمة السر
              </label>
              <div className="relative">
                <Lock className="w-5 h-5 text-slate-400 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="auth-password"
                  type={showPassword ? 'text' : 'password'}
                  dir="ltr"
                  autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full min-h-[48px] pr-11 pl-11 rounded-xl border border-white/15 bg-black/50 text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-400 text-left"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  className="min-h-[44px] min-w-[44px] flex items-center justify-center absolute left-1 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white cursor-pointer"
                  aria-label={showPassword ? 'إخفاء كلمة السر' : 'إظهار كلمة السر'}
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {errorMsg && (
              <div role="alert" className="rounded-xl border border-rose-500/40 bg-rose-950/60 p-3 text-sm text-rose-200">
                {errorMsg}
              </div>
            )}

            <div className="pt-2">
              <button
                type="submit"
                disabled={loading}
                className="w-full min-h-[52px] rounded-2xl border-b-4 border-emerald-700 bg-gradient-to-l from-emerald-500 to-teal-400 hover:brightness-105 active:translate-y-0.5 text-slate-950 font-extrabold text-base shadow-[0_0_24px_rgba(52,211,153,0.28)] transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
              >
                <span>
                  {loading
                    ? 'جاري الدخول...'
                    : mode === 'login'
                      ? 'دخول مباشر'
                      : 'إنشاء حساب والدخول'}
                </span>
                {!loading && <ArrowLeft className="w-5 h-5" />}
              </button>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
}
