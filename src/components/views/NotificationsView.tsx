import { useState } from 'react';
import { Bell, CheckCheck, Clock, Sparkles, Trash2 } from 'lucide-react';
import { SmartDailyInsight } from '../../lib/smartNotifications';
import { MainTab, UserNotification } from '../../types';

interface NotificationsViewProps {
  notifications: UserNotification[];
  smartInsight?: SmartDailyInsight;
  reminderTime?: string;
  notificationsEnabled?: boolean;
  onMarkRead: (notifId: string) => Promise<void>;
  onDelete: (notifId: string) => Promise<void>;
  onRequestBrowserPush: () => void;
  onTriggerSmartNotif?: () => Promise<void>;
  onApplyRecommendation?: (tab: MainTab, stageIdx?: number) => void;
}

export default function NotificationsView({
  notifications,
  smartInsight,
  reminderTime = '19:00',
  notificationsEnabled = true,
  onMarkRead,
  onDelete,
  onRequestBrowserPush,
  onTriggerSmartNotif,
  onApplyRecommendation,
}: NotificationsViewProps) {
  const [creating, setCreating] = useState(false);

  const categoryLabels: Record<UserNotification['category'], string> = {
    reminder: 'تذكير يومي ذكي',
    challenge: 'التحدي الأسبوعي',
    achievement: 'إنجاز جديد',
    lesson: 'درس مقترح',
  };

  const handleGenerateNow = async () => {
    if (!onTriggerSmartNotif || creating) return;
    setCreating(true);
    try {
      await onTriggerSmartNotif();
    } finally {
      setCreating(false);
    }
  };

  return (
    <div className="space-y-5">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Bell className="w-5 h-5 text-emerald-600" />
            <span>الإشعارات والتنبيهات الذكية</span>
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            تذكيرات يومية ذكية تتكيّف مع مستواك ومهاراتك، مع تنبيهات التحدي والإنجازات.
          </p>
        </div>
        <button
          type="button"
          onClick={onRequestBrowserPush}
          className="min-h-[42px] px-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs font-bold text-slate-800 dark:text-slate-200 cursor-pointer whitespace-nowrap"
        >
          تفعيل إشعارات الجهاز
        </button>
      </div>

      {/* Interactive Smart Daily Notification Engine Card */}
      {smartInsight && (
        <section className="rounded-3xl border-2 border-emerald-200 dark:border-emerald-900/70 bg-gradient-to-l from-emerald-50 via-white to-amber-50 dark:from-emerald-950/40 dark:via-slate-900 dark:to-amber-950/25 p-5 space-y-4 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-xs font-extrabold text-emerald-700 dark:text-emerald-300">
              <Sparkles className="w-4 h-4 text-amber-500" />
              <span>الإشعار اليومي الذكي المخصص لك</span>
            </div>
            <div className="flex items-center gap-1.5 text-xs font-mono-num text-slate-600 dark:text-slate-300">
              <Clock className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
              <span>
                {notificationsEnabled ? `مجدول يومياً الساعة ${reminderTime}` : 'التذكير التلقائي متوقف'}
              </span>
            </div>
          </div>

          <div className="space-y-1.5">
            <h2 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white">
              {smartInsight.title}
            </h2>
            <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
              {smartInsight.body}
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              سبب التوصية: {smartInsight.reason}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {onApplyRecommendation && (
              <button
                type="button"
                onClick={() =>
                  onApplyRecommendation(
                    smartInsight.recommendedTab,
                    smartInsight.recommendedStageIdx
                  )
                }
                className="min-h-[42px] px-4 rounded-xl border-b-4 border-emerald-800 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-extrabold cursor-pointer active:translate-y-0.5"
              >
                ابدأ التوصية الآن
              </button>
            )}
            {onTriggerSmartNotif && (
              <button
                type="button"
                disabled={creating}
                onClick={() => void handleGenerateNow()}
                className="min-h-[42px] px-4 rounded-xl border border-emerald-300 dark:border-emerald-800 bg-white dark:bg-slate-800 text-emerald-700 dark:text-emerald-300 text-xs font-bold cursor-pointer disabled:opacity-50"
              >
                {creating ? 'جاري الحفظ...' : 'تحديث وإرسال إشعار ذكي الآن'}
              </button>
            )}
          </div>
        </section>
      )}

      {notifications.length === 0 ? (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-8 text-center text-sm text-slate-500 dark:text-slate-400">
          لا توجد إشعارات محفوظة حالياً.
        </div>
      ) : (
        <div className="space-y-3">
          {notifications.map((n) => (
            <div
              key={n.id}
              className={`rounded-2xl border p-4 flex items-start justify-between gap-3 transition-colors ${
                n.read
                  ? 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 opacity-80'
                  : 'bg-emerald-50/50 dark:bg-emerald-950/20 border-emerald-200 dark:border-emerald-900/60'
              }`}
            >
              <div className="space-y-1">
                <div className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                  {categoryLabels[n.category]} {!n.read && '· جديد'}
                </div>
                <h2 className="text-sm font-bold text-slate-900 dark:text-white">{n.title}</h2>
                <p className="text-xs text-slate-600 dark:text-slate-300">{n.body}</p>
              </div>
              <div className="flex items-center gap-1 shrink-0">
                {!n.read && (
                  <button
                    type="button"
                    onClick={() => void onMarkRead(n.id)}
                    className="min-h-[38px] min-w-[38px] rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-emerald-600 flex items-center justify-center cursor-pointer"
                    aria-label="تحديد كمقروء"
                  >
                    <CheckCheck className="w-4 h-4" />
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => void onDelete(n.id)}
                  className="min-h-[38px] min-w-[38px] rounded-lg text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 flex items-center justify-center cursor-pointer"
                  aria-label="حذف الإشعار"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
