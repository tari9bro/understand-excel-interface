import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Compass,
  HelpCircle,
  Keyboard,
  RotateCcw,
  Search,
  Sparkles,
  Volume2,
  VolumeX,
  X,
  XCircle,
} from 'lucide-react';
import { EXCEL_CONTROLS } from '../data/excelCatalog';
import { ExcelControlDoc, StudyQuestion } from '../types/excel';
import {
  computeExplorationProgress,
  getControlById,
  getDefaultStudyQuestions,
  getRelatedControls,
  getSubmenuControls,
  searchControls,
} from '../utils/catalogHelpers';
import { VisualDiagram } from './VisualDiagram';

export type InspectorMode = 'inspect' | 'study';

const MOTIVATIONAL_PRAISES = [
  '👏 رائع جداً يا بطل! تم استيعاب هذه المهارة بنجاح 🌟',
  '🚀 خطوة عملاقة نحو احتراف إكسل! أنت تستحق التصفيق 👏✨',
  '💡 تبارك الله على ذكائك وإصرارك! أنت فخر أستاذك 🎯',
  '⭐ ممتاز! استمر في استكشاف باقي الأدوات بإتقان 🌿',
  '🎉 إنجاز مبهر! هكذا يتعلم المتميزون والعلماء 💫',
  '🏆 أحسنت صنعاً! كل أداة تفهمها تقربك من العلامة الكاملة 🎓',
];

interface InspectorPanelProps {
  selectedControlId: string;
  exploredIds: string[];
  understoodIds: string[];
  soundMuted: boolean;
  onToggleSound: () => void;
  onMarkUnderstood: (controlId: string) => void;
  mode: InspectorMode;
  onChangeMode: (mode: InspectorMode) => void;
  onSelectControl: (controlId: string) => void;
  searchInputRef: React.RefObject<HTMLInputElement | null>;
  studyQuestions?: StudyQuestion[];
  activeQuestionIndex: number;
  studyFeedback: {
    status: 'idle' | 'correct' | 'wrong';
    clickedName?: string;
    targetName?: string;
  };
  studyScore: number;
  onNextQuestion: () => void;
  onResetStudy: () => void;
  onShowHintTarget: (question: StudyQuestion) => void;
  onOpenLessonModal?: () => void;
}

