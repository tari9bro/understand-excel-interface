import { useState } from 'react';
import { CheckCircle2, Info, Wifi, WifiOff, X } from 'lucide-react';
import { useOnlineStatus } from '../utils/useOnlineStatus';

export function OfflineIndicator() {
  const isOnline = useOnlineStatus();
  const [dismissed, setDismissed] = useState(false);
  const [showInfo, setShowInfo] = useState(false);

  // If user is online and dismissed or no info needed, show nothing or subtle indicator
  if (isOnline && !showInfo) {
    return null;
  }

  return (
    <>
      {/* Offline Toast Banner */}
      {!isOnline && !dismissed && (
        <aside
          role="status"
          aria-live="polite"
          className="fixed bottom-3 right-3 z-50 flex items-center gap-2.5 bg-[#0F172A] text-white border border-[#22C55E]/40 px-3.5 py-2 rounded-lg shadow-xl font-arabic text-xs"
        >
          <span className="relative flex h-2.5 w-2.5 shrink-0">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#22C55E] opacity-75" />
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#22C55E]" />
          </span>

          <WifiOff className="w-4 h-4 text-amber-400 shrink-0" aria-hidden="true" />

          <div className="flex-1">
            <span className="font-semibold text-emerald-400">يعمل بدون إنترنت (Offline): </span>
            <span className="text-slate-200">كافة القوائم والأصوات والدروس محملة ومتاحة بالكامل محلياً!</span>
          </div>

          <button
            type="button"
            onClick={() => setShowInfo(true)}
            aria-label="مزيد من المعلومات عن وضع عدم الاتصال"
            className="text-slate-400 hover:text-white p-0.5"
          >
            <Info className="w-3.5 h-3.5" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => setDismissed(true)}
            aria-label="إغلاق التنبيه"
            className="text-slate-400 hover:text-white p-0.5 ml-1"
          >
            <X className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </aside>
      )}

      {/* Info Dialog */}
      {showInfo && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 font-arabic"
        >
          <div className="w-full max-w-sm rounded-xl bg-white p-5 shadow-2xl border border-slate-200 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-sm font-bold text-[#14532D]">
                <CheckCircle2 className="w-5 h-5 text-[#107C41]" aria-hidden="true" />
                <span>التطبيق يعمل 100% دون إنترنت ⚡</span>
              </div>
              <button
                type="button"
                onClick={() => setShowInfo(false)}
                className="text-slate-400 hover:text-slate-700"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <p className="text-xs text-slate-700 leading-relaxed">
              تم تخزين واجهة إكسل وكافة التبويبات العشرة والأصوات التفاعلية وقائمة الشروحات وبطاقة الدرس داخل ذاكرة المتصفح (Service Worker Cache).
            </p>

            <ul className="text-xs text-slate-600 space-y-1.5 list-disc list-inside">
              <li>استكشاف كافة الأزرار الـ 275+ بدون شبكة.</li>
              <li>اختبار الفهم التفاعلي وحساب النقاط محلياً.</li>
              <li>أصوات النقر والتصفيق تعمل عبر تقنية Web Audio دون ملفات خارجية.</li>
              <li>إمكانية تثبيته كتطبيق مستقل على هاتفك أو حاسوبك.</li>
            </ul>

            <button
              type="button"
              onClick={() => setShowInfo(false)}
              className="w-full py-2 bg-[#107C41] text-white rounded-md text-xs font-semibold hover:bg-[#0c5e31] transition-colors"
            >
              فهمت، شكراً لك 👍
            </button>
          </div>
        </div>
      )}
    </>
  );
}
