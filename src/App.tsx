import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { FileBackstage } from './components/FileBackstage';
import { FormulaBar } from './components/FormulaBar';
import { InspectorMode, InspectorPanel } from './components/InspectorPanel';
import { OfflineIndicator } from './components/OfflineIndicator';
import { PdfLessonModal } from './components/PdfLessonModal';
import { Ribbon } from './components/Ribbon';
import { SpreadsheetGrid } from './components/SpreadsheetGrid';
import { StatusBar } from './components/StatusBar';
import { TitleBar } from './components/TitleBar';
import { SAMPLE_SHEETS } from './data/sampleWorkbook';
import { RibbonTabId, StudyQuestion } from './types/excel';
import {
  evaluateStudyAttempt,
  getControlById,
  getDefaultStudyQuestions,
  resolveRibbonTabForControl,
} from './utils/catalogHelpers';
import {
  isSoundMuted,
  playApplauseSound,
  playClickSound,
  setSoundMuted,
} from './utils/soundEffects';

const STORAGE_KEY = 'excel_explorer_visited_v1';
const UNDERSTOOD_STORAGE_KEY = 'excel_explorer_understood_v1';

export default function App() {
  const [activeTab, setActiveTab] = useState<RibbonTabId>('home');
  const [backstageOpen, setBackstageOpen] = useState(false);
  const [selectedControlId, setSelectedControlId] = useState<string>('tab-home');

  const [activeSheetId, setActiveSheetId] = useState<string>(SAMPLE_SHEETS[0].id);
  const [activeCellRef, setActiveCellRef] = useState<string>(
    SAMPLE_SHEETS[0].defaultSelectedCell,
  );

  const [exploredIds, setExploredIds] = useState<string[]>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          return Array.from(new Set(['tab-home', ...parsed]));
        }
      }
    } catch {
      // Ignore storage errors
    }
    return ['tab-home'];
  });

  const [understoodIds, setUnderstoodIds] = useState<string[]>(() => {
    try {
      const saved = window.localStorage.getItem(UNDERSTOOD_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          return parsed;
        }
      }
    } catch {
      // Ignore storage errors
    }
    return [];
  });

  const [muted, setMuted] = useState<boolean>(() => isSoundMuted());

  const [mode, setMode] = useState<InspectorMode>('inspect');
  const studyQuestions = useMemo(() => getDefaultStudyQuestions(), []);
  const [activeQuestionIndex, setActiveQuestionIndex] = useState(0);
  const [studyScore, setStudyScore] = useState(0);
  const [scoredQuestionIds, setScoredQuestionIds] = useState<string[]>([]);
  const [studyFeedback, setStudyFeedback] = useState<{
    status: 'idle' | 'correct' | 'wrong';
    clickedName?: string;
    targetName?: string;
  }>({ status: 'idle' });

  const searchInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(exploredIds));
    } catch {
      // Ignore storage errors
    }
  }, [exploredIds]);

  useEffect(() => {
    try {
      window.localStorage.setItem(UNDERSTOOD_STORAGE_KEY, JSON.stringify(understoodIds));
    } catch {
      // Ignore storage errors
    }
  }, [understoodIds]);

  const activeSheet = useMemo(
    () => SAMPLE_SHEETS.find((s) => s.id === activeSheetId) ?? SAMPLE_SHEETS[0],
    [activeSheetId],
  );

  const formulaDisplay = useMemo(() => {
    const cell = activeSheet.cells[activeCellRef];
    if (!cell) return '';
    return cell.formula ?? cell.value;
  }, [activeSheet, activeCellRef]);

  const markExplored = useCallback((controlId: string) => {
    setExploredIds((prev) =>
      prev.includes(controlId) ? prev : [...prev, controlId],
    );
  }, []);

  const handleInspectControl = useCallback(
    (controlId: string) => {
      if (controlId.startsWith('ws-')) {
        playClickSound('cell');
      } else if (controlId.startsWith('sub-') || controlId.startsWith('file-')) {
        playClickSound('menu');
      } else if (controlId.startsWith('tab-')) {
        playClickSound('tab');
      } else {
        playClickSound('button');
      }

      setSelectedControlId(controlId);
      markExplored(controlId);

      if (mode === 'study' && activeQuestionIndex < studyQuestions.length) {
        const currentQuestion = studyQuestions[activeQuestionIndex];
        const result = evaluateStudyAttempt(currentQuestion, controlId);
        const formatLabel = (ctrl?: { arabicName: string; name: string }) => {
          if (!ctrl) return undefined;
          return ctrl.arabicName.includes(ctrl.name)
            ? ctrl.arabicName
            : `${ctrl.arabicName} (${ctrl.name})`;
        };
        const clickedLabel = formatLabel(result.clickedControl) ?? 'هذا العنصر';
        const targetLabel = formatLabel(result.targetControl);
        if (result.isCorrect) {
          setStudyFeedback({
            status: 'correct',
            clickedName: clickedLabel,
            targetName: targetLabel,
          });
          setScoredQuestionIds((prev) => {
            if (prev.includes(currentQuestion.id)) return prev;
            setStudyScore((s) => s + 1);
            return [...prev, currentQuestion.id];
          });
        } else {
          setStudyFeedback({
            status: 'wrong',
            clickedName: clickedLabel,
            targetName: targetLabel,
          });
        }
      }
    },
    [activeQuestionIndex, markExplored, mode, studyQuestions],
  );

  const handleSelectTab = useCallback(
    (tabId: RibbonTabId) => {
      playClickSound('tab');
      if (tabId === 'file') {
        setBackstageOpen(true);
        setSelectedControlId('tab-file');
        markExplored('tab-file');
        return;
      }

      setBackstageOpen(false);
      setActiveTab(tabId);
      const tabControlId = `tab-${tabId}`;
      setSelectedControlId(tabControlId);
      markExplored(tabControlId);
    },
    [markExplored],
  );

  const handleSelectFromInspector = useCallback(
    (controlId: string) => {
      playClickSound('menu');
      const ctrl = getControlById(controlId);
      if (ctrl) {
        const targetTab = resolveRibbonTabForControl(ctrl);
        if (targetTab === 'file') {
          setBackstageOpen(true);
        } else if (targetTab) {
          setBackstageOpen(false);
          setActiveTab(targetTab);
        } else {
          setBackstageOpen(false);
        }
      }
      setSelectedControlId(controlId);
      markExplored(controlId);
    },
    [markExplored],
  );

  const handleSelectCell = useCallback(
    (cellRef: string, controlId: string) => {
      setActiveCellRef(cellRef);
      handleInspectControl(controlId);
    },
    [handleInspectControl],
  );

  const handleSelectSheet = useCallback(
    (sheetId: string) => {
      const next = SAMPLE_SHEETS.find((s) => s.id === sheetId);
      if (next) {
        setActiveSheetId(next.id);
        setActiveCellRef(next.defaultSelectedCell);
      }
      handleInspectControl('ws-sheet-tab');
    },
    [handleInspectControl],
  );

  const handleFocusSearch = useCallback(() => {
    setMode('inspect');
    setTimeout(() => {
      searchInputRef.current?.focus();
    }, 30);
  }, []);

  const handleNextQuestion = useCallback(() => {
    playClickSound('button');
    setActiveQuestionIndex((idx) => idx + 1);
    setStudyFeedback({ status: 'idle' });
  }, []);

  const handleResetStudy = useCallback(() => {
    playClickSound('button');
    setActiveQuestionIndex(0);
    setStudyScore(0);
    setScoredQuestionIds([]);
    setStudyFeedback({ status: 'idle' });
  }, []);

  const handleShowHintTarget = useCallback(
    (question: StudyQuestion) => {
      handleSelectFromInspector(question.targetControlId);
      const targetCtrl = getControlById(question.targetControlId);
      const label = targetCtrl
        ? targetCtrl.arabicName.includes(targetCtrl.name)
          ? targetCtrl.arabicName
          : `${targetCtrl.arabicName} (${targetCtrl.name})`
        : undefined;
      setStudyFeedback({
        status: 'correct',
        clickedName: label,
        targetName: label,
      });
    },
    [handleSelectFromInspector],
  );

  const handleMarkUnderstood = useCallback((controlId: string) => {
    playApplauseSound();
    setUnderstoodIds((prev) =>
      prev.includes(controlId) ? prev : [...prev, controlId],
    );
  }, []);

  const handleToggleSound = useCallback(() => {
    setMuted((prev) => {
      const next = !prev;
      setSoundMuted(next);
      if (!next) {
        playClickSound('button');
      }
      return next;
    });
  }, []);

  const [isLessonModalOpen, setIsLessonModalOpen] = useState(false);

  // Silence unused state warning while keeping scoredQuestionIds cleanly tracked
  void scoredQuestionIds;

  return (
    <div className="min-h-screen lg:h-screen flex flex-col bg-[#F0F2F5] text-slate-900 overflow-x-hidden lg:overflow-hidden">
      {/* Main Split Workspace: Simulated French Excel Plus 2024 Window (LTR) + Arabic Educational Inspector (RTL) */}
      <main className="flex-1 flex flex-col lg:flex-row min-h-0">
        {/* Left Zone: Faithful French Microsoft Excel 2024 Black Theme Interface */}
        <section
          dir="ltr"
          aria-label="محاكي واجهة Microsoft Excel Plus 2024 بالفرنسية"
          className="flex-none lg:flex-1 min-w-0 flex flex-col h-[48vh] min-h-[340px] lg:h-auto lg:min-h-0 bg-[#0A0A0A]"
        >
          <TitleBar
            selectedControlId={selectedControlId}
            onInspectControl={handleInspectControl}
            onFocusSearch={handleFocusSearch}
            workbookTitle="Notes_Classe_Cours.xlsx"
            onOpenLessonModal={() => setIsLessonModalOpen(true)}
          />

          {!backstageOpen && (
            <Ribbon
              activeTab={activeTab}
              backstageOpen={backstageOpen}
              selectedControlId={selectedControlId}
              onSelectTab={handleSelectTab}
              onInspectControl={handleInspectControl}
            />
          )}

          {backstageOpen ? (
            <FileBackstage
              selectedControlId={selectedControlId}
              onInspectControl={handleInspectControl}
              onCloseBackstage={() => {
                playClickSound('button');
                setBackstageOpen(false);
                setSelectedControlId(`tab-${activeTab}`);
              }}
            />
          ) : (
            <>
              <FormulaBar
                activeCellRef={activeCellRef}
                formulaDisplay={formulaDisplay}
                selectedControlId={selectedControlId}
                onInspectControl={handleInspectControl}
              />

              <SpreadsheetGrid
                sheet={activeSheet}
                sheets={SAMPLE_SHEETS}
                activeCellRef={activeCellRef}
                selectedControlId={selectedControlId}
                onSelectCell={handleSelectCell}
                onSelectSheet={handleSelectSheet}
                onInspectControl={handleInspectControl}
              />

              <StatusBar
                selectedControlId={selectedControlId}
                onInspectControl={handleInspectControl}
                activeSheetName={activeSheet.name}
              />
            </>
          )}
        </section>

        {/* Right Zone: Concept Inspector & Study Check Deck */}
        <InspectorPanel
          selectedControlId={selectedControlId}
          exploredIds={exploredIds}
          understoodIds={understoodIds}
          soundMuted={muted}
          onToggleSound={handleToggleSound}
          onMarkUnderstood={handleMarkUnderstood}
          mode={mode}
          onChangeMode={(nextMode) => {
            playClickSound('tab');
            setMode(nextMode);
            setStudyFeedback({ status: 'idle' });
          }}
          onSelectControl={handleSelectFromInspector}
          searchInputRef={searchInputRef}
          studyQuestions={studyQuestions}
          activeQuestionIndex={activeQuestionIndex}
          studyFeedback={studyFeedback}
          studyScore={studyScore}
          onNextQuestion={handleNextQuestion}
          onResetStudy={handleResetStudy}
          onShowHintTarget={handleShowHintTarget}
          onOpenLessonModal={() => setIsLessonModalOpen(true)}
        />
      </main>

      {/* Printable Numbered Lesson Sheet Modal */}
      <PdfLessonModal
        isOpen={isLessonModalOpen}
        onClose={() => setIsLessonModalOpen(false)}
      />

      {/* Offline Status & Local Cache Connectivity Indicator */}
      <OfflineIndicator />
    </div>
  );
}
