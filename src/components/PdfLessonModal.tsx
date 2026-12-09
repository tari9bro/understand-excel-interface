import { useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  Download,
  ExternalLink,
  GraduationCap,
  HeartHandshake,
  Printer,
  Sparkles,
  X,
} from 'lucide-react';

interface PdfLessonModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export interface InterfaceLessonItem {
  number: number;
  badge: string;
  frenchName: string;
  arabicName: string;
  shortcut?: string;
  category: string;
  description: string;
  howToUse: string;
  example: string;
}

export const LESSON_ITEMS: InterfaceLessonItem[] = [
  {
    number: 1,
    badge: '①',
    frenchName: 'Barre de titre & Accès rapide',
    arabicName: 'شريط العنوان وشريط أدوات الوصول السريع',
    shortcut: 'Ctrl + S / Ctrl + Z',
    category: 'التحكم والإدارة',
    description: 'يقع في أعلى النافذة، ويعرض اسم المصنف المفتوح حالياً (مثل Notes_Classe_Cours.xlsx) مع أزرار الحفظ السريع والتراجع والإعادة.',
    howToUse: 'يساعدك على التأكد من حفظ التعديلات بضغطة زر دون الدخول إلى القوائم، والتراجع السريع عند الخطأ.',
    example: 'عند تعديل نقطة تلميذ بالخطأ، اضغط على زر التراجع Annuler (Ctrl+Z) لاستعادة القيمة السابقة فوراً.',
  },
  {
    number: 2,
    badge: '②',
    frenchName: 'Ruban et Onglets de commandes',
    arabicName: 'شريط الأوامر (الرّيبون) وتبويبات الوظائف',
    shortcut: 'Alt + L (Accueil)',
    category: 'شريط الأدوات',
    description: 'قلب إكسل النابض؛ ينقسم إلى تبويبات رئيسية (Accueil, Insertion, Dessin, Mise en page, Formules, Données...) وكل تبويب يضم مجموعات منطقية من الأدوات.',
    howToUse: 'انقر على التبويب الذي تحتاجه لعرض أدواته المتخصصة؛ فتبويب «Accueil» للتنسيق والخطوط، و«Formules» للدوال الرياضية.',
    example: 'لتلوين عنوان الجدول أو جعله غامقاً، توجّه مباشرة إلى تبويب «Accueil» في مجموعة «Police».',
  },
  {
    number: 3,
    badge: '③',
    frenchName: 'Zone Nom',
    arabicName: 'مربع الاسم (إحداثيات الخلية)',
    shortcut: 'F5 أو Ctrl + G',
    category: 'التنقل والملاحة',
    description: 'مربع صغير على يسار شريط الصيغة يُظهر الحرف والرقم الذي يشير للخلية النشطة المحددة حالياً (مثل D10 أو A1).',
    howToUse: 'اكتب فيه اسم أي خلية واضغط Enter لتنتقل إليها الشاشة فوراً دون الحاجة للبحث بالماوس.',
    example: 'إذا أردت الانتقال سريعاً لخلية المجموع العام D10، اكتب D10 في مربع الاسم واضغط Enter.',
  },
  {
    number: 4,
    badge: '④',
    frenchName: 'Barre de formule (fx)',
    arabicName: 'شريط الصيغة الحسابية والرياضية',
    shortcut: 'Shift + F3 (Insérer une fonction)',
    category: 'الحسابات والمعادلات',
    description: 'المساحة الأهم في إكسل؛ تعرض النص الحقيقي أو المعادلة الرياضية المخزنة داخل الخلية بدلاً من النتيجة النهائية فقط.',
    howToUse: 'تبدأ كل صيغة بعلامة (=)، يتبعها اسم الدالة أو العملية الحسابية مثل الجمع والضرب والقسمة.',
    example: 'في خلية مجموع ميزانية المؤسسة D10 يظهر الرقم 1 000 000 دج، بينما يعرض شريط الصيغة الصيغة الحقيقية: =SOMME(D4:D9).',
  },
  {
    number: 5,
    badge: '⑤',
    frenchName: 'En-têtes de colonnes (A, B, C...)',
    arabicName: 'عناوين الأعمدة (حروف لاتينية)',
    shortcut: 'Ctrl + Espace (Sélectionner colonne)',
    category: 'هيكل الجدول',
    description: 'شريط أفقي أعلى الجدول يحتوي على حروف لاتينية متسلسلة (A، B، C...) يمثل كل حرف عموداً رأسياً كاملاً.',
    howToUse: 'انقر على رأس العمود لتحديده بالكامل، أو اسحب الفاصل بين حرفين لتوسيع عرض العمود لاستيعاب النصوص الطويلة.',
    example: 'انقر مرتين على الخط الفاصل بين العمودين A و B ليتسع العمود تلقائياً لاسم التلميذ الأطول في القسم.',
  },
  {
    number: 6,
    badge: '⑥',
    frenchName: 'En-têtes de lignes (1, 2, 3...)',
    arabicName: 'عناوين الصفوف (أرقام متسلسلة)',
    shortcut: 'Maj + Espace (Sélectionner ligne)',
    category: 'هيكل الجدول',
    description: 'شريط رأسي على يسار الجدول يحمل أرقاماً متسلسلة (1، 2، 3...) يمثل كل رقم صفاً أفقياً كاملاً من الخلايا.',
    howToUse: 'بالنقر على رقم الصف يُحدد الصف بأكمله، وبسحب الفاصل بين رقمين يمكن تكبير ارتفاع الصف.',
    example: 'حدد الصف رقم 3 كاملاً بضغطة واحدة لتطبيق لون تعبئة رمادي موحد لكافة عناوين الأعمدة.',
  },
  {
    number: 7,
    badge: '⑦',
    frenchName: 'Cellule active & Poignée de recopie',
    arabicName: 'الخلية النشطة ومقبض التعبئة التلقائية',
    shortcut: 'سحب المربع الأخضر الصغير',
    category: 'إدخال البيانات',
    description: 'الخلية المحاطة بإطار أخضر سميك، ويوجد في زاويتها السفلية اليمنى مربع صغير يُعرف باسم «مقبض التعبئة» (Poignée de recopie).',
    howToUse: 'تستقبل الخلية الكتابة مباشرة من لوحة المفاتيح، بينما يتيح سحب مقبض التعبئة تكرار الصيغ الحسابية أو تسلسل الأرقام تلقائياً.',
    example: 'بعد كتابة دالة حساب التكلفة =B4*C4 في الخلية D4، اسحب مقبض التعبئة نحو الأسفل ليحسب إكسل بقية أسطر الميزانية تلقائياً!',
  },
  {
    number: 8,
    badge: '⑧',
    frenchName: 'Onglets de feuilles de calcul',
    arabicName: 'أشرطة أوراق العمل (Feuilles)',
    shortcut: 'Maj + F11 (Nouvelle feuille)',
    category: 'إدارة المصنف',
    description: 'تبويبات أسفل الجدول تتيح لك تقسيم المصنف الواحد إلى صفحات وجداول منفصلة (مثل: Notes de classe و ميزانية المؤسسة).',
    howToUse: 'انقر على اسم الورقة للتنقل بين الجداول، واضغط على زر (+) لإنشاء ورقة عمل جديدة وفارغة داخل نفس المصنف.',
    example: 'احتفظ بكشف نقاط الفصل في الورقة الأولى، وميزانية المؤسسة ونفقاتها في الورقة الثانية داخل ملف واحد منظم.',
  },
  {
    number: 9,
    badge: '⑨',
    frenchName: 'Barre d’état & Statistiques instantanées',
    arabicName: 'شريط الحالة والإحصاءات الفورية',
    shortcut: 'تحديد مجموعة خلايا بالماوس',
    category: 'معلومات سريعة',
    description: 'شريط أسفل الشاشة يعرض حالة إكسل (Prêt)، ويحسب تلقائياً المتوسط الحسابي (Moyenne)، والعدد (Nb)، والمجموع (Somme) للخلايا المحددة.',
    howToUse: 'لا تحتاج لكتابة أي معادلة؛ فقط حدد درجات الطلبة لتقرأ المجموع الفوري ومعدل القسم أسفل الشاشة مباشرة.',
    example: 'عند تحديد عمود نفقات المؤسسة D4:D9 تظهر في شريط الحالة فوراً عبارة: Somme : 1 000 000 دج.',
  },
  {
    number: 10,
    badge: '⑩',
    frenchName: 'Modes d’affichage & Zoom',
    arabicName: 'أنماط العرض ومزلاق التكبير والتصغير',
    shortcut: 'Ctrl + عجلة الفأرة (Molette)',
    category: 'العرض والرؤية',
    description: 'أزرار تتيح لك التبديل بين العرض العادي (Normal)، وتخطيط الصفحة للطباعة (Mise en page)، ومعاينة فواصل الصفحات مع نسبة التكبير (100%).',
    howToUse: 'حرّك مؤشر الزوم لتكبير الخطوط لسهولة القراءة، أو اختر تخطيط الصفحة لرؤية كيف سيبدو الجدول مطبوعاً على ورق A4.',
    example: 'قبل طباعة كشف النقاط للمدير، اختر وضع «Mise en page» للتأكد من أن جميع الأعمدة تظهر في صفحة واحدة دون اقتطاع.',
  },
  {
    number: 11,
    badge: '⑪',
    frenchName: 'Zone Rechercher & Bouton Partager',
    arabicName: 'شريط البحث الذكي وزر المشاركة',
    shortcut: 'Alt + Q (Recherche intelligente)',
    category: 'المساعدة والتعاون',
    description: 'حقل بحث ذكي أعلى النافذة يساعدك في العثور على أي أمر أو دالة بمجرد كتابة اسمها، إلى جانب زر المشاركة السحابية الأخضر.',
    howToUse: 'إذا نسيت مكان أي أداة (مثل دمج الخلايا)، اكتب كلمة «Fusionner» في شريط البحث ليفتحها لك إكسل فوراً.',
    example: 'اكتب اسم دالة في خانة Rechercher ليقترح عليك إكسل إدراجها وشرح طريقة عملها خطوة بخطوة.',
  },
  {
    number: 12,
    badge: '⑫',
    frenchName: 'Bouton Fichier & Mode Backstage',
    arabicName: 'قائمة ملف وشاشة الكواليس (Backstage)',
    shortcut: 'Alt + F (Menu Fichier)',
    category: 'إدارة الملفات',
    description: 'الزر الأخضر الأول في الشريط؛ ينقلك إلى شاشة كاملة لإدارة الملف ككل: إنشاء مصنف جديد، فتح، حفظ باسم، طباعة، ومشاركة وتصدير PDF.',
    howToUse: 'يُستخدم هذا الزر في بداية العمل لفتح الملف، وفي نهايته لحفظ التعديلات أو إرسال الجدول للطباعة الورقية.',
    example: 'اضغط على «Fichier» ثم «Imprimer» لاختيار الطابعة وعدد النسخ وضبط الهوامش قبل طباعة ميزانية المؤسسة.',
  },
];

