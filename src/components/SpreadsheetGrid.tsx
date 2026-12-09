import { ChevronLeft, ChevronRight, Plus } from 'lucide-react';
import { COLUMNS, ROW_COUNT } from '../data/sampleWorkbook';
import { SampleSheet } from '../types/excel';

interface SpreadsheetGridProps {
  sheet: SampleSheet;
  sheets: SampleSheet[];
  activeCellRef: string;
  selectedControlId: string;
  onSelectCell: (cellRef: string, controlId: string) => void;
  onSelectSheet: (sheetId: string) => void;
  onInspectControl: (controlId: string) => void;
}

export function SpreadsheetGrid({
  sheet,
  sheets,
  activeCellRef,
  selectedControlId,
  onSelectCell,
  onSelectSheet,
  onInspectControl,
}: SpreadsheetGridProps) {
  const activeMatch = /^([A-Z]+)(\d+)$/.exec(activeCellRef);
  const activeCol = activeMatch ? activeMatch[1] : '';
  const activeRow = activeMatch ? Number(activeMatch[2]) : -1;

  const isActiveCtrl = (id: string) => selectedControlId === id;

  // Track cells covered by colSpan in Row 1 title banner so we don't render extra sibling cells
  const skipCells = new Set<string>();
  for (const [ref, data] of Object.entries(sheet.cells)) {
    if (data.colSpan && data.colSpan > 1) {
      const m = /^([A-Z]+)(\d+)$/.exec(ref);
      if (m) {
        const startIdx = COLUMNS.indexOf(m[1] as (typeof COLUMNS)[number]);
        if (startIdx >= 0) {
          for (let i = 1; i < data.colSpan; i++) {
            const nextCol = COLUMNS[startIdx + i];
            if (nextCol) {
              skipCells.add(`${nextCol}${m[2]}`);
            }
          }
        }
      }
    }
  }

  return (
    <div className="flex-1 flex flex-col min-h-0 bg-white">
      {/* Scrollable Spreadsheet Canvas (Dark Headers + Crisp White Grid, matching Excel 2024 Black Theme) */}
      <div className="flex-1 overflow-auto excel-scroll relative bg-white">
        <table
          className="border-collapse table-fixed w-max min-w-full text-xs select-none"
          aria-label={`Grille de la feuille ${sheet.name}`}
        >
          <thead className="sticky top-0 z-20 bg-[#1E1E1E]">
            <tr>
              {/* Select All Corner */}
              <th className="sticky left-0 z-30 w-10 min-w-[40px] h-6 p-0 border-r border-b border-[#363636] bg-[#1E1E1E]">
                <button
                  type="button"
                  onClick={() => onInspectControl('ws-select-all')}
                  aria-label="Bouton Tout sélectionner"
                  aria-pressed={isActiveCtrl('ws-select-all')}
                  title="Tout sélectionner (Ctrl+A)"
                  className={`w-full h-full flex items-end justify-end p-1 transition-colors cursor-pointer ${
                    isActiveCtrl('ws-select-all')
                      ? 'bg-[#163826] ring-2 ring-inset ring-[#21A366]'
                      : 'hover:bg-[#2C2C2C]'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className="w-0 h-0 border-l-[8px] border-l-transparent border-b-[8px] border-b-slate-400"
                  />
                </button>
              </th>

              {/* Column Headers A..L */}
              {COLUMNS.map((col) => {
                const isColHighlighted =
                  activeCol === col || isActiveCtrl('ws-col-header');
                const colWidth =
                  col === 'A'
                    ? 'w-44 min-w-[176px]'
                    : col === 'B' || col === 'C' || col === 'D' || col === 'E'
                      ? 'w-28 min-w-[112px]'
                      : 'w-24 min-w-[96px]';
                return (
                  <th
                    key={col}
                    className={`${colWidth} h-6 p-0 border-r border-b border-[#363636] font-medium`}
                  >
                    <button
                      type="button"
                      onClick={() => onInspectControl('ws-col-header')}
                      aria-label={`En-tête colonne ${col}`}
                      className={`w-full h-full flex items-center justify-center text-[11px] font-semibold transition-colors cursor-pointer ${
                        activeCol === col
                          ? 'bg-[#163826] text-[#4ADE80] border-b-2 border-b-[#21A366]'
                          : isColHighlighted
                            ? 'bg-[#2F2F2F] text-white'
                            : 'bg-[#1E1E1E] text-slate-300 hover:bg-[#2A2A2A] hover:text-white'
                      }`}
                    >
                      {col}
                    </button>
                  </th>
                );
              })}
            </tr>
          </thead>

          <tbody>
            {Array.from({ length: ROW_COUNT }, (_, idx) => {
              const rowNum = idx + 1;
              return (
                <tr key={rowNum} className="h-7">
                  {/* Row Header */}
                  <th className="sticky left-0 z-10 w-10 min-w-[40px] p-0 border-r border-b border-[#363636] bg-[#1E1E1E] font-normal">
                    <button
                      type="button"
                      onClick={() => onInspectControl('ws-row-header')}
                      aria-label={`En-tête ligne ${rowNum}`}
                      className={`w-full h-7 flex items-center justify-center text-[11px] tabular-nums font-medium transition-colors cursor-pointer ${
                        activeRow === rowNum
                          ? 'bg-[#163826] text-[#4ADE80] border-r-2 border-r-[#21A366] font-semibold'
                          : isActiveCtrl('ws-row-header')
                            ? 'bg-[#2F2F2F] text-white'
                            : 'text-slate-300 hover:bg-[#2A2A2A] hover:text-white'
                      }`}
                    >
                      {rowNum}
                    </button>
                  </th>

                  {/* Data Cells */}
                  {COLUMNS.map((col) => {
                    const cellRef = `${col}${rowNum}`;
                    if (skipCells.has(cellRef)) {
                      return null;
                    }

                    const cell = sheet.cells[cellRef];
                    const isSelected = activeCellRef === cellRef;
                    const alignClass =
                      cell?.align === 'right'
                        ? 'justify-end text-right'
                        : cell?.align === 'center'
                          ? 'justify-center text-center'
                          : 'justify-start text-left';

                    const targetControl = cell?.formula
                      ? 'ws-formula-cell'
                      : 'ws-cell';

                    return (
                      <td
                        key={cellRef}
                        colSpan={cell?.colSpan}
                        className="p-0 border-r border-b border-slate-200 relative"
                        style={{
                          backgroundColor: cell?.bg ?? '#FFFFFF',
                        }}
                      >
                        <button
                          type="button"
                          onClick={() => onSelectCell(cellRef, targetControl)}
                          aria-label={
                            cell
                              ? `Cellule ${cellRef} : ${cell.value}${cell.formula ? ` (formule ${cell.formula})` : ''}`
                              : `Cellule vide ${cellRef}`
                          }
                          aria-pressed={isSelected}
                          className={`w-full h-7 px-2 flex items-center ${alignClass} tabular-nums text-xs transition-colors cursor-pointer overflow-hidden whitespace-nowrap ${
                            cell?.bold ? 'font-semibold' : 'font-normal'
                          } ${
                            isSelected
                              ? 'ring-2 ring-inset ring-[#107C41] bg-[#107C41]/[0.05] z-10'
                              : 'hover:bg-slate-100/70'
                          }`}
                          style={{
                            color: cell?.textColor ?? '#0F172A',
                          }}
                        >
                          <span
                            dir={
                              cell?.kind === 'number' ||
                              cell?.kind === 'currency' ||
                              cell?.kind === 'formula'
                                ? 'ltr'
                                : 'auto'
                            }
                            className="truncate"
                          >
                            {cell?.value ?? ''}
                          </span>
                        </button>

                        {/* Fill Handle (Poignée de recopie) on active cell */}
                        {isSelected && (
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              onInspectControl('ws-fill-handle');
                            }}
                            aria-label="Poignée de recopie sur la cellule active"
                            title="Poignée de recopie"
                            className={`absolute -bottom-1 -right-1 w-2.5 h-2.5 bg-[#107C41] border border-white z-20 cursor-crosshair ${
                              isActiveCtrl('ws-fill-handle')
                                ? 'ring-2 ring-amber-400 scale-125'
                                : ''
                            }`}
                          />
                        )}
                      </td>
                    );
                  })}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Bottom Sheet Tab Bar (Dark Excel 2024 Chrome with Crisp White Active Tab) */}
      <div className="flex items-center justify-between gap-2 bg-[#1A1A1A] border-t border-[#2E2E2E] px-2 pt-0.5 pb-1 select-none">
        <div className="flex items-center gap-1 overflow-x-auto">
          <div className="flex items-center text-slate-400 pr-1 shrink-0">
            <ChevronLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
          </div>

          {sheets.map((item) => {
            const isCurrent = item.id === sheet.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectSheet(item.id)}
                aria-label={`Onglet de feuille : ${item.name}`}
                aria-pressed={isCurrent}
                className={`px-3 py-1 text-xs rounded-b-[4px] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isCurrent
                    ? 'bg-white text-[#107C41] font-semibold border-b-2 border-b-[#107C41] shadow-2xs'
                    : 'bg-[#262626] text-slate-300 hover:bg-[#333333] hover:text-white'
                }`}
              >
                {item.name}
              </button>
            );
          })}

          <button
            type="button"
            onClick={() => onInspectControl('ws-new-sheet')}
            aria-label="Nouvelle feuille"
            aria-pressed={isActiveCtrl('ws-new-sheet')}
            title="Insérer une nouvelle feuille (Maj+F11)"
            className={`p-1 rounded-full transition-colors shrink-0 cursor-pointer ${
              isActiveCtrl('ws-new-sheet')
                ? 'bg-[#107C41] text-white'
                : 'text-slate-300 hover:bg-[#333333]'
            }`}
          >
            <Plus className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>

        {/* Simulated dark horizontal scrollbar track */}
        <div
          aria-hidden="true"
          className="hidden sm:flex items-center w-44 h-2.5 bg-[#2A2A2A] rounded-full px-0.5 shrink-0"
        >
          <div className="w-24 h-1.5 bg-[#5C5C5C] rounded-full" />
        </div>
      </div>
    </div>
  );
}
