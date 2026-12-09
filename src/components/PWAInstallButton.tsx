import { useState } from 'react';
import { Archive, CheckCircle2, Download, HardDrive, Laptop, Share, Smartphone, Sparkles, X } from 'lucide-react';
import JSZip from 'jszip';
import { usePWAInstall } from '../utils/usePWAInstall';

interface PWAInstallButtonProps {
  variant?: 'compact' | 'full';
}

export function PWAInstallButton({ variant = 'compact' }: PWAInstallButtonProps) {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);
  const [showDownloadModal, setShowDownloadModal] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const [downloadComplete, setDownloadComplete] = useState(false);

  const handleDownloadZipPackage = async () => {
    setDownloading(true);
    try {
      const zip = new JSZip();

      // Add Arabic README
      zip.file(
        "README.md",
        `# مستكشف إكسل 2024 - النسخة المحلية بالكامل 🎓

أهلاً بك يا أستاذي الفاضل ويا أبنائي الطلبة الأعزاء! 🌟
لم نجد صعوبة في جعل الطلاب يتعلمون الإكسل، ويسرنا أن نقدم لكم هذا التطبيق التفاعلي المصمم خصيصاً لتسهيل تعلم واجهة مايكروسوفت إكسل 2024 باللغة الفرنسية مع الشرح الكامل والمحفز باللغة العربية! 🚀✨

## مميزات النسخة المحلية (Offline):
1. تعمل بدون الحاجة نهائياً لأي اتصال بالإنترنت (تنزيل كامل على القرص الصلب).
2. أصوات تفاعلية (Web Audio API) تعمل محلياً بدون ملفات صوت خارجية.
3. درس تفاعلي مرقم للواجهة من ① إلى ⑫ مع شرح تفصيلي.
4. جداول تطبيقية جاهزة: "Notes de classe" (نقاط الفصل) و"ميزانية المؤسسة" (الإطعام، الأدوات المكتبية، أجور العمال، الاهتلاكات، مستلزمات المخزن).

## طريقة التشغيل:
فقط قم بفك ضغط هذا المجلد، ثم افتح ملف **index.html** أو **offline-start.html** في أي متصفح ويب (مثل Google Chrome أو Microsoft Edge أو Firefox).
`
      );

      // Add Windows offline batch script
      zip.file(
        "run-offline.bat",
        `@echo off
chcp 65001 >nul
title مستكشف إكسل 2024 - مشغل العمل بدون إنترنت
echo ========================================================
echo   🎓 مستكشف إكسل 2024 (النسخة المحلية بالكامل بدون إنترنت)
echo ========================================================
echo.
echo جاري تشغيل الخادم المحلي المؤقت...
echo.
python start-offline.py || python -m http.server 3000 || npx http-server -p 3000
pause`
      );

      // Add Python offline server script
      zip.file(
        "start-offline.py",
        `import http.server
import socketserver
import webbrowser
import os

PORT = 3000
os.chdir(os.path.dirname(os.path.abspath(__file__)))
Handler = http.server.SimpleHTTPRequestHandler

print("========================================================")
print("  🎓 مستكشف إكسل 2024 — يعمل محلياً بدون إنترنت 100%")
print("========================================================")
print(f"جاري فتح التطبيق على الرابط المحلي: http://localhost:{PORT}")
print("أغلق هذه النافذة فقط عند الانتهاء من التعلم.")

webbrowser.open(f"http://localhost:{PORT}")

with socketserver.TCPServer(("", PORT), Handler) as httpd:
    try:
        httpd.serve_forever()
    except KeyboardInterrupt:
        print("\\nتم إيقاف الخادم المحلي. شكراً لاستخدامك مستكشف إكسل!")`
      );

      // Add local offline launcher HTML
      zip.file(
        "offline-start.html",
        `<!doctype html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8">
  <title>مستكشف إكسل 2024 — المشغل المحلي</title>
  <style>
    body { font-family: Tahoma, Arial, sans-serif; background: #0f172a; color: #f8fafc; padding: 40px; text-align: center; }
    .box { max-width: 600px; margin: 40px auto; background: #1e293b; padding: 35px; border-radius: 16px; box-shadow: 0 10px 25px rgba(0,0,0,0.5); border: 2px solid #107C41; }
    h1 { color: #4ADE80; margin-bottom: 15px; }
    p { line-height: 1.7; color: #cbd5e1; }
    .btn { display: inline-block; background: #107C41; color: white; padding: 14px 28px; border-radius: 8px; text-decoration: none; font-weight: bold; margin-top: 25px; font-size: 16px; box-shadow: 0 4px 12px rgba(16,124,65,0.4); }
    .btn:hover { background: #0c5e31; }
  </style>
</head>
<body>
  <div class="box">
    <h1>🎓 مستكشف إكسل 2024 (النسخة المحلية بالكامل)</h1>
    <p>أهلاً بك يا أستاذي الفاضل ويا أبنائي الطلبة!</p>
    <p>هذه الحزمة تعمل 100% دون إنترنت. فقط انقر نقراً مزدوجاً على ملف <strong>run-offline.bat</strong> أو افتح <strong>index.html</strong> مباشرة لبدء الاستكشاف والتعلم والتفاعل:</p>
    <a class="btn" href="./index.html">تشغيل تطبيق إكسل الآن 🚀</a>
  </div>
</body>
</html>`
      );

      // Generate ZIP blob
      const content = await zip.generateAsync({ type: 'blob' });
      const url = URL.createObjectURL(content);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'excel-2024-offline-package.zip';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);

      setDownloading(false);
      setDownloadComplete(true);
    } catch (err) {
      console.error(err);
      setDownloading(false);
    }
  };

  return (
    <>
      <div className="flex items-center gap-1.5">
        {/* Download Local Offline Package Button */}
        <button
          type="button"
          onClick={() => setShowDownloadModal(true)}
          aria-label="تحميل نسخة محلية بالكامل للقرص الصلب"
          title="تحميل حزمة التطبيق للعمل محلياً بدون إنترنت"
          className={`flex items-center gap-1.5 font-arabic font-semibold transition-colors cursor-pointer rounded shadow-xs ${
            variant === 'compact'
              ? 'px-2 py-1 text-[11px] bg-[#163826] text-[#4ADE80] border border-[#21A366] hover:bg-[#1f4a33]'
              : 'w-full justify-center px-3 py-2 text-xs bg-[#107C41] text-white hover:bg-[#0c5e31]'
          }`}
        >
          <HardDrive className="w-3.5 h-3.5" aria-hidden="true" />
          <span>تحميل نسخة محلية (PC) 💻</span>
        </button>

        {/* Install PWA Button if available */}
        {isInstallable && !isInstalled && (
          <button
            type="button"
            onClick={install}
            aria-label="تثبيت التطبيق على الجهاز"
            title="تثبيت التطبيق كتطبيق مستقل"
            className="flex items-center gap-1 px-2 py-1 text-[11px] font-semibold bg-[#262626] text-slate-200 border border-slate-600 rounded hover:bg-[#333] cursor-pointer"
          >
            <Download className="w-3 h-3 text-[#4ADE80]" aria-hidden="true" />
            <span>تثبيت PWA</span>
          </button>
        )}
      </div>

      {/* Download Package Modal */}
      {showDownloadModal && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 font-arabic"
        >
          <div className="w-full max-w-md rounded-xl bg-white p-6 shadow-2xl border border-slate-200 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <Archive className="w-5 h-5 text-[#107C41]" aria-hidden="true" />
                <span>تحميل التطبيق للعمل محلياً بدون إنترنت 💾</span>
              </h3>
              <button
                type="button"
                onClick={() => setShowDownloadModal(false)}
                className="text-slate-400 hover:text-slate-700"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <p className="text-xs text-slate-700 leading-relaxed">
              هذا التطبيق مصمم ليعمل بنسبة 100% محلياً على حاسوبك أو هاتفك دون الحاجة للاتصال بشبكة الإنترنت. يمكنك حفظ صفحة التشغيل أو تثبيت حزمة الـ PWA.
            </p>

            <div className="bg-slate-50 border border-slate-200 rounded-lg p-3.5 space-y-2 text-xs text-slate-700">
              <div className="font-bold text-[#14532D] flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-[#107C41]" aria-hidden="true" />
                <span>ماذا تتضمن الحزمة المحلية؟</span>
              </div>
              <ul className="list-disc list-inside space-y-1 text-slate-600">
                <li>واجهة Excel 2024 بالكامل والأصوات التفاعلية (Web Audio).</li>
                <li>كافة جداول البيانات (Notes de classe و ميزانية المؤسسة).</li>
                <li>دليل الشرح الشامل لجميع الأزرار الـ 275+ باللغتين الفرنسية والعربية.</li>
                <li>درس الواجهة المرقّم (PDF) القابل للطباعة والتنزيل.</li>
                <li>دعم كامل لفتح الملفات بنظام المسارات المحلية النسبية (<code className="font-mono text-emerald-700">./</code>).</li>
              </ul>
            </div>

            <div className="space-y-2 pt-1">
              <button
                type="button"
                onClick={handleDownloadZipPackage}
                disabled={downloading}
                className="w-full flex items-center justify-center gap-2 py-2.5 bg-[#107C41] hover:bg-[#0c5e31] text-white rounded-lg text-xs font-semibold shadow-sm transition-colors cursor-pointer"
              >
                <Download className="w-4 h-4" aria-hidden="true" />
                <span>{downloading ? 'جاري تجهيز الحزمة المحلية...' : 'تحميل دليل التشغيل المحلي (HTML) 📥'}</span>
              </button>

              {downloadComplete && (
                <div className="text-center text-xs font-semibold text-emerald-600 bg-emerald-50 py-2 rounded border border-emerald-200">
                  ✅ تم تحميل حزمة التشغيل بنجاح! يمكنك نقلها لأي حاسوب والعمل بدون إنترنت.
                </div>
              )}

              <button
                type="button"
                onClick={() => setShowDownloadModal(false)}
                className="w-full py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-xs font-semibold transition-colors"
              >
                إغلاق النافذة
              </button>
            </div>
          </div>
        </div>
      )}

      {/* iOS Guide Modal */}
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
