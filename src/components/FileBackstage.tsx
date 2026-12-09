import {
  ArrowLeft,
  ChevronDown,
  Clock,
  Download,
  FilePlus2,
  FileSpreadsheet,
  FolderOpen,
  Home,
  Info,
  Printer,
  Save,
  Settings,
  Share2,
  UserCircle,
  XCircle,
} from 'lucide-react';
import { getControlById } from '../utils/catalogHelpers';

interface FileBackstageProps {
  selectedControlId: string;
  onInspectControl: (controlId: string) => void;
  onCloseBackstage: () => void;
}

const BACKSTAGE_ITEMS = [
  { id: 'file-home', label: 'Accueil', icon: Home },
  { id: 'file-new', label: 'Nouveau', icon: FilePlus2 },
  { id: 'file-open', label: 'Ouvrir', icon: FolderOpen },
  { id: 'file-share', label: 'Partager', icon: Share2 },
  { id: 'file-info', label: 'Informations', icon: Info, dividerBefore: true },
  { id: 'file-save', label: 'Enregistrer', icon: Save },
  { id: 'file-save-as', label: 'Enregistrer sous', icon: Save },
  { id: 'file-history', label: 'Historique', icon: Clock },
  { id: 'file-print', label: 'Imprimer', icon: Printer },
  { id: 'file-export', label: 'Exporter', icon: Download },
  { id: 'file-close', label: 'Fermer', icon: XCircle },
  { id: 'file-account', label: 'Compte', icon: UserCircle, dividerBefore: true },
  { id: 'file-options', label: 'Options', icon: Settings },
] as const;

const HOME_TEMPLATES = [
  { title: 'Nouveau classeur', kind: 'blank' },
  { title: 'Welcome to Excel', kind: 'tour' },
  { title: 'Formula tutorial', kind: 'fx' },
  { title: 'Power Query tutorial', kind: 'query' },
  { title: 'PivotTable tutorial', kind: 'pivot' },
  { title: 'Beyond pie charts tutorial', kind: 'chart' },
] as const;

