export type RibbonTabId =
  | 'file'
  | 'home'
  | 'insert'
  | 'draw'
  | 'page-layout'
  | 'formulas'
  | 'data'
  | 'review'
  | 'view'
  | 'help';

export type VisualDiagramType =
  | 'cell-address'
  | 'formula-anatomy'
  | 'merge-center'
  | 'wrap-text'
  | 'freeze-panes'
  | 'conditional-bars'
  | 'sort-filter'
  | 'chart-preview'
  | 'pivot-summary'
  | 'borders-grid'
  | 'fill-handle'
  | 'number-format';

export interface ExcelControlDoc {
  id: string;
  /** Authentic French Excel label displayed on the interface */
  name: string;
  /** Arabic title shown in the explanation panel */
  arabicName: string;
  tab: RibbonTabId | 'workspace' | 'titlebar' | 'statusbar';
  group: string;
  /** Unboxed breadcrumb path shown in the inspector in Arabic */
  path: string;
  summary: string;
  howItWorks: string;
  classroomExample: string;
  shortcut?: string;
  relatedIds?: string[];
  visualDiagram?: VisualDiagramType;
  /** Optional submenu child IDs when the user opens a dropdown menu */
  submenuIds?: string[];
  /** Parent control ID if this item lives inside a dropdown menu */
  parentId?: string;
}

export interface RibbonTabMeta {
  id: RibbonTabId;
  label: string;
  controlId: string;
}

export interface StudyQuestion {
  id: string;
  prompt: string;
  hint: string;
  targetControlId: string;
  targetTab: RibbonTabId | 'workspace' | 'titlebar' | 'statusbar';
}

export interface CellSample {
  value: string;
  formula?: string;
  kind: 'title' | 'header' | 'text' | 'number' | 'currency' | 'percent' | 'formula';
  align?: 'left' | 'center' | 'right';
  bold?: boolean;
  bg?: string;
  textColor?: string;
  colSpan?: number;
}

export interface SampleSheet {
  id: string;
  name: string;
  controlId: string;
  defaultSelectedCell: string;
  cells: Record<string, CellSample>;
}
