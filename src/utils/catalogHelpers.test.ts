import test from 'node:test';
import assert from 'node:assert/strict';
import { EXCEL_CONTROLS, RIBBON_TABS, STUDY_QUESTIONS } from '../data/excelCatalog';
import {
  computeExplorationProgress,
  evaluateStudyAttempt,
  getControlById,
  getRelatedControls,
  getSubmenuControls,
  resolveRibbonTabForControl,
  searchControls,
} from './catalogHelpers';

test('catalog integrity: unique IDs, non-empty French/Arabic labels, valid links and study targets', () => {
  const seenIds = new Set<string>();
  for (const ctrl of EXCEL_CONTROLS) {
    assert.equal(seenIds.has(ctrl.id), false, `Duplicate control id: ${ctrl.id}`);
    seenIds.add(ctrl.id);
    assert.ok(ctrl.name.trim().length > 0, `Empty French name on ${ctrl.id}`);
    assert.ok(ctrl.arabicName.trim().length > 0, `Empty Arabic name on ${ctrl.id}`);
    assert.ok(ctrl.summary.trim().length > 0, `Empty summary on ${ctrl.id}`);
    assert.ok(ctrl.classroomExample.trim().length > 0, `Empty classroomExample on ${ctrl.id}`);
  }

  for (const ctrl of EXCEL_CONTROLS) {
    for (const relId of ctrl.relatedIds ?? []) {
      assert.ok(getControlById(relId), `Missing relatedId "${relId}" referenced by "${ctrl.id}"`);
    }
    for (const subId of ctrl.submenuIds ?? []) {
      const sub = getControlById(subId);
      assert.ok(sub, `Missing submenuId "${subId}" referenced by "${ctrl.id}"`);
      assert.equal(sub.parentId, ctrl.id, `Submenu item "${subId}" must reference parentId "${ctrl.id}"`);
    }
  }

  for (const tab of RIBBON_TABS) {
    assert.ok(getControlById(tab.controlId), `Missing control for tab ${tab.id}`);
  }

  for (const q of STUDY_QUESTIONS) {
    assert.ok(getControlById(q.targetControlId), `Invalid targetControlId in question ${q.id}`);
  }
});

test('searchControls matches both French UI names and Arabic explanations', () => {
  const frenchFreeze = searchControls('Figer les volets');
  assert.ok(frenchFreeze.length >= 1);
  assert.equal(frenchFreeze[0].id, 'view-freeze-panes');

  const arabicFreeze = searchControls('تجميد');
  assert.ok(arabicFreeze.some((item) => item.id === 'view-freeze-panes'));

  const mergeResults = searchControls('Fusionner');
  assert.ok(mergeResults.some((item) => item.id === 'home-merge-center'));

  assert.deepEqual(searchControls('   '), []);
  assert.deepEqual(searchControls('xyznonexistenttool123'), []);
});

test('getRelatedControls and getSubmenuControls resolve linked entries', () => {
  const autosum = getControlById('home-autosum');
  assert.ok(autosum);
  const subs = getSubmenuControls(autosum);
  assert.equal(subs.length, 5);
  assert.equal(subs[0].id, 'sub-sum');

  const related = getRelatedControls(autosum);
  assert.ok(related.length >= 1);
});

test('computeExplorationProgress counts only valid catalog IDs and caps at 100%', () => {
  const progress = computeExplorationProgress(['home-bold', 'home-bold', 'fake-id', 'tab-home'], 10);
  assert.equal(progress.explored, 2);
  assert.equal(progress.total, 10);
  assert.equal(progress.percent, 20);
});

test('resolveRibbonTabForControl returns ribbon tab ID or null for non-ribbon items', () => {
  const bold = getControlById('home-bold')!;
  assert.equal(resolveRibbonTabForControl(bold), 'home');

  const nameBox = getControlById('fb-name-box')!;
  assert.equal(resolveRibbonTabForControl(nameBox), null);
});

test('evaluateStudyAttempt accepts exact target and submenu children, rejects wrong controls', () => {
  const freezeQuestion = STUDY_QUESTIONS.find((q) => q.targetControlId === 'view-freeze-panes')!;
  assert.ok(freezeQuestion);

  assert.equal(evaluateStudyAttempt(freezeQuestion, 'view-freeze-panes').isCorrect, true);
  assert.equal(evaluateStudyAttempt(freezeQuestion, 'sub-freeze-top-row').isCorrect, true);
  assert.equal(evaluateStudyAttempt(freezeQuestion, 'home-bold').isCorrect, false);
});

test('Excel 2024 screenshot controls exist and resolve to their respective tabs', () => {
  const expected: Array<[string, string]> = [
    ['file-history', 'file'],
    ['insert-3d-models', 'insert'],
    ['insert-maps', 'insert'],
    ['insert-wordart', 'insert'],
    ['insert-equation', 'insert'],
    ['draw-replay', 'draw'],
    ['draw-ink-help', 'draw'],
    ['page-rtl', 'page-layout'],
    ['page-arrange-forward', 'page-layout'],
    ['formulas-watch-window', 'formulas'],
    ['formulas-calc-now', 'formulas'],
    ['data-from-web', 'data'],
    ['data-consolidate', 'data'],
    ['data-subtotal', 'data'],
    ['review-workbook-stats', 'review'],
    ['review-hide-ink', 'review'],
    ['view-ruler', 'view'],
    ['view-side-by-side', 'view'],
    ['help-feedback', 'help'],
  ];
  for (const [id, tab] of expected) {
    const ctrl = getControlById(id);
    assert.ok(ctrl, `Missing catalog entry for ${id}`);
    assert.equal(resolveRibbonTabForControl(ctrl), tab);
  }
});

test('LESSON_ITEMS has complete numbered items from 1 to 12 with French & Arabic explanations', async () => {
  const { LESSON_ITEMS } = await import('../components/PdfLessonModal');
  assert.equal(LESSON_ITEMS.length, 12, 'Must contain exactly 12 numbered items');
  const seenNumbers = new Set<number>();
  for (let i = 0; i < LESSON_ITEMS.length; i++) {
    const item = LESSON_ITEMS[i];
    assert.equal(item.number, i + 1, `Item ${i} must have sequential number ${i + 1}`);
    assert.ok(!seenNumbers.has(item.number), `Duplicate number ${item.number}`);
    seenNumbers.add(item.number);
    assert.ok(item.frenchName.trim().length > 0, `Item ${item.number} missing frenchName`);
    assert.ok(item.arabicName.trim().length > 0, `Item ${item.number} missing arabicName`);
    assert.ok(item.description.trim().length > 0, `Item ${item.number} missing description`);
    assert.ok(item.example.trim().length > 0, `Item ${item.number} missing example`);
  }
});


