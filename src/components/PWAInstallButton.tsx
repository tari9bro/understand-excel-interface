import { useState } from 'react';
import { Download, Laptop, Share, Smartphone, X } from 'lucide-react';
import { usePWAInstall } from '../utils/usePWAInstall';

interface PWAInstallButtonProps {
  variant?: 'compact' | 'full';
}

export function PWAInstallButton({ variant = 'compact' }: PWAInstallButtonProps) {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);
  const [showDesktopGuide, setShowDesktopGuide] = useState(false);

  // If already installed and running standalone, hide the prompt
  if (isInstalled) {
    return null;
  }

  // Chromium / Android / Desktop flow
  if (isInstallable) {
    return (
      <button
        type="button"
        onClick={install}
        aria-label="تثبيت التطبيق للاستخدام دون إنترنت"
        title="تثبيت التطبيق على جهازك للعمل دون إنترنت"
        className={`flex items-center gap-1.5 font-arabic font-semibold transition-colors cursor-pointer rounded shadow-xs ${
          variant === 'compact'
            ? 'px-2 py-1 text-[11px] bg-[#163826] text-[#4ADE80] border border-[#21A366] hover:bg-[#1f4a33]'
            : 'w-full justify-center px-3 py-2 text-xs bg-[#107C41] text-white hover:bg-[#0c5e31]'
        }`}
      >
        <Download className="w-3.5 h-3.5" aria-hidden="true" />
        <span>تثبيت التطبيق (Offline) 📲</span>
      </button>
    );
  }

  // iOS Safari flow
  if (isIOS) {
    return (
      <>
        <button
          type="button"
          onClick={() => setShowIOSGuide(true)}
          aria-label="تثبيت التطبيق على آيفون وآيباد"
          className={`flex items-center gap-1.5 font-arabic font-semibold transition-colors cursor-pointer rounded ${
            variant === 'compact'
              ? 'px-2 py-1 text-[11px] bg-[#262626] text-slate-200 border border-slate-600 hover:bg-[#333]'
              : 'w-full justify-center px-3 py-2 text-xs bg-slate-800 text-white hover:bg-slate-700'
          }`}
        >
          <Smartphone className="w-3.5 h-3.5 text-amber-400" aria-hidden="true" />
          <span>تثبيت على iOS 📲</span>
        </button>

        {showIOSGuide && (
          <div
            role="dialog"
            aria-modal="true"
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 font-arabic"
          >
            <div className="w-full max-w-sm rounded-xl bg-white p-5 shadow-2xl border border-slate-200 space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                  <Smartphone className="w-4 h-4 text-[#107C41]" aria-hidden="true" />
                  <span>تثبيت التطبيق على iPhone / iPad</span>
                </h3>
                <button
                  type="button"
                  onClick={() => setShowIOSGuide(false)}
                  className="text-slate-400 hover:text-slate-700"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>

              <div className="text-xs text-slate-700 space-y-2 leading-relaxed bg-slate-50 p-3 rounded-lg border border-slate-200">
                <div className="flex items-start gap-2">
                  <span className="font-bold text-[#107C41]">1.</span>
                  <span>
                    اضغط على زر <strong>المشاركة (Share)</strong> <Share className="w-3.5 h-3.5 inline mx-0.5 text-blue-600" /> في شريط متصفح Safari.
                  </span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="font-bold text-[#107C41]">2.</span>
                  <span>
                    مرّر لأسفل واختر <strong>«إضافة إلى الشاشة الرئيسية» (Sur l’écran d’accueil)</strong>.
                  </span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="font-bold text-[#107C41]">3.</span>
                  <span>
                    اضغط على <strong>إضافة (Ajouter)</strong> ليصبح لديك تطبيق إكسل كامل يعمل دون إنترنت!
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                className="w-full py-2 bg-[#107C41] text-white rounded-md text-xs font-semibold hover:bg-[#0c5e31]"
              >
                حسناً، فهمت
              </button>
            </div>
          </div>
        )}
      </>
    );
  }

  // Fallback Desktop Browser Info (Chrome/Edge install icon in address bar)
  return (
    <>
      <button
        type="button"
        onClick={() => setShowDesktopGuide(true)}
        aria-label="كيفية تثبيت التطبيق على الحاسوب"
        title="التطبيق قابل للتثبيت على الحاسوب أو الهاتف"
        className={`flex items-center gap-1.5 font-arabic font-medium transition-colors cursor-pointer rounded ${
          variant === 'compact'
            ? 'px-2 py-0.5 text-[11px] bg-[#222222] text-slate-300 border border-slate-700 hover:bg-[#2c2c2c] hover:text-white'
            : 'w-full justify-center px-3 py-2 text-xs bg-slate-100 text-slate-700 hover:bg-slate-200'
        }`}
      >
        <Laptop className="w-3.5 h-3.5 text-[#4ADE80]" aria-hidden="true" />
        <span>تثبيت (Offline) 📲</span>
      </button>

      {showDesktopGuide && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 font-arabic"
        >
          <div className="w-full max-w-sm rounded-xl bg-white p-5 shadow-2xl border border-slate-200 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <Laptop className="w-4 h-4 text-[#107C41]" aria-hidden="true" />
                <span>تثبيت التطبيق على المتصفح 💻</span>
              </h3>
              <button
                type="button"
                onClick={() => setShowDesktopGuide(false)}
                className="text-slate-400 hover:text-slate-700"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <p className="text-xs text-slate-700 leading-relaxed">
              لتثبيت هذا التطبيق على حاسوبك (Chrome أو Edge أو Brave):
            </p>

            <div className="text-xs text-slate-700 space-y-1.5 bg-slate-50 p-3 rounded-lg border border-slate-200">
              <p>
                1. انظر إلى أقصى يمين شريط عنوان المتصفح (URL Bar).
              </p>
              <p>
                2. اضغط على أيقونة <strong>«تثبيت التطبيق» (Install App)</strong> 💻.
              </p>
              <p>
                3. سيفتح التطبيق في نافذة مستقلة أنيقة كالبرامج المكتبية الأصلية ويعمل بدون أي اتصال بالإنترنت!
              </p>
            </div>

            <button
              type="button"
              onClick={() => setShowDesktopGuide(false)}
              className="w-full py-2 bg-[#107C41] text-white rounded-md text-xs font-semibold hover:bg-[#0c5e31]"
            >
              فهمت
            </button>
          </div>
        </div>
      )}
    </>
  );
}
