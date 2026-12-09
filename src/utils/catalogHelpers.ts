import { EXCEL_CONTROLS, STUDY_QUESTIONS } from '../data/excelCatalog';
import { ExcelControlDoc, RibbonTabId, StudyQuestion } from '../types/excel';

const CONTROL_MAP: Map<string, ExcelControlDoc> = new Map(
  EXCEL_CONTROLS.map((ctrl) => [ctrl.id, ctrl]),
);

export function getControlById(id: string): ExcelControlDoc | undefined {
  return CONTROL_MAP.get(id);
}

export function getRelatedControls(control: ExcelControlDoc): ExcelControlDoc[] {
  if (!control.relatedIds || control.relatedIds.length === 0) {
    return [];
  }
  return control.relatedIds
    .map((id) => CONTROL_MAP.get(id))
    .filter((item): item is ExcelControlDoc => Boolean(item));
}

export function getSubmenuControls(control: ExcelControlDoc): ExcelControlDoc[] {
  if (!control.submenuIds || control.submenuIds.length === 0) {
    return [];
  }
  return control.submenuIds
    .map((id) => CONTROL_MAP.get(id))
    .filter((item): item is ExcelControlDoc => Boolean(item));
}

export function searchControls(
  query: string,
  controls: ExcelControlDoc[] = EXCEL_CONTROLS,
): ExcelControlDoc[] {
  const trimmed = query.trim().toLowerCase();
  if (!trimmed) {
    return [];
  }

  const scored = controls
    .map((ctrl) => {
      const name = ctrl.name.toLowerCase();
      const arabicName = ctrl.arabicName.toLowerCase();
      const path = ctrl.path.toLowerCase();
      const summary = ctrl.summary.toLowerCase();
      const example = ctrl.classroomExample.toLowerCase();
      const shortcut = (ctrl.shortcut ?? '').toLowerCase();

      let score = 0;
      if (name === trimmed || arabicName === trimmed) score += 100;
      else if (name.startsWith(trimmed) || arabicName.startsWith(trimmed)) score += 70;
      else if (name.includes(trimmed) || arabicName.includes(trimmed)) score += 50;

      if (path.includes(trimmed)) score += 25;
      if (shortcut.includes(trimmed)) score += 20;
      if (summary.includes(trimmed)) score += 15;
      if (example.includes(trimmed)) score += 10;

      return { ctrl, score };
    })
    .filter((entry) => entry.score > 0);

  scored.sort(
    (a, b) =>
      b.score - a.score || a.ctrl.arabicName.localeCompare(b.ctrl.arabicName, 'ar'),
  );
  return scored.map((entry) => entry.ctrl);
}

export function computeExplorationProgress(
  visitedIds: ReadonlySet<string> | readonly string[],
  totalCount: number = EXCEL_CONTROLS.length,
): { explored: number; total: number; percent: number } {
  const unique = new Set(visitedIds);
  let validExplored = 0;
  for (const id of unique) {
    if (CONTROL_MAP.has(id)) {
      validExplored += 1;
    }
  }
  const safeTotal = Math.max(totalCount, 1);
  const percent = Math.min(100, Math.round((validExplored / safeTotal) * 100));
  return {
    explored: validExplored,
    total: totalCount,
    percent,
  };
}

export function resolveRibbonTabForControl(
  control: ExcelControlDoc,
): RibbonTabId | null {
  if (
    control.tab === 'file' ||
    control.tab === 'home' ||
    control.tab === 'insert' ||
    control.tab === 'draw' ||
    control.tab === 'page-layout' ||
    control.tab === 'formulas' ||
    control.tab === 'data' ||
    control.tab === 'review' ||
    control.tab === 'view' ||
    control.tab === 'help'
  ) {
    return control.tab;
  }
  return null;
}

export interface QuizCheckResult {
  isCorrect: boolean;
  clickedControl: ExcelControlDoc | undefined;
  targetControl: ExcelControlDoc | undefined;
}

export function evaluateStudyAttempt(
  question: StudyQuestion,
  clickedControlId: string,
): QuizCheckResult {
  const clickedControl = CONTROL_MAP.get(clickedControlId);
  const targetControl = CONTROL_MAP.get(question.targetControlId);

  // Match either exact target control or one of its submenu children (e.g. Freeze Panes -> Freeze Top Row)
  const isChildOfTarget = Boolean(
    clickedControl?.parentId && clickedControl.parentId === question.targetControlId,
  );
  const isCorrect =
    clickedControlId === question.targetControlId || isChildOfTarget;

  return {
    isCorrect,
    clickedControl,
    targetControl,
  };
}

export function getDefaultStudyQuestions(): StudyQuestion[] {
  return STUDY_QUESTIONS;
}
