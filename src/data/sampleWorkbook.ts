import { SampleSheet } from '../types/excel';

export const COLUMNS = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L'] as const;
export const ROW_COUNT = 20;

export const SAMPLE_SHEETS: SampleSheet[] = [
  {
    id: 'sheet-grades',
    name: 'Notes de classe',
    controlId: 'ws-sheet-tab',
    defaultSelectedCell: 'E4',
    cells: {
      A1: {
        value: 'Semestre 1 — Notes d’informatique de la classe',
        kind: 'title',
        bold: true,
        bg: '#E7F3EC',
        textColor: '#14532D',
        colSpan: 6,
      },
      A3: { value: 'Élève', kind: 'header', bold: true, bg: '#F1F5F9', align: 'left' },
      B3: { value: 'Contrôle 1', kind: 'header', bold: true, bg: '#F1F5F9', align: 'right' },
      C3: { value: 'Examen', kind: 'header', bold: true, bg: '#F1F5F9', align: 'right' },
      D3: { value: 'Projet', kind: 'header', bold: true, bg: '#F1F5F9', align: 'right' },
      E3: { value: 'Moyenne', kind: 'header', bold: true, bg: '#F1F5F9', align: 'right' },
      F3: { value: 'Décision', kind: 'header', bold: true, bg: '#F1F5F9', align: 'center' },

      A4: { value: 'سلاطنية عبد النور', kind: 'text', align: 'left' },
      B4: { value: '88', kind: 'number', align: 'right' },
      C4: { value: '92', kind: 'number', align: 'right' },
      D4: { value: '95', kind: 'number', align: 'right' },
      E4: { value: '91,7', formula: '=MOYENNE(B4:D4)', kind: 'formula', align: 'right', bold: true },
      F4: { value: 'Admis', formula: '=SI(E4>=60;"Admis";"À revoir")', kind: 'formula', align: 'center', textColor: '#15803D' },

      A5: { value: 'براكتية معاذ', kind: 'text', align: 'left' },
      B5: { value: '76', kind: 'number', align: 'right' },
      C5: { value: '81', kind: 'number', align: 'right' },
      D5: { value: '85', kind: 'number', align: 'right' },
      E5: { value: '80,7', formula: '=MOYENNE(B5:D5)', kind: 'formula', align: 'right', bold: true },
      F5: { value: 'Admis', formula: '=SI(E5>=60;"Admis";"À revoir")', kind: 'formula', align: 'center', textColor: '#15803D' },

      A6: { value: 'عجايلية نسيبة', kind: 'text', align: 'left' },
      B6: { value: '94', kind: 'number', align: 'right' },
      C6: { value: '89', kind: 'number', align: 'right' },
      D6: { value: '97', kind: 'number', align: 'right' },
      E6: { value: '93,3', formula: '=MOYENNE(B6:D6)', kind: 'formula', align: 'right', bold: true },
      F6: { value: 'Admis', formula: '=SI(E6>=60;"Admis";"À revoir")', kind: 'formula', align: 'center', textColor: '#15803D' },

      A7: { value: 'سيساوي ريهام', kind: 'text', align: 'left' },
      B7: { value: '54', kind: 'number', align: 'right' },
      C7: { value: '62', kind: 'number', align: 'right' },
      D7: { value: '58', kind: 'number', align: 'right' },
      E7: { value: '58,0', formula: '=MOYENNE(B7:D7)', kind: 'formula', align: 'right', bold: true },
      F7: { value: 'À revoir', formula: '=SI(E7>=60;"Admis";"À revoir")', kind: 'formula', align: 'center', textColor: '#B45309' },

      A8: { value: 'سيساوي إيناس', kind: 'text', align: 'left' },
      B8: { value: '84', kind: 'number', align: 'right' },
      C8: { value: '88', kind: 'number', align: 'right' },
      D8: { value: '90', kind: 'number', align: 'right' },
      E8: { value: '87,3', formula: '=MOYENNE(B8:D8)', kind: 'formula', align: 'right', bold: true },
      F8: { value: 'Admis', formula: '=SI(E8>=60;"Admis";"À revoir")', kind: 'formula', align: 'center', textColor: '#15803D' },

      A9: { value: 'ناصري محمد الطيب', kind: 'text', align: 'left' },
      B9: { value: '82', kind: 'number', align: 'right' },
      C9: { value: '86', kind: 'number', align: 'right' },
      D9: { value: '87', kind: 'number', align: 'right' },
      E9: { value: '85,0', formula: '=MOYENNE(B9:D9)', kind: 'formula', align: 'right', bold: true },
      F9: { value: 'Admis', formula: '=SI(E9>=60;"Admis";"À revoir")', kind: 'formula', align: 'center', textColor: '#15803D' },

      A11: { value: 'Moyenne classe', kind: 'header', bold: true, bg: '#F8FAFC', align: 'left' },
      B11: { value: '79,7', formula: '=MOYENNE(B4:B9)', kind: 'formula', bold: true, bg: '#F8FAFC', align: 'right' },
      C11: { value: '83,0', formula: '=MOYENNE(C4:C9)', kind: 'formula', bold: true, bg: '#F8FAFC', align: 'right' },
      D11: { value: '85,3', formula: '=MOYENNE(D4:D9)', kind: 'formula', bold: true, bg: '#F8FAFC', align: 'right' },
      E11: { value: '82,7', formula: '=MOYENNE(E4:E9)', kind: 'formula', bold: true, bg: '#E7F3EC', align: 'right' },
    },
  },
  {
    id: 'sheet-budget',
    name: 'ميزانية المؤسسة',
    controlId: 'ws-sheet-tab',
    defaultSelectedCell: 'D10',
    cells: {
      A1: {
        value: 'ميزانية المؤسسة — جدول النفقات التقديري',
        kind: 'title',
        bold: true,
        bg: '#E7F3EC',
        textColor: '#14532D',
        colSpan: 5,
      },
      A3: { value: 'بند النفقة', kind: 'header', bold: true, bg: '#F1F5F9', align: 'left' },
      B3: { value: 'الكمية / المدة', kind: 'header', bold: true, bg: '#F1F5F9', align: 'right' },
      C3: { value: 'السعر الوحدوي', kind: 'header', bold: true, bg: '#F1F5F9', align: 'right' },
      D3: { value: 'التكلفة الإجمالية', kind: 'header', bold: true, bg: '#F1F5F9', align: 'right' },
      E3: { value: 'النسبة', kind: 'header', bold: true, bg: '#F1F5F9', align: 'right' },

      A4: { value: 'الإطعام', kind: 'text', align: 'left' },
      B4: { value: '10', kind: 'number', align: 'right' },
      C4: { value: '15 000 دج', kind: 'currency', align: 'right' },
      D4: { value: '150 000 دج', formula: '=B4*C4', kind: 'formula', align: 'right' },
      E4: { value: '15,0 %', formula: '=D4/$D$10', kind: 'formula', align: 'right' },

      A5: { value: 'الأدوات المكتبية', kind: 'text', align: 'left' },
      B5: { value: '20', kind: 'number', align: 'right' },
      C5: { value: '2 500 دج', kind: 'currency', align: 'right' },
      D5: { value: '50 000 دج', formula: '=B5*C5', kind: 'formula', align: 'right' },
      E5: { value: '5,0 %', formula: '=D5/$D$10', kind: 'formula', align: 'right' },

      A6: { value: 'أجور العمال', kind: 'text', align: 'left' },
      B6: { value: '12', kind: 'number', align: 'right' },
      C6: { value: '40 000 دج', kind: 'currency', align: 'right' },
      D6: { value: '480 000 دج', formula: '=B6*C6', kind: 'formula', align: 'right' },
      E6: { value: '48,0 %', formula: '=D6/$D$10', kind: 'formula', align: 'right' },

      A7: { value: 'الاهتلاكات', kind: 'text', align: 'left' },
      B7: { value: '4', kind: 'number', align: 'right' },
      C7: { value: '25 000 دج', kind: 'currency', align: 'right' },
      D7: { value: '100 000 دج', formula: '=B7*C7', kind: 'formula', align: 'right' },
      E7: { value: '10,0 %', formula: '=D7/$D$10', kind: 'formula', align: 'right' },

      A8: { value: 'مستلزمات المخزن', kind: 'text', align: 'left' },
      B8: { value: '15', kind: 'number', align: 'right' },
      C8: { value: '8 000 دج', kind: 'currency', align: 'right' },
      D8: { value: '120 000 دج', formula: '=B8*C8', kind: 'formula', align: 'right' },
      E8: { value: '12,0 %', formula: '=D8/$D$10', kind: 'formula', align: 'right' },

      A9: { value: 'الصيانة والكهرباء', kind: 'text', align: 'left' },
      B9: { value: '10', kind: 'number', align: 'right' },
      C9: { value: '10 000 دج', kind: 'currency', align: 'right' },
      D9: { value: '100 000 دج', formula: '=B9*C9', kind: 'formula', align: 'right' },
      E9: { value: '10,0 %', formula: '=D9/$D$10', kind: 'formula', align: 'right' },

      A10: { value: 'المجموع العام', kind: 'header', bold: true, bg: '#F8FAFC', align: 'left' },
      D10: { value: '1 000 000 دج', formula: '=SOMME(D4:D9)', kind: 'formula', bold: true, bg: '#E7F3EC', align: 'right' },
      E10: { value: '100,0 %', formula: '=SOMME(E4:E9)', kind: 'formula', bold: true, bg: '#F8FAFC', align: 'right' },
    },
  },
];