export function PdfLessonModal({ isOpen, onClose }: PdfLessonModalProps) {
  const [selectedPin, setSelectedPin] = useState<number | null>(null);

  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  const handleSelectPin = (num: number) => {
    setSelectedPin(num);
    const targetElement = document.getElementById(`lesson-item-${num}`);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="lesson-modal-title"
      className="fixed inset-0 z-50 overflow-y-auto bg-black/75 backdrop-blur-xs flex items-center justify-center p-2 sm:p-4 print:p-0 print:bg-white print:static print:overflow-visible"
    >
      <div className="relative w-full max-w-5xl bg-white rounded-xl shadow-2xl border border-slate-200 flex flex-col max-h-[94vh] overflow-hidden font-arabic print:max-h-none print:shadow-none print:border-none print:rounded-none">
        {/* Modal Top Control Bar (Hidden when printing) */}
        <div className="flex items-center justify-between gap-3 px-5 py-3.5 border-b border-slate-200 bg-[#F8FAFC] shrink-0 print:hidden">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#107C41] flex items-center justify-center text-white shadow-xs">
              <GraduationCap className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <h2 id="lesson-modal-title" className="text-sm sm:text-base font-bold text-slate-900 leading-snug">
                بطاقة درس: عناصر واجهة برنامج Microsoft Excel 2024 📄🎓
              </h2>
              <p className="text-xs text-slate-500">
                دليل تعليمي مرقّم من ① إلى ⑫ لشرح أهم مناطق واجهة المجدول الإلكتروني بالفرنسية والعربية
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <a
              href={`${import.meta.env.BASE_URL}lecon_interface_excel_2024.html`}
              target="_blank"
              rel="noopener noreferrer"
              title="فتح الدرس في صفحة مستقلة"
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-300 rounded-md hover:bg-slate-50 hover:text-slate-900 transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              <span>صفحة مستقلة</span>
            </a>

            <button
              type="button"
              onClick={handlePrint}
              aria-label="طباعة أو حفظ الدرس بصيغة PDF"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold text-white bg-[#107C41] hover:bg-[#0c5e31] rounded-md shadow-xs transition-colors cursor-pointer"
            >
              <Printer className="w-4 h-4" aria-hidden="true" />
              <span>طباعة / حفظ كـ PDF 🖨️</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label="إغلاق النافذة"
              className="p-1.5 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-md transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Scrollable Printable Lesson Content */}
        <div id="printable-lesson-content" className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6 print:overflow-visible print:p-0">
          {/* Institutional / School Header for A4 Print */}
          <div className="border-b-2 border-[#107C41] pb-4 text-center space-y-1">
            <div className="flex items-center justify-between text-xs text-slate-500 pb-1">
              <span>الجمهورية الجزائرية الديمقراطية الشعبية</span>
              <span>وزارة التربية الوطنية</span>
              <span>المادة: الإعلام الآلي (Informatique)</span>
            </div>
            <div className="flex items-center justify-center gap-2 pt-1">
              <span className="text-xl sm:text-2xl font-bold text-[#14532D]">
                درس واجهة برنامج Microsoft Excel Plus 2024
              </span>
              <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-[#E7F3EC] text-[#107C41] border border-[#107C41]/30">
                الميدان 2: الجداول الإلكترونية (Tableur)
              </span>
            </div>
            <p className="text-xs sm:text-sm text-slate-600 max-w-2xl mx-auto pt-1 leading-relaxed">
              دليل مرئي مرقّم يُساعد التلميذ على استيعاب المصطلحات الفرنسية ومطابقتها بمسمياتها ووظائفها باللغة العربية مع أمثلة حية من واقع القسم.
            </p>
          </div>

          {/* Teacher's Motivation Box */}
          <div className="bg-gradient-to-r from-[#E7F3EC] via-[#F0FDF4] to-[#E0F2FE] border border-[#107C41]/30 rounded-lg p-3.5 sm:p-4 flex items-start gap-3">
            <div className="w-9 h-9 rounded-full bg-[#107C41] text-white flex items-center justify-center shrink-0 shadow-2xs mt-0.5">
              <HeartHandshake className="w-5 h-5" aria-hidden="true" />
            </div>
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="text-xs sm:text-sm font-bold text-[#14532D]">
                  رسالة الأستاذ لأبطاله وبناته المبدعين 🌟
                </span>
                <span className="text-xs text-slate-500">لا تخف من التجربة!</span>
              </div>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                «أعزائي الطلبة، واجهة إكسل ليست مجرد مربعات جامدة، بل هي أداة ذكية تصنع منكم مفكرين ومنظمين وبارعين في الحساب والتحليل! انظروا إلى الأرقام الدائرية في المخطط أدناه واحفظوا مكان كل أداة، وستصبحون أسرع من يستخدم إكسل في القسم إن شاء الله! 🚀✨»
              </p>
            </div>
          </div>

          {/* Visual Annotated Mockup of Excel 2024 Interface with Circled Numbers */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <h3 className="text-sm sm:text-base font-bold text-slate-900 flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-[#107C41]" aria-hidden="true" />
                <span>مخطط واجهة إكسل المرقّم (انقر على أي رقم للانتقال لشرحه التفصيلي) 📌</span>
              </h3>
              <span className="text-xs text-slate-500 hidden sm:inline">
                ثيم Excel Plus 2024 الداكن (Black Theme)
              </span>
            </div>

            {/* Simulated Interactive Vector Diagram with Circled Pins */}
            <div className="relative rounded-lg overflow-hidden border-2 border-slate-700 bg-[#0A0A0A] shadow-md select-none">
              {/* Excel Mockup Structure */}
              <div className="text-[10px] font-sans">
                {/* 1. Title Bar */}
                <div className="relative flex items-center justify-between px-3 py-1.5 bg-[#0A0A0A] border-b border-[#2B2B2B] text-slate-300">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-[#4ADE80]">XLS</span>
                    <span className="bg-[#21A366] text-white text-[9px] px-1 rounded">Enreg. auto</span>
                    <span className="text-slate-400">💾 ↩️ ↪️</span>
                    <span className="text-slate-200 font-semibold truncate">Notes_Classe_Cours.xlsx - Excel</span>
                  </div>
                  <div className="hidden sm:flex items-center gap-2">
                    <span className="bg-[#242424] border border-[#3C3C3C] text-slate-400 px-3 py-0.5 rounded text-[10px]">
                      🔍 Rechercher (Alt+Q)
                    </span>
                    <span className="bg-white text-slate-900 font-bold px-2 py-0.5 rounded text-[9px]">Connexion</span>
                  </div>

                  {/* Pin 1: Title Bar */}
                  <button
                    type="button"
                    onClick={() => handleSelectPin(1)}
                    title="① شريط العنوان والوصول السريع"
                    className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-6 h-6 rounded-full bg-[#107C41] text-white font-bold text-xs flex items-center justify-center ring-2 ring-white shadow-md hover:scale-110 transition-transform cursor-pointer"
                  >
                    1
                  </button>

                  {/* Pin 11: Search & Share */}
                  <button
                    type="button"
                    onClick={() => handleSelectPin(11)}
                    title="⑪ شريط البحث الذكي وزر المشاركة"
                    className="absolute right-24 top-1/2 -translate-y-1/2 z-20 w-6 h-6 rounded-full bg-[#0284C7] text-white font-bold text-xs flex items-center justify-center ring-2 ring-white shadow-md hover:scale-110 transition-transform cursor-pointer"
                  >
                    11
                  </button>
                </div>

                {/* 2. Ribbon Tabs */}
                <div className="relative flex items-center justify-between px-3 py-1 bg-[#1A1A1A] border-b border-[#2C2C2C] text-slate-300 text-[11px]">
                  <div className="flex items-center gap-3">
                    <span className="bg-[#107C41] text-white px-2 py-0.5 rounded font-bold">Fichier</span>
                    <span className="text-white border-b-2 border-[#107C41] pb-0.5 font-semibold">Accueil</span>
                    <span className="hover:text-white">Insertion</span>
                    <span className="hover:text-white hidden sm:inline">Dessin</span>
                    <span className="hover:text-white hidden sm:inline">Mise en page</span>
                    <span className="hover:text-white">Formules</span>
                    <span className="hover:text-white hidden sm:inline">Données</span>
                    <span className="hover:text-white hidden sm:inline">Révision</span>
                    <span className="hover:text-white hidden sm:inline">Affichage</span>
                  </div>
                  <span className="bg-[#21A366] text-white text-[10px] font-bold px-2.5 py-0.5 rounded">Partager</span>

                  {/* Pin 12: Fichier Button */}
                  <button
                    type="button"
                    onClick={() => handleSelectPin(12)}
                    title="⑫ زر ملف (Fichier)"
                    className="absolute left-2 -bottom-2 z-20 w-6 h-6 rounded-full bg-[#E11D48] text-white font-bold text-xs flex items-center justify-center ring-2 ring-white shadow-md hover:scale-110 transition-transform cursor-pointer"
                  >
                    12
                  </button>

                  {/* Pin 2: Ribbon Tabs */}
                  <button
                    type="button"
                    onClick={() => handleSelectPin(2)}
                    title="② شريط الأوامر والتبويبات"
                    className="absolute left-32 -bottom-2 z-20 w-6 h-6 rounded-full bg-[#107C41] text-white font-bold text-xs flex items-center justify-center ring-2 ring-white shadow-md hover:scale-110 transition-transform cursor-pointer"
                  >
                    2
                  </button>
                </div>

                {/* Ribbon Command Strip */}
                <div className="px-3 py-1.5 bg-[#202020] border-b border-[#333333] flex items-center gap-3 text-slate-400 text-[9.5px]">
                  <span className="text-white font-mono bg-[#2F2F2F] px-1.5 py-0.5 rounded">Coller</span>
                  <span>G I S</span>
                  <span className="text-slate-300">Aptos Narrow 11</span>
                  <span className="text-[#4ADE80]">Fusionner et centrer</span>
                  <span>Standard (€ % 000)</span>
                  <span className="text-amber-400">Σ Somme</span>
                </div>

                {/* 3 & 4. Name Box and Formula Bar */}
                <div className="relative flex items-center gap-1.5 px-3 py-1 bg-[#1A1A1A] border-b border-[#303030]">
                  <div className="relative bg-[#262626] border border-[#404040] text-slate-200 px-2 py-0.5 rounded font-mono text-[10px] w-14 text-center">
                    D10
                    {/* Pin 3: Name Box */}
                    <button
                      type="button"
                      onClick={() => handleSelectPin(3)}
                      title="③ مربع الاسم (Zone Nom)"
                      className="absolute -left-2 -top-2 z-20 w-5 h-5 rounded-full bg-[#D97706] text-white font-bold text-[10px] flex items-center justify-center ring-2 ring-white shadow-md hover:scale-110 transition-transform cursor-pointer"
                    >
                      3
                    </button>
                  </div>
                  <span className="text-slate-400 text-[10px] font-mono font-bold px-1">fx</span>
                  <div className="relative flex-1 bg-[#262626] border border-[#404040] text-[#4ADE80] font-mono text-[10px] px-2 py-0.5 rounded">
                    =SOMME(D4:D9)
                    {/* Pin 4: Formula Bar */}
                    <button
                      type="button"
                      onClick={() => handleSelectPin(4)}
                      title="④ شريط الصيغة (Barre de formule)"
                      className="absolute left-1/3 -top-2.5 z-20 w-6 h-6 rounded-full bg-[#107C41] text-white font-bold text-xs flex items-center justify-center ring-2 ring-white shadow-md hover:scale-110 transition-transform cursor-pointer"
                    >
                      4
                    </button>
                  </div>
                </div>

                {/* 5, 6, 7. Spreadsheet Grid */}
                <div className="relative bg-white text-slate-900 text-[10px] overflow-hidden">
                  {/* Column Headers */}
                  <div className="relative flex bg-[#1E1E1E] text-slate-300 font-semibold border-b border-[#363636]">
                    <div className="w-8 border-r border-[#363636] text-center py-0.5 text-slate-500">◢</div>
                    <div className="w-36 border-r border-[#363636] text-center py-0.5">A (بند النفقة)</div>
                    <div className="w-20 border-r border-[#363636] text-center py-0.5">B (الكمية)</div>
                    <div className="w-24 border-r border-[#363636] text-center py-0.5">C (السعر)</div>
                    <div className="w-28 border-r border-[#363636] text-center py-0.5 bg-[#163826] text-[#4ADE80]">D (التكلفة)</div>
                    <div className="w-20 text-center py-0.5">E (النسبة)</div>

                    {/* Pin 5: Column Headers */}
                    <button
                      type="button"
                      onClick={() => handleSelectPin(5)}
                      title="⑤ عناوين الأعمدة (A, B, C...)"
                      className="absolute left-44 -bottom-2 z-20 w-6 h-6 rounded-full bg-[#107C41] text-white font-bold text-xs flex items-center justify-center ring-2 ring-white shadow-md hover:scale-110 transition-transform cursor-pointer"
                    >
                      5
                    </button>
                  </div>

                  {/* Sample Rows */}
                  <div className="divide-y divide-slate-200">
                    <div className="flex items-center">
                      <div className="w-8 bg-[#1E1E1E] text-slate-300 text-center py-0.5 font-mono text-[9px] border-r border-[#363636]">1</div>
                      <div className="flex-1 px-2 py-0.5 font-bold text-[#14532D] bg-[#E7F3EC]">
                        ميزانية المؤسسة — جدول النفقات التقديري
                      </div>
                    </div>
                    <div className="flex items-center">
                      <div className="w-8 bg-[#1E1E1E] text-slate-300 text-center py-0.5 font-mono text-[9px] border-r border-[#363636]">4</div>
                      <div className="w-36 px-2 py-0.5 border-r border-slate-200 text-slate-800">الإطعام</div>
                      <div className="w-20 px-2 py-0.5 border-r border-slate-200 text-right font-mono">10</div>
                      <div className="w-24 px-2 py-0.5 border-r border-slate-200 text-right font-mono">15 000 دج</div>
                      <div className="w-28 px-2 py-0.5 border-r border-slate-200 text-right font-mono">150 000 دج</div>
                      <div className="w-20 px-2 py-0.5 text-right font-mono text-slate-600">15,0 %</div>
                    </div>
                    <div className="relative flex items-center bg-[#F8FAFC]">
                      <div className="relative w-8 bg-[#1E1E1E] text-slate-300 text-center py-0.5 font-mono text-[9px] border-r border-[#363636]">
                        10
                        {/* Pin 6: Row Headers */}
                        <button
                          type="button"
                          onClick={() => handleSelectPin(6)}
                          title="⑥ عناوين الصفوف (1, 2, 3...)"
                          className="absolute -left-2 top-0 z-20 w-5 h-5 rounded-full bg-[#107C41] text-white font-bold text-[10px] flex items-center justify-center ring-2 ring-white shadow-md hover:scale-110 transition-transform cursor-pointer"
                        >
                          6
                        </button>
                      </div>
                      <div className="w-36 px-2 py-0.5 border-r border-slate-200 font-bold text-slate-900">المجموع العام</div>
                      <div className="w-20 px-2 py-0.5 border-r border-slate-200" />
                      <div className="w-24 px-2 py-0.5 border-r border-slate-200" />
                      {/* Active Cell D10 */}
                      <div className="relative w-28 px-2 py-0.5 border-r border-slate-200 text-right font-mono font-bold bg-[#E7F3EC] text-[#14532D] ring-2 ring-inset ring-[#107C41]">
                        1 000 000 دج
                        {/* Fill handle square */}
                        <span className="absolute -bottom-1 -right-1 w-2 h-2 bg-[#107C41] border border-white" />
                        {/* Pin 7: Active Cell */}
                        <button
                          type="button"
                          onClick={() => handleSelectPin(7)}
                          title="⑦ الخلية النشطة ومقبض التعبئة"
                          className="absolute left-1/2 -top-2.5 z-20 w-6 h-6 rounded-full bg-[#15803D] text-white font-bold text-xs flex items-center justify-center ring-2 ring-white shadow-md hover:scale-110 transition-transform cursor-pointer"
                        >
                          7
                        </button>
                      </div>
                      <div className="w-20 px-2 py-0.5 text-right font-mono font-bold text-slate-900">100,0 %</div>
                    </div>
                  </div>
                </div>

                {/* 8. Sheet Tab Bar */}
                <div className="relative flex items-center justify-between px-3 py-1 bg-[#1A1A1A] border-t border-[#2E2E2E] text-slate-300">
                  <div className="flex items-center gap-1.5">
                    <span className="text-slate-500">◀ ▶</span>
                    <span className="bg-[#262626] text-slate-300 text-[10px] px-2.5 py-0.5 rounded-b">Notes de classe</span>
                    <span className="bg-white text-[#107C41] font-bold text-[10px] px-2.5 py-0.5 rounded-b border-b-2 border-[#107C41]">
                      ميزانية المؤسسة
                    </span>
                    <span className="text-[#4ADE80] font-bold px-1">+</span>

                    {/* Pin 8: Sheet Tabs */}
                    <button
                      type="button"
                      onClick={() => handleSelectPin(8)}
                      title="⑧ أوراق العمل (Feuilles)"
                      className="absolute left-28 -top-2 z-20 w-6 h-6 rounded-full bg-[#107C41] text-white font-bold text-xs flex items-center justify-center ring-2 ring-white shadow-md hover:scale-110 transition-transform cursor-pointer"
                    >
                      8
                    </button>
                  </div>
                </div>

                {/* 9 & 10. Status Bar */}
                <div className="relative flex items-center justify-between px-3 py-1 bg-[#0F0F0F] border-t border-[#262626] text-slate-400 text-[9.5px]">
                  <div className="flex items-center gap-2">
                    <span className="text-[#4ADE80] font-semibold">Prêt</span>
                    <span>Accessibilité: vérifiée</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-slate-200">
                      Moyenne : 166 666,67 دج &nbsp;|&nbsp; Somme : 1 000 000 دج
                    </span>
                    <span className="text-slate-300 font-bold">100 % ➖ ➕</span>

                    {/* Pin 9: Status Bar Stats */}
                    <button
                      type="button"
                      onClick={() => handleSelectPin(9)}
                      title="⑨ شريط الحالة والإحصاء الفوري"
                      className="absolute right-36 -top-2.5 z-20 w-6 h-6 rounded-full bg-[#107C41] text-white font-bold text-xs flex items-center justify-center ring-2 ring-white shadow-md hover:scale-110 transition-transform cursor-pointer"
                    >
                      9
                    </button>

                    {/* Pin 10: Zoom and Views */}
                    <button
                      type="button"
                      onClick={() => handleSelectPin(10)}
                      title="⑩ أنماط العرض والتكبير"
                      className="absolute right-2 -top-2.5 z-20 w-6 h-6 rounded-full bg-[#D97706] text-white font-bold text-xs flex items-center justify-center ring-2 ring-white shadow-md hover:scale-110 transition-transform cursor-pointer"
                    >
                      10
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <p className="text-center text-xs text-slate-500 pt-1">
              💡 يمكنك النقر على أي دائرة مرقّمة في المخطط أعلاه للانتقال المباشر لشرحها بالأسفل
            </p>
          </div>

          {/* Numbered Detailed Lesson Cards (1 to 12) */}
          <div className="space-y-4 pt-2">
            <div className="flex items-center justify-between border-b border-slate-200 pb-2">
              <h3 className="text-sm sm:text-base font-bold text-slate-900 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#107C41]" aria-hidden="true" />
                <span>الشرح المنهجي لعناصر واجهة إكسل (من ① إلى ⑫)</span>
              </h3>
              <span className="text-xs text-slate-500">12 عنصراً أساسياً</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 sm:gap-4">
              {LESSON_ITEMS.map((item) => {
                const isSelected = selectedPin === item.number;
                return (
                  <div
                    key={item.number}
                    id={`lesson-item-${item.number}`}
                    className={`rounded-lg border p-3.5 sm:p-4 space-y-2.5 transition-all ${
                      isSelected
                        ? 'border-[#107C41] bg-[#E7F3EC]/30 ring-2 ring-[#107C41]/30 shadow-sm'
                        : 'border-slate-200 bg-white hover:border-slate-300'
                    }`}
                  >
                    {/* Header */}
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span className="w-7 h-7 rounded-full bg-[#107C41] text-white font-bold text-sm flex items-center justify-center shrink-0 shadow-2xs">
                          {item.number}
                        </span>
                        <div>
                          <h4 className="text-xs sm:text-sm font-bold text-slate-900 leading-snug">
                            {item.arabicName}
                          </h4>
                          <span
                            dir="ltr"
                            className="text-[11px] font-mono text-[#14532D] font-semibold bg-[#E7F3EC] px-1.5 py-0.2 rounded inline-block mt-0.5"
                          >
                            {item.frenchName}
                          </span>
                        </div>
                      </div>

                      <span className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 border border-slate-200 shrink-0">
                        {item.category}
                      </span>
                    </div>

                    {/* Description */}
                    <p className="text-xs text-slate-700 leading-relaxed">
                      {item.description}
                    </p>

                    {/* How to use */}
                    <div className="text-[11px] text-slate-600 bg-slate-50 rounded p-2 border border-slate-100 leading-relaxed">
                      <span className="font-semibold text-slate-800">طريقة الاستخدام: </span>
                      {item.howToUse}
                    </div>

                    {/* Example */}
                    <div className="text-[11px] text-[#14532D] bg-[#F0FDF4] rounded p-2 border border-[#BBF7D0] leading-relaxed">
                      <span className="font-semibold">مثال في القسم: </span>
                      {item.example}
                    </div>

                    {item.shortcut && (
                      <div className="flex items-center gap-1.5 text-[10px] text-slate-500 pt-0.5">
                        <span>اختصار لوحة المفاتيح:</span>
                        <kbd
                          dir="ltr"
                          className="font-mono font-semibold px-1.5 py-0.5 bg-slate-100 border border-slate-300 rounded text-slate-800"
                        >
                          {item.shortcut}
                        </kbd>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Student Golden Rules Checklist */}
          <div className="rounded-lg border border-[#107C41]/30 bg-[#F8FAFC] p-4 sm:p-5 space-y-3">
            <h3 className="text-xs sm:text-sm font-bold text-slate-900 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#107C41]" aria-hidden="true" />
              <span>القواعد الذهبية التي يجب أن يتذكرها التلميذ دائماً 🌟</span>
            </h3>
            <ul className="text-xs sm:text-sm text-slate-700 space-y-2 list-none pr-1">
              <li className="flex items-start gap-2">
                <span className="text-[#107C41] font-bold">1.</span>
                <span>
                  <strong>كل صيغة تبدأ بعلامة (=):</strong> بدون كتابة علامة يساوي (=) في البداية، سيعتبر إكسل ما تكتبه مجرد نص عادي ولن يُجري أي حسابات.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#107C41] font-bold">2.</span>
                <span>
                  <strong>التقاطع يصنع العنوان:</strong> عنوان أي خلية هو حرف العمود متبوعاً برقم الصف (مثل <code className="text-[#107C41] font-bold">B4</code> أو <code className="text-[#107C41] font-bold">D10</code>).
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#107C41] font-bold">3.</span>
                <span>
                  <strong>مقبض التعبئة يوفر وقتك:</strong> اسحب المربع الأخضر في زاوية الخلية لتكرار العمليات بدلاً من إعادة كتابة الدوال صفاً بعد صف.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#107C41] font-bold">4.</span>
                <span>
                  <strong>شريط الصيغة هو كاشف الأسرار:</strong> إذا أردت معرفة كيف حُسب الرقم في الجدول، انظر مباشرة إلى شريط الصيغة <code className="text-[#107C41] font-bold">fx</code>.
                </span>
              </li>
            </ul>
          </div>

          {/* Footer note */}
          <div className="text-center pt-2 pb-1 text-xs text-slate-500 border-t border-slate-200">
            تم إعداد هذه البطاقة التعليمية التفاعلية لمساعدة طلبتنا الأعزاء على احتراف برنامج Microsoft Excel بكل سهولة وتفوق 🎓❤️🇩🇿
          </div>
        </div>
      </div>
    </div>
  );
}