export function InspectorPanel({
  selectedControlId,
  exploredIds,
  understoodIds,
  soundMuted,
  onToggleSound,
  onMarkUnderstood,
  mode,
  onChangeMode,
  onSelectControl,
  searchInputRef,
  studyQuestions = getDefaultStudyQuestions(),
  activeQuestionIndex,
  studyFeedback,
  studyScore,
  onNextQuestion,
  onResetStudy,
  onShowHintTarget,
  onOpenLessonModal,
}: InspectorPanelProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [showHint, setShowHint] = useState(false);
  const [applauseJustTriggered, setApplauseJustTriggered] = useState(false);
  const [praiseIndex, setPraiseIndex] = useState(0);

  useEffect(() => {
    setApplauseJustTriggered(false);
  }, [selectedControlId]);

  useEffect(() => {
    if (!applauseJustTriggered) return;
    const timer = window.setTimeout(() => setApplauseJustTriggered(false), 2400);
    return () => window.clearTimeout(timer);
  }, [applauseJustTriggered]);

  const isUnderstood = understoodIds.includes(selectedControlId);

  const selectedControl: ExcelControlDoc =
    getControlById(selectedControlId) ?? EXCEL_CONTROLS[0];

  const relatedControls = useMemo(
    () => getRelatedControls(selectedControl),
    [selectedControl],
  );

  const submenuControls = useMemo(
    () => getSubmenuControls(selectedControl),
    [selectedControl],
  );

  const searchResults = useMemo(
    () => searchControls(searchQuery),
    [searchQuery],
  );

  const progress = useMemo(
    () => computeExplorationProgress(exploredIds, EXCEL_CONTROLS.length),
    [exploredIds],
  );

  const currentQuestion = studyQuestions[activeQuestionIndex];
  const isStudyComplete = activeQuestionIndex >= studyQuestions.length;

  return (
    <aside
      dir="rtl"
      aria-label="دليل شرح أدوات إكسل"
      className="font-arabic w-full lg:w-[350px] xl:w-[375px] shrink-0 bg-white border-t lg:border-t-0 lg:border-l border-slate-200 flex flex-col min-h-0"
    >
      {/* Panel Top Header & Mode Switcher */}
      <div className="px-4 pt-3 pb-3 border-b border-slate-200 bg-[#F8FAFC]">
        <div className="flex items-center justify-between gap-2 mb-2.5">
          <div className="min-w-0">
            <h2 className="text-sm font-semibold text-slate-900">
              دليل إكسل
            </h2>
            <p className="text-xs text-slate-500 tabular-nums">
              تم استكشاف {progress.explored} من {progress.total} أداة
            </p>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={onToggleSound}
              aria-label={soundMuted ? 'تفعيل الأصوات التفاعلية' : 'كتم الأصوات التفاعلية'}
              aria-pressed={soundMuted}
              title={soundMuted ? 'تفعيل الصوت' : 'كتم الصوت'}
              className={`p-1.5 rounded-md border transition-colors cursor-pointer ${
                soundMuted
                  ? 'bg-slate-100 border-slate-300 text-slate-500 hover:text-slate-800'
                  : 'bg-white border-slate-200 text-[#107C41] hover:bg-[#E7F3EC]'
              }`}
            >
              {soundMuted ? (
                <VolumeX className="w-3.5 h-3.5" aria-hidden="true" />
              ) : (
                <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
              )}
            </button>

            {/* Clean segmented control (استكشاف | اختبار الفهم) */}
            <div
              role="group"
              aria-label="وضع التعلم"
              className="flex items-center p-0.5 bg-slate-200/80 rounded-md shrink-0"
            >
              <button
                type="button"
                onClick={() => onChangeMode('inspect')}
                aria-pressed={mode === 'inspect'}
                className={`px-2.5 py-1 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  mode === 'inspect'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                استكشاف
              </button>
              <button
                type="button"
                onClick={() => onChangeMode('study')}
                aria-pressed={mode === 'study'}
                className={`px-2.5 py-1 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  mode === 'study'
                    ? 'bg-white text-[#107C41] shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                اختبار الفهم
              </button>
            </div>
          </div>
        </div>

        {/* Search across all Excel buttons & menus in Arabic or French */}
        {mode === 'inspect' && (
          <div className="relative">
            <Search
              className="w-3.5 h-3.5 text-slate-400 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <label htmlFor="excel-tool-search" className="sr-only">
              ابحث عن زر أو قائمة أو اختصار في إكسل
            </label>
            <input
              ref={searchInputRef}
              id="excel-tool-search"
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="ابحث بالعربية أو الفرنسية (مثال: تجميد، Fusionner)..."
              className="w-full pr-8 pl-8 py-1.5 text-xs bg-white border border-slate-300 rounded-md text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-[#107C41] focus:ring-2 focus:ring-[#107C41]/20"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="مسح البحث"
                className="absolute left-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 cursor-pointer"
              >
                <X className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            )}
          </div>
        )}
      </div>

      {/* Main Inspector Body */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {/* Teacher Motivational Banner with emojis */}
        <div className="bg-gradient-to-r from-[#E7F3EC] to-[#F0FDF4] border border-[#107C41]/30 rounded-lg p-3 text-xs text-slate-700 space-y-1.5 shadow-2xs">
          <div className="flex items-center justify-between">
            <span className="font-bold text-[#14532D] flex items-center gap-1.5 text-xs">
              <span>🎓</span>
              <span>رسالة الأستاذ لأبطالنا 🌟</span>
            </span>
            {onOpenLessonModal && (
              <button
                type="button"
                onClick={onOpenLessonModal}
                className="text-[11px] font-semibold text-[#107C41] hover:underline flex items-center gap-1 cursor-pointer bg-white/70 px-2 py-0.5 rounded border border-[#107C41]/20"
              >
                <span>درس الواجهة (PDF) 📄</span>
              </button>
            )}
          </div>
          <p className="text-[11.5px] leading-relaxed text-slate-700">
            «لا تخافوا من واجهة إكسل الكبيرة؛ كل زر تنقرون عليه هو مهارة جديدة تكتسبونها! جرّبوا بحرية، فالتجربة سر الإبداع والتفوق 🚀💪»
          </p>
          <div className="flex items-center gap-1.5 text-[10.5px] text-[#14532D] font-semibold pt-0.5 border-t border-[#107C41]/15">
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
            <span>يعمل 100% في المتصفح بالكامل بدون إنترنت (Offline PWA) ⚡</span>
          </div>
        </div>

        {mode === 'inspect' && searchQuery.trim().length > 0 ? (
          <div>
            <div className="text-xs text-slate-500 mb-2">
              {searchResults.length === 0
                ? `لم يتم العثور على أداة مطابقة لـ "${searchQuery}".`
                : `عدد النتائج المطابقة: ${searchResults.length}`}
            </div>

            {searchResults.length === 0 ? (
              <div className="border border-slate-200 rounded-md p-4 bg-slate-50 text-xs text-slate-600 leading-relaxed">
                جرّب البحث بكلمات من الدرس مثل{' '}
                <span className="font-semibold text-slate-800">تجميد</span> أو{' '}
                <span dir="ltr" className="font-mono font-medium text-slate-800">
                  Fusionner
                </span>{' '}
                أو{' '}
                <span dir="ltr" className="font-mono font-medium text-slate-800">
                  SOMME
                </span>{' '}
                أو{' '}
                <span dir="ltr" className="font-mono font-medium text-slate-800">
                  RECHERCHEV
                </span>
                .
              </div>
            ) : (
              <ul className="divide-y divide-slate-200 border border-slate-200 rounded-md overflow-hidden">
                {searchResults.slice(0, 14).map((item) => (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => {
                        onSelectControl(item.id);
                        setSearchQuery('');
                      }}
                      className="w-full text-right px-3 py-2.5 bg-white hover:bg-[#E7F3EC]/60 transition-colors cursor-pointer"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="min-w-0">
                          <span className="text-xs font-semibold text-slate-900">
                            {item.arabicName}
                          </span>
                          {!item.arabicName.includes(item.name) && (
                            <span
                              dir="ltr"
                              className="mr-1.5 font-mono text-[11px] text-slate-500 inline-block"
                            >
                              ({item.name})
                            </span>
                          )}
                        </div>
                        <ArrowLeft
                          className="w-3.5 h-3.5 text-slate-400 shrink-0"
                          aria-hidden="true"
                        />
                      </div>
                      <div className="text-[11px] text-[#107C41] mt-0.5">
                        {item.path}
                      </div>
                      <p className="text-[11px] text-slate-500 mt-1 line-clamp-2">
                        {item.summary}
                      </p>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        ) : mode === 'inspect' ? (
          <>
            {/* Selected Control Explanation */}
            <div>
              <div className="text-xs font-medium text-[#107C41] mb-1">
                {selectedControl.path}
              </div>
              <h3 className="text-lg font-semibold text-slate-900 leading-snug">
                {selectedControl.arabicName}
              </h3>
              <div className="mt-1 flex items-center gap-1.5 text-xs text-slate-500">
                <span>في الواجهة الفرنسية:</span>
                <span
                  dir="ltr"
                  className="font-mono font-semibold text-slate-800 bg-slate-100 border border-slate-200 rounded px-1.5 py-0.5"
                >
                  {selectedControl.name}
                </span>
              </div>

              {selectedControl.shortcut && (
                <div className="flex items-center gap-1.5 mt-2 text-xs text-slate-600">
                  <Keyboard className="w-3.5 h-3.5 text-slate-400 shrink-0" aria-hidden="true" />
                  <span>الاختصار:</span>
                  <kbd
                    dir="ltr"
                    className="font-mono text-xs font-semibold text-slate-900 bg-slate-100 border border-slate-300 rounded px-1.5 py-0.5"
                  >
                    {selectedControl.shortcut}
                  </kbd>
                </div>
              )}
            </div>

            <div className="border-t border-slate-200 pt-3 space-y-3">
              <div>
                <h4 className="text-xs font-semibold text-slate-700 mb-1 flex items-center gap-1.5">
                  <Compass className="w-3.5 h-3.5 text-[#107C41]" aria-hidden="true" />
                  <span>ما وظيفتها؟</span>
                </h4>
                <p className="text-sm text-slate-700 leading-relaxed">
                  {selectedControl.summary}
                </p>
              </div>

              <div>
                <h4 className="text-xs font-semibold text-slate-700 mb-1">
                  كيف يتعامل معها إكسل؟
                </h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {selectedControl.howItWorks}
                </p>
              </div>

              <div className="border border-slate-200 rounded-md bg-slate-50 p-3">
                <h4 className="text-xs font-semibold text-slate-800 mb-1 flex items-center gap-1.5">
                  <BookOpen className="w-3.5 h-3.5 text-[#107C41]" aria-hidden="true" />
                  <span>مثال تطبيقي في الفصل</span>
                </h4>
                <p className="text-xs text-slate-700 leading-relaxed">
                  {selectedControl.classroomExample}
                </p>
              </div>

              {selectedControl.visualDiagram && (
                <VisualDiagram type={selectedControl.visualDiagram} />
              )}

              {/* "فهمت" Applause Confirmation Button below the explanation */}
              <div className="pt-1">
                <button
                  type="button"
                  onClick={() => {
                    setApplauseJustTriggered(true);
                    setPraiseIndex((prev) => (prev + 1) % MOTIVATIONAL_PRAISES.length);
                    onMarkUnderstood(selectedControl.id);
                  }}
                  aria-pressed={isUnderstood}
                  className={`w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold transition-all cursor-pointer shadow-xs ${
                    applauseJustTriggered
                      ? 'bg-[#15803D] text-white ring-2 ring-[#107C41]/40 scale-[1.01]'
                      : isUnderstood
                        ? 'bg-[#E7F3EC] text-[#14532D] border border-[#107C41]/40 hover:bg-[#d7ecdf]'
                        : 'bg-[#107C41] text-white hover:bg-[#0c5e31]'
                  }`}
                >
                  {applauseJustTriggered ? (
                    <Sparkles className="w-4 h-4 shrink-0" aria-hidden="true" />
                  ) : (
                    <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                  )}
                  <span>فهمت</span>
                </button>
                {applauseJustTriggered ? (
                  <p
                    role="status"
                    aria-live="polite"
                    className="mt-1.5 text-center text-xs font-semibold text-[#107C41] animate-bounce"
                  >
                    {MOTIVATIONAL_PRAISES[praiseIndex]}
                  </p>
                ) : isUnderstood ? (
                  <p className="mt-1.5 text-center text-[11px] text-[#107C41]">
                    تم تسجيل فهم هذه الأداة بنجاح 🌟 — انقر مجدداً لإعادة التصفيق 👏
                  </p>
                ) : null}
              </div>

              {/* Submenu options inside this button */}
              {submenuControls.length > 0 && (
                <div className="border-t border-slate-200 pt-3">
                  <h4 className="text-xs font-semibold text-slate-700 mb-2">
                    خيارات داخل هذه القائمة
                  </h4>
                  <div className="space-y-1.5">
                    {submenuControls.map((sub) => (
                      <button
                        key={sub.id}
                        type="button"
                        onClick={() => onSelectControl(sub.id)}
                        className="w-full text-right px-2.5 py-2 rounded border border-slate-200 bg-white hover:border-[#107C41] hover:bg-[#E7F3EC]/40 transition-colors cursor-pointer flex items-center justify-between gap-2"
                      >
                        <div className="min-w-0 flex-1">
                          <div className="text-xs font-medium text-slate-900 leading-snug">
                            {sub.arabicName}
                          </div>
                          {!sub.arabicName.includes(sub.name) && (
                            <div
                              dir="ltr"
                              className="text-[11px] font-mono text-[#107C41] text-right truncate mt-0.5"
                            >
                              {sub.name}
                            </div>
                          )}
                          <div className="text-[11px] text-slate-500 line-clamp-1 mt-0.5">
                            {sub.summary}
                          </div>
                        </div>
                        <ArrowLeft
                          className="w-3.5 h-3.5 text-slate-400 shrink-0"
                          aria-hidden="true"
                        />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Parent menu link if viewing a submenu item */}
              {selectedControl.parentId && getControlById(selectedControl.parentId) && (() => {
                const parentCtrl = getControlById(selectedControl.parentId)!;
                return (
                  <div className="border-t border-slate-200 pt-3">
                    <button
                      type="button"
                      onClick={() => onSelectControl(selectedControl.parentId!)}
                      className="inline-flex items-center gap-1 text-xs font-medium text-[#107C41] hover:underline cursor-pointer"
                    >
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>
                        العودة إلى {parentCtrl.arabicName}
                        {!parentCtrl.arabicName.includes(parentCtrl.name) && (
                          <>
                            {' '}(<span dir="ltr" className="font-mono">{parentCtrl.name}</span>)
                          </>
                        )}
                      </span>
                    </button>
                  </div>
                );
              })()}

              {/* Related Excel Controls */}
              {relatedControls.length > 0 && (
                <div className="border-t border-slate-200 pt-3">
                  <h4 className="text-xs font-semibold text-slate-700 mb-2">
                    أدوات مرتبطة للاستكشاف
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {relatedControls.map((rel) => (
                      <button
                        key={rel.id}
                        type="button"
                        onClick={() => onSelectControl(rel.id)}
                        className="px-2.5 py-1 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-[#E7F3EC] hover:text-[#107C41] border border-slate-200 rounded transition-colors cursor-pointer"
                      >
                        {rel.arabicName}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </>
        ) : (
          /* STUDY CHECK MODE */
          <div className="space-y-4">
            {isStudyComplete ? (
              <div className="border border-slate-200 rounded-md bg-slate-50 p-5 text-center space-y-3">
                <CheckCircle2 className="w-8 h-8 text-[#107C41] mx-auto" aria-hidden="true" />
                <h3 className="text-base font-semibold text-slate-900">
                  اكتمل اختبار الفهم
                </h3>
                <p className="text-xs text-slate-600 tabular-nums">
                  تمكنت من تحديد {studyScore} من أصل {studyQuestions.length} أداة بنجاح مباشرة على واجهة إكسل الفرنسية.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setShowHint(false);
                    onResetStudy();
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#107C41] hover:bg-[#0c5e31] rounded-md transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>إعادة التمرين</span>
                </button>
              </div>
            ) : (
              <>
                <div className="flex items-center justify-between text-xs text-slate-500 tabular-nums">
                  <span>
                    السؤال {activeQuestionIndex + 1} من {studyQuestions.length}
                  </span>
                  <span>
                    الإجابات الصحيحة: {studyScore}
                  </span>
                </div>

                <div className="border border-slate-200 rounded-md bg-slate-50 p-4 space-y-3">
                  <p className="text-sm font-medium text-slate-900 leading-relaxed">
                    {currentQuestion.prompt}
                  </p>
                  <p className="text-xs text-slate-500">
                    انقر على الزر المناسب داخل واجهة إكسل الفرنسية للإجابة.
                  </p>

                  <div className="flex items-center gap-3 pt-1">
                    <button
                      type="button"
                      onClick={() => setShowHint((prev) => !prev)}
                      className="inline-flex items-center gap-1 text-xs font-medium text-slate-600 hover:text-slate-900 cursor-pointer"
                    >
                      <HelpCircle className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{showHint ? 'إخفاء التلميح' : 'إظهار التلميح'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => onShowHintTarget(currentQuestion)}
                      className="text-xs font-medium text-[#107C41] hover:underline cursor-pointer"
                    >
                      كشف الإجابة وشرحها
                    </button>
                  </div>

                  {showHint && (
                    <div className="text-xs text-slate-700 bg-white border border-slate-200 rounded p-2.5 leading-relaxed">
                      {currentQuestion.hint}
                    </div>
                  )}
                </div>

                {studyFeedback.status === 'correct' && (
                  <div className="border border-[#107C41]/30 bg-[#E7F3EC] rounded-md p-3.5 space-y-2">
                    <div className="flex items-center gap-2 text-xs font-semibold text-[#14532D]">
                      <CheckCircle2 className="w-4 h-4 text-[#107C41] shrink-0" aria-hidden="true" />
                      <span>🎉 رائع جداً يا بطل! إجابة صحيحة 🌟 ({studyFeedback.targetName})</span>
                    </div>
                    <p className="text-xs text-slate-700 leading-relaxed">
                      {getControlById(currentQuestion.targetControlId)?.summary}
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setShowHint(false);
                        onNextQuestion();
                      }}
                      className="px-3.5 py-1.5 text-xs font-semibold text-white bg-[#107C41] hover:bg-[#0c5e31] rounded transition-colors cursor-pointer inline-flex items-center gap-1.5"
                    >
                      <span>السؤال التالي 🚀</span>
                    </button>
                  </div>
                )}

                {studyFeedback.status === 'wrong' && (
                  <div className="border border-amber-300 bg-amber-50 rounded-md p-3.5 space-y-1.5">
                    <div className="flex items-center gap-2 text-xs font-semibold text-amber-900">
                      <XCircle className="w-4 h-4 text-amber-600 shrink-0" aria-hidden="true" />
                      <span>قمت بالنقر على: {studyFeedback.clickedName} — لا بأس يا بطل، حاول مجدداً! 💡</span>
                    </div>
                    <p className="text-xs text-amber-900/80 leading-relaxed">
                      {getControlById(selectedControlId)?.summary} جرّب قراءة التلميح أو ابحث في تبويب آخر! ✨
                    </p>
                  </div>
                )}
              </>
            )}
          </div>
        )}
      </div>
    </aside>
  );
}
