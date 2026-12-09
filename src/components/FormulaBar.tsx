import { Check, ChevronDown, X } from 'lucide-react';

interface FormulaBarProps {
  activeCellRef: string;
  formulaDisplay: string;
  selectedControlId: string;
  onInspectControl: (controlId: string) => void;
}

export function FormulaBar({
  activeCellRef,
  formulaDisplay,
  selectedControlId,
  onInspectControl,
}: FormulaBarProps) {
  const isActive = (id: string) => selectedControlId === id;

  return (
    <div className="flex items-center gap-1.5 bg-[#141414] border-b border-[#2D2D2D] px-2 pb-1.5 pt-0.5">
      {/* Name Box (Zone Nom) */}
      <button
        type="button"
        onClick={() => onInspectControl('fb-name-box')}
        aria-label={`Zone Nom : cellule ${activeCellRef}`}
        aria-pressed={isActive('fb-name-box')}
        className={`flex items-center justify-between gap-2 w-20 sm:w-24 px-2.5 py-1 bg-[#1D1D1D] border rounded text-xs font-mono tabular-nums text-slate-100 transition-colors shrink-0 cursor-pointer ${
          isActive('fb-name-box')
            ? 'border-[#21A366] ring-1 ring-[#21A366] bg-[#163826] text-[#4ADE80]'
            : 'border-[#3A3A3A] hover:border-[#525252]'
        }`}
      >
        <span>{activeCellRef}</span>
        <ChevronDown className="w-3 h-3 text-slate-400 shrink-0" aria-hidden="true" />
      </button>

      {/* Cancel / Enter / fx buttons */}
      <div className="flex items-center bg-[#1D1D1D] border border-[#3A3A3A] rounded overflow-hidden shrink-0">
        <button
          type="button"
          onClick={() => onInspectControl('fb-cancel-enter')}
          aria-label="Annuler la saisie de formule"
          aria-pressed={isActive('fb-cancel-enter')}
          className={`px-1.5 py-1 text-slate-400 hover:bg-[#2C2C2C] hover:text-rose-400 transition-colors cursor-pointer ${
            isActive('fb-cancel-enter') ? 'bg-[#163826] text-[#4ADE80]' : ''
          }`}
        >
          <X className="w-3.5 h-3.5" aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={() => onInspectControl('fb-cancel-enter')}
          aria-label="Entrer la saisie de formule"
          aria-pressed={isActive('fb-cancel-enter')}
          className={`px-1.5 py-1 text-slate-400 border-l border-[#333333] hover:bg-[#2C2C2C] hover:text-emerald-400 transition-colors cursor-pointer ${
            isActive('fb-cancel-enter') ? 'bg-[#163826] text-[#4ADE80]' : ''
          }`}
        >
          <Check className="w-3.5 h-3.5" aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={() => onInspectControl('fb-fx')}
          aria-label="Insérer une fonction fx"
          aria-pressed={isActive('fb-fx')}
          className={`px-2 py-1 text-xs font-serif italic font-semibold border-l border-[#333333] transition-colors cursor-pointer ${
            isActive('fb-fx')
              ? 'bg-[#107C41] text-white'
              : 'text-slate-200 hover:bg-[#2C2C2C]'
          }`}
        >
          fx
        </button>
      </div>

      {/* Formula Bar Content */}
      <button
        type="button"
        onClick={() => onInspectControl('fb-input')}
        aria-label={`Barre de formule affichant ${formulaDisplay || 'cellule vide'}`}
        aria-pressed={isActive('fb-input')}
        className={`flex-1 min-w-0 flex items-center justify-between gap-2 text-left px-2.5 py-1 bg-[#1D1D1D] border rounded text-xs font-mono transition-colors cursor-pointer ${
          isActive('fb-input')
            ? 'border-[#21A366] ring-1 ring-[#21A366] bg-[#163826]'
            : 'border-[#3A3A3A] hover:border-[#525252]'
        } ${formulaDisplay.startsWith('=') ? 'text-[#4ADE80] font-medium' : 'text-slate-100'}`}
      >
        <span className="truncate">
          {formulaDisplay || <span className="text-slate-500">(Cellule vide)</span>}
        </span>
        <ChevronDown className="w-3 h-3 text-slate-400 shrink-0" aria-hidden="true" />
      </button>
    </div>
  );
}
