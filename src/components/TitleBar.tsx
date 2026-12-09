import {
  ChevronDown,
  FileSpreadsheet,
  Redo2,
  Save,
  Search,
  Undo2,
} from 'lucide-react';
import { PWAInstallButton } from './PWAInstallButton';

interface TitleBarProps {
  selectedControlId: string;
  onInspectControl: (controlId: string) => void;
  onFocusSearch: () => void;
  workbookTitle: string;
  onOpenLessonModal?: () => void;
}

export function TitleBar({
  selectedControlId,
  onInspectControl,
  onFocusSearch,
  workbookTitle,
  onOpenLessonModal,
}: TitleBarProps) {
  const isActive = (id: string) => selectedControlId === id;

  return (
    <div className="flex items-center justify-between gap-2 bg-[#0A0A0A] px-2.5 py-1.5 text-slate-100 select-none">
      {/* Left: Excel 2024 Icon + Quick Access Toolbar + Workbook Title */}
      <div className="flex items-center gap-1.5 min-w-0">
        <div className="flex items-center gap-1.5 shrink-0">
          <div className="w-5 h-5 rounded bg-[#107C41] flex items-center justify-center shadow-2xs">
            <FileSpreadsheet className="w-3.5 h-3.5 text-white" aria-hidden="true" />
          </div>
          <span className="sr-only">Excel 2024</span>
        </div>

        <button
          type="button"
          onClick={() => onInspectControl('qat-autosave')}
          aria-label="Enregistrement automatique"
          aria-pressed={isActive('qat-autosave')}
          className={`hidden xl:flex items-center gap-1.5 px-1.5 py-1 rounded text-[11px] font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
            isActive('qat-autosave')
              ? 'bg-[#163826] text-[#4ADE80] ring-1 ring-[#21A366]'
              : 'hover:bg-white/10 text-slate-300'
          }`}
        >
          <span>Enreg. auto</span>
          <span
            aria-hidden="true"
            className={`inline-flex items-center w-6 h-3.5 rounded-full p-0.5 transition-colors ${
              isActive('qat-autosave') ? 'bg-[#21A366]' : 'bg-white/20'
            }`}
          >
            <span className="w-2.5 h-2.5 rounded-full bg-white translate-x-2.5" />
          </span>
        </button>

        <div className="flex items-center gap-0.5 shrink-0">
          <button
            type="button"
            onClick={() => onInspectControl('qat-save')}
            aria-label="Enregistrer (Accès rapide)"
            aria-pressed={isActive('qat-save')}
            title="Enregistrer (Ctrl+S)"
            className={`p-1.5 rounded transition-colors cursor-pointer ${
              isActive('qat-save')
                ? 'bg-[#163826] text-[#4ADE80] ring-1 ring-[#21A366]'
                : 'hover:bg-white/10 text-slate-200'
            }`}
          >
            <Save className="w-3.5 h-3.5" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => onInspectControl('qat-undo')}
            aria-label="Annuler (Accès rapide)"
            aria-pressed={isActive('qat-undo')}
            title="Annuler (Ctrl+Z)"
            className={`p-1.5 rounded transition-colors cursor-pointer ${
              isActive('qat-undo')
                ? 'bg-[#163826] text-[#4ADE80] ring-1 ring-[#21A366]'
                : 'hover:bg-white/10 text-slate-300'
            }`}
          >
            <Undo2 className="w-3.5 h-3.5" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => onInspectControl('qat-redo')}
            aria-label="Rétablir (Accès rapide)"
            aria-pressed={isActive('qat-redo')}
            title="Rétablir (Ctrl+Y)"
            className={`p-1.5 rounded transition-colors cursor-pointer ${
              isActive('qat-redo')
                ? 'bg-[#163826] text-[#4ADE80] ring-1 ring-[#21A366]'
                : 'hover:bg-white/10 text-slate-300'
            }`}
          >
            <Redo2 className="w-3.5 h-3.5" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => onInspectControl('qat-customize')}
            aria-label="Personnaliser la barre d’outils Accès rapide"
            aria-pressed={isActive('qat-customize')}
            title="Personnaliser la barre d’outils Accès rapide"
            className={`p-1 rounded transition-colors cursor-pointer ${
              isActive('qat-customize')
                ? 'bg-[#163826] text-[#4ADE80] ring-1 ring-[#21A366]'
                : 'hover:bg-white/10 text-slate-300'
            }`}
          >
            <ChevronDown className="w-3 h-3" aria-hidden="true" />
          </button>
        </div>

        <button
          type="button"
          onClick={() => onInspectControl('title-filename')}
          aria-label={`Nom du classeur : ${workbookTitle}`}
          aria-pressed={isActive('title-filename')}
          className={`hidden md:flex items-center gap-1 px-2 py-0.5 rounded text-xs font-normal transition-colors truncate max-w-[230px] cursor-pointer ${
            isActive('title-filename')
              ? 'bg-[#163826] text-[#4ADE80] ring-1 ring-[#21A366]'
              : 'hover:bg-white/10 text-slate-200'
          }`}
        >
          <span className="truncate">{workbookTitle} - Excel</span>
        </button>
      </div>

      {/* Center: Dark Fluent Search Input (Rechercher) */}
      <div className="flex items-center justify-center flex-1 max-w-[300px] min-w-0 px-2">
        <button
          type="button"
          onClick={() => {
            onInspectControl('title-tell-me');
            onFocusSearch();
          }}
          aria-label="Rechercher (Dites-nous ce que vous voulez faire)"
          aria-pressed={isActive('title-tell-me')}
          className={`w-full flex items-center gap-2 px-3 py-1 rounded-[5px] text-xs transition-colors whitespace-nowrap cursor-pointer border ${
            isActive('title-tell-me')
              ? 'bg-[#163826] text-[#4ADE80] border-[#21A366] font-medium'
              : 'bg-[#242424] hover:bg-[#2E2E2E] border-[#3C3C3C] text-slate-300'
          }`}
        >
          <Search className="w-3.5 h-3.5 shrink-0 text-slate-400" aria-hidden="true" />
          <span className="truncate">Rechercher</span>
        </button>
      </div>

      {/* Right: Offline Install + Lesson PDF Button + White "Connexion" Account Button */}
      <div className="flex items-center gap-1.5 shrink-0">
        <PWAInstallButton variant="compact" />

        {onOpenLessonModal && (
          <button
            type="button"
            onClick={onOpenLessonModal}
            aria-label="عرض وتحميل درس واجهة إكسل المرقّم (PDF)"
            title="عرض درس واجهة إكسل المرقّم (PDF)"
            className="flex items-center gap-1.5 px-2.5 py-1 rounded-[4px] text-[11px] font-semibold bg-[#107C41] text-white hover:bg-[#0c5e31] transition-colors whitespace-nowrap cursor-pointer shadow-xs border border-[#21A366]/40"
          >
            <span>درس الواجهة (PDF) 📄</span>
          </button>
        )}

        <button
          type="button"
          onClick={() => onInspectControl('file-account')}
          aria-label="Compte et connexion Excel 2024"
          aria-pressed={isActive('file-account')}
          className={`flex items-center justify-center px-3 py-1 rounded-[4px] text-[11px] font-semibold transition-colors whitespace-nowrap cursor-pointer ${
            isActive('file-account')
              ? 'bg-[#21A366] text-white ring-2 ring-white/70'
              : 'bg-white text-slate-900 hover:bg-slate-200'
          }`}
        >
          <span>Connexion</span>
        </button>
      </div>
    </div>
  );
}