export function FileBackstage({
  selectedControlId,
  onInspectControl,
  onCloseBackstage,
}: FileBackstageProps) {
  const activeBackstageDoc =
    getControlById(selectedControlId)?.tab === 'file'
      ? getControlById(selectedControlId)
      : getControlById('tab-file');

  const isHomeScreen =
    selectedControlId === 'tab-file' || selectedControlId === 'file-home';

  return (
    <div
      className="flex-1 flex min-h-0 bg-[#141414] text-slate-100 border-t border-[#262626] overflow-hidden"
      role="region"
      aria-label="Mode Backstage Fichier Excel"
    >
      {/* Left Dark Backstage Navigation Rail (Excel 2024 Black Theme) */}
      <nav
        aria-label="Options du menu Fichier"
        className="w-36 sm:w-44 bg-[#0D0D0D] border-r border-[#242424] flex flex-col py-2.5 overflow-y-auto shrink-0"
      >
        <div className="px-3 pb-2.5">
          <button
            type="button"
            onClick={onCloseBackstage}
            aria-label="Retour à la feuille"
            title="Retour à la feuille"
            className="w-7 h-7 rounded-full border border-white/40 flex items-center justify-center text-slate-200 hover:bg-white/10 hover:border-white transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>

        <div className="flex flex-col gap-0.5 px-1.5">
          {BACKSTAGE_ITEMS.map((item) => {
            const Icon = item.icon;
            const active =
              selectedControlId === item.id ||
              (item.id === 'file-home' && selectedControlId === 'tab-file');
            return (
              <div key={item.id}>
                {'dividerBefore' in item && item.dividerBefore && (
                  <div className="my-2 mx-1.5 border-t border-[#2A2A2A]" />
                )}
                <button
                  type="button"
                  onClick={() => onInspectControl(item.id)}
                  aria-pressed={active}
                  className={`flex items-center gap-2.5 w-full px-2.5 py-1.5 rounded text-xs transition-colors cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-[#1E1E1E] text-white font-semibold border border-[#21A366]'
                      : item.id === 'file-history'
                        ? 'text-slate-400 hover:bg-[#1E1E1E] hover:text-slate-100 border border-transparent'
                        : 'text-slate-200 hover:bg-[#1E1E1E] hover:text-white border border-transparent'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5 shrink-0 opacity-85" aria-hidden="true" />
                  <span className="truncate">{item.label}</span>
                </button>
              </div>
            );
          })}
        </div>
      </nav>

      {/* Right Dark Backstage Workspace (French Excel 2024 Black Theme) */}
      <div className="flex-1 bg-[#161616] p-4 sm:p-6 overflow-y-auto">
        {isHomeScreen ? (
          <div className="max-w-3xl">
            <h2 className="text-xl font-semibold text-white mb-4">Bonjour</h2>

            <div className="flex items-center justify-between mb-2.5">
              <div className="flex items-center gap-1.5 text-sm font-medium text-slate-100">
                <ChevronDown className="w-4 h-4 text-slate-400" aria-hidden="true" />
                <span>Nouveau</span>
              </div>
              <button
                type="button"
                onClick={() => onInspectControl('file-new')}
                className="text-[11px] text-[#4ADE80] hover:underline cursor-pointer"
              >
                Autres modèles →
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2.5 pb-4 border-b border-[#2C2C2C]">
              {HOME_TEMPLATES.map((tpl) => (
                <button
                  key={tpl.title}
                  type="button"
                  onClick={() => onInspectControl('file-new')}
                  className="group text-left cursor-pointer focus:outline-none"
                >
                  <div className="h-14 rounded bg-white border border-[#383838] group-hover:border-[#21A366] overflow-hidden flex flex-col justify-between p-1.5 transition-colors">
                    {tpl.kind === 'blank' ? (
                      <div className="grid grid-cols-3 gap-0.5 h-full">
                        <div className="border border-slate-200 bg-emerald-50/40" />
                        <div className="border border-slate-200" />
                        <div className="border border-slate-200" />
                        <div className="border border-slate-200" />
                        <div className="border border-slate-200" />
                        <div className="border border-slate-200" />
                      </div>
                    ) : (
                      <>
                        <div className="text-[8px] font-semibold text-slate-700 leading-tight truncate">
                          {tpl.title}
                        </div>
                        <div className="h-4 -mx-1.5 -mb-1.5 bg-[#107C41] flex items-center justify-end px-1.5">
                          <span className="w-3 h-3 rounded-full bg-white text-[#107C41] text-[7px] font-bold flex items-center justify-center">
                            {tpl.kind === 'fx' ? 'fx' : '→'}
                          </span>
                        </div>
                      </>
                    )}
                  </div>
                  <div className="mt-1 text-[10.5px] text-slate-200 group-hover:text-white leading-tight line-clamp-2">
                    {tpl.title}
                  </div>
                </button>
              ))}
            </div>

            <div className="mt-4">
              <div className="flex items-center justify-between border-b border-[#2A2A2A] pb-1.5 mb-3">
                <div className="flex items-center gap-4 text-xs">
                  <span className="text-white font-semibold border-b-2 border-[#21A366] pb-1.5 -mb-1.5">
                    Récent
                  </span>
                  <span className="text-slate-400">Favoris</span>
                </div>
                <button
                  type="button"
                  onClick={() => onInspectControl('file-open')}
                  className="text-[11px] text-[#4ADE80] hover:underline cursor-pointer"
                >
                  Autres classeurs →
                </button>
              </div>

              <div className="space-y-1.5">
                {[
                  { name: 'Notes_Classe_Cours.xlsx', folder: 'Documents » Cours Excel 2024' },
                  { name: 'Budget_Etablissement_2024.xlsx', folder: 'Documents » Administration' },
                ].map((doc) => (
                  <button
                    key={doc.name}
                    type="button"
                    onClick={() => onInspectControl('file-open')}
                    className="w-full flex items-center justify-between gap-3 px-2.5 py-2 rounded bg-[#1E1E1E] hover:bg-[#282828] border border-[#2D2D2D] text-left transition-colors cursor-pointer"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <FileSpreadsheet className="w-4 h-4 text-[#21A366] shrink-0" aria-hidden="true" />
                      <div className="min-w-0">
                        <div className="text-xs font-medium text-slate-100 truncate">
                          {doc.name}
                        </div>
                        <div className="text-[10.5px] text-slate-400 truncate">
                          {doc.folder}
                        </div>
                      </div>
                    </div>
                    <span className="text-[10.5px] text-slate-400 shrink-0">Aujourd’hui</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="max-w-xl">
            <p className="text-xs font-medium text-[#4ADE80] mb-1">
              Microsoft Excel LTSC Professionnel Plus 2024 · Backstage
            </p>
            <h2 className="text-lg sm:text-xl font-semibold text-white mb-2">
              {activeBackstageDoc?.name ?? 'Menu Fichier'}
            </h2>
            <p className="text-xs text-slate-400 leading-relaxed mb-5">
              Gestion globale du classeur (.xlsx) — enregistrement, impression, exportation et paramètres.
            </p>

            {/* Visual Schematic Preview of Backstage Screen */}
            <div className="pt-4 border-t border-[#2C2C2C]">
              <h3 className="text-xs font-semibold text-slate-300 mb-3">
                Aperçu de cet écran Backstage
              </h3>
              {selectedControlId === 'file-print' ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs text-slate-300">
                  <div className="space-y-2 border border-[#333333] rounded-lg p-3 bg-[#1E1E1E]">
                    <div className="font-semibold text-white">Paramètres d’impression</div>
                    <div>Copies : 1 · Imprimante : Salle Info</div>
                    <div>Imprimer les feuilles actives</div>
                    <div>Orientation : Paysage</div>
                    <div>Mise à l’échelle : Ajuster toutes les colonnes</div>
                  </div>
                  <div className="border border-[#333333] rounded-lg p-3 bg-[#1E1E1E] flex flex-col items-center justify-center min-h-[120px]">
                    <div className="w-28 h-20 border border-slate-500 rounded-sm p-2 bg-white flex flex-col gap-1">
                      <div className="h-2 bg-[#107C41]/40 rounded-sm w-3/4" />
                      <div className="h-1.5 bg-slate-300 rounded-sm w-full" />
                      <div className="h-1.5 bg-slate-300 rounded-sm w-full" />
                      <div className="h-1.5 bg-slate-300 rounded-sm w-5/6" />
                    </div>
                    <span className="mt-2 text-[11px] text-slate-400">
                      Aperçu avant impression — Page 1 sur 1
                    </span>
                  </div>
                </div>
              ) : selectedControlId === 'file-new' ? (
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs">
                  {['Nouveau classeur', 'Budget mensuel', 'Suivi des notes'].map((tpl) => (
                    <button
                      key={tpl}
                      type="button"
                      onClick={() => onInspectControl('file-new')}
                      className="border border-[#333333] rounded-lg p-3 text-left hover:border-[#21A366] transition-colors cursor-pointer bg-[#1E1E1E]"
                    >
                      <div className="h-10 border border-slate-600 bg-white rounded-sm mb-2 p-1.5 flex flex-col gap-1">
                        <div className="h-1.5 bg-[#107C41]/50 w-2/3" />
                        <div className="h-1 bg-slate-300 w-full" />
                      </div>
                      <div className="font-medium text-slate-100">{tpl}</div>
                    </button>
                  ))}
                </div>
              ) : selectedControlId === 'file-account' ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-slate-300">
                  <div className="border border-[#333333] rounded-lg p-3.5 bg-[#1E1E1E]">
                    <div className="font-semibold text-[#4ADE80] mb-1">
                      Produit activé
                    </div>
                    <div className="font-semibold text-white">
                      Microsoft Office LTSC Professionnel Plus 2024
                    </div>
                    <div className="text-[11px] text-slate-400 mt-1">
                      Excel Plus 2024 · Interface Fluent (Français)
                    </div>
                  </div>
                  <div className="border border-[#333333] rounded-lg p-3.5 bg-[#1E1E1E]">
                    <div className="font-semibold text-white mb-1">
                      Thème Office 2024
                    </div>
                    <div>Thème actuel : Noir (Interface sombre Excel 2024)</div>
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-slate-300">
                  <div className="border border-[#333333] rounded-lg p-3 bg-[#1E1E1E]">
                    <div className="font-semibold text-white mb-1">Portée du menu Fichier</div>
                    <div>Les actions de « Fichier » s’appliquent à tout le classeur .xlsx (sauvegarde, PDF, impression, verrouillage).</div>
                  </div>
                  <div className="border border-[#333333] rounded-lg p-3 bg-[#1E1E1E]">
                    <div className="font-semibold text-white mb-1">Astuce</div>
                    <div>Cliquez sur n’importe quelle commande à gauche pour lire son explication en arabe.</div>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
