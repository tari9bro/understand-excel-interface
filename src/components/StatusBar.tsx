import {
  Accessibility,
  BookOpen,
  FileSpreadsheet,
  LayoutGrid,
  Minus,
  Plus,
  SquareCode,
} from 'lucide-react';

interface StatusBarProps {
  selectedControlId: string;
  onInspectControl: (controlId: string) => void;
  activeSheetName: string;
}

export function StatusBar({
  selectedControlId,
  onInspectControl,
  activeSheetName,
}: StatusBarProps) {
  const isActive = (id: string) => selectedControlId === id;

  const autoCalcText =
    activeSheetName === 'ميزانية المؤسسة'
      ? 'Moyenne : 166 666,67 دج   Nb : 6   Somme : 1 000 000 دج'
      : 'Moyenne : 82,7   Nb : 6   Somme : 496,0';

  return (
    <div className="flex items-center justify-between gap-2 bg-[#141414] border-t border-[#2A2A2A] px-2.5 py-1 text-[11px] text-slate-300 select-none">
      {/* Left: Prêt & Accessibilité : vérification terminée & Macro Recorder */}
      <div className="flex items-center gap-1.5 shrink-0">
        <button
          type="button"
          onClick={() => onInspectControl('sb-ready')}
          aria-label="Indicateur de mode : Prêt"
          aria-pressed={isActive('sb-ready')}
          className={`px-2 py-0.5 rounded font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
            isActive('sb-ready')
              ? 'bg-[#163826] text-[#4ADE80] ring-1 ring-[#21A366]'
              : 'hover:bg-white/10 text-slate-200'
          }`}
        >
          Prêt
        </button>

        <button
          type="button"
          onClick={() => onInspectControl('sb-accessibility')}
          aria-label="Accessibilité : vérification terminée"
          aria-pressed={isActive('sb-accessibility')}
          className={`hidden sm:inline-flex items-center gap-1 px-2 py-0.5 rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
            isActive('sb-accessibility')
              ? 'bg-[#163826] text-[#4ADE80] ring-1 ring-[#21A366]'
              : 'hover:bg-white/10 text-slate-300'
          }`}
        >
          <Accessibility className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span>Accessibilité : vérification terminée</span>
        </button>

        <button
          type="button"
          onClick={() => onInspectControl('sb-macro')}
          aria-label="Enregistrer une macro"
          aria-pressed={isActive('sb-macro')}
          title="Enregistrer une macro"
          className={`p-1 rounded transition-colors cursor-pointer ${
            isActive('sb-macro')
              ? 'bg-[#163826] text-[#4ADE80] ring-1 ring-[#21A366]'
              : 'hover:bg-white/10 text-slate-400'
          }`}
        >
          <SquareCode className="w-3.5 h-3.5" aria-hidden="true" />
        </button>
      </div>

      {/* Right: AutoCalculate + Quick Views + Zoom */}
      <div className="flex items-center gap-2.5 overflow-x-auto">
        <button
          type="button"
          onClick={() => onInspectControl('sb-autocalc')}
          aria-label="Statistiques rapides de la barre d’état"
          aria-pressed={isActive('sb-autocalc')}
          className={`hidden md:inline-flex items-center px-2 py-0.5 rounded font-mono tabular-nums transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
            isActive('sb-autocalc')
              ? 'bg-[#163826] text-[#4ADE80] ring-1 ring-[#21A366]'
              : 'hover:bg-white/10 text-slate-300'
          }`}
        >
          {autoCalcText}
        </button>

        {/* View shortcuts */}
        <div className="flex items-center border-l border-[#333333] pl-2 gap-0.5 shrink-0">
          <button
            type="button"
            onClick={() => onInspectControl('sb-views')}
            aria-label="Mode Normal"
            aria-pressed={isActive('sb-views')}
            title="Normal"
            className={`p-1 rounded transition-colors cursor-pointer ${
              isActive('sb-views')
                ? 'bg-[#107C41] text-white'
                : 'bg-[#2A2A2A] text-[#4ADE80] hover:bg-[#363636]'
            }`}
          >
            <LayoutGrid className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => onInspectControl('sb-views')}
            aria-label="Mode Mise en page"
            aria-pressed={isActive('sb-views')}
            title="Mise en page"
            className={`p-1 rounded transition-colors cursor-pointer ${
              isActive('sb-views')
                ? 'bg-[#107C41] text-white'
                : 'hover:bg-white/10 text-slate-300'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => onInspectControl('sb-views')}
            aria-label="Aperçu des sauts de page"
            aria-pressed={isActive('sb-views')}
            title="Aperçu des sauts de page"
            className={`p-1 rounded transition-colors cursor-pointer ${
              isActive('sb-views')
                ? 'bg-[#107C41] text-white'
                : 'hover:bg-white/10 text-slate-300'
            }`}
          >
            <FileSpreadsheet className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>

        {/* Zoom Controls */}
        <button
          type="button"
          onClick={() => onInspectControl('sb-zoom')}
          aria-label="Curseur de zoom et pourcentage 100 %"
          aria-pressed={isActive('sb-zoom')}
          className={`flex items-center gap-1.5 px-2 py-0.5 rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
            isActive('sb-zoom')
              ? 'bg-[#163826] text-[#4ADE80] ring-1 ring-[#21A366]'
              : 'hover:bg-white/10 text-slate-200'
          }`}
        >
          <Minus className="w-3 h-3" aria-hidden="true" />
          <span className="relative inline-flex items-center w-16 h-1 bg-[#404040] rounded-full">
            <span className="absolute left-1/2 -translate-x-1/2 w-1.5 h-3 bg-current rounded-sm" />
          </span>
          <Plus className="w-3 h-3" aria-hidden="true" />
          <span className="font-mono tabular-nums pl-0.5">100 %</span>
        </button>
      </div>
    </div>
  );
}
