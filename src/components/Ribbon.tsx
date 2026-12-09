import React, { useEffect, useRef, useState } from 'react';
import {
  Accessibility,
  AlignCenter,
  AlignJustify,
  AlignLeft,
  AlignRight,
  ArrowDownAZ,
  ArrowLeftRight,
  ArrowUpDown,
  ArrowUpRight,
  ArrowUpZA,
  BarChart3,
  BookOpen,
  Box,
  Calculator,
  Calendar,
  Camera,
  CheckCircle2,
  CheckSquare,
  ChevronDown,
  CircleDashed,
  Clipboard,
  Clock,
  Columns3,
  Copy,
  Database,
  Eraser,
  Euro,
  Eye,
  EyeOff,
  FileDown,
  FileSignature,
  FileSpreadsheet,
  FileText,
  Filter,
  FlaskConical,
  FolderTree,
  FunctionSquare,
  GitBranch,
  Globe,
  Grid3X3,
  Hash,
  Heading,
  HelpCircle,
  Image,
  IndentDecrease,
  IndentIncrease,
  Languages,
  Layers,
  LayoutGrid,
  LineChart,
  Link2,
  ListChecks,
  Lock,
  Maximize2,
  Merge,
  MessageSquare,
  MessageSquarePlus,
  Monitor,
  MousePointer,
  PaintBucket,
  Paintbrush,
  Palette,
  PanelTop,
  Percent,
  PieChart,
  PlayCircle,
  Plus,
  Printer,
  Redo2,
  RefreshCw,
  RotateCw,
  Ruler,
  Scaling,
  ScatterChart,
  Scissors,
  Search,
  Shapes,
  Share2,
  Sheet,
  ShieldCheck,
  Sigma,
  SlidersHorizontal,
  Sparkles,
  SpellCheck,
  Split,
  SquareCode,
  Table,
  TableProperties,
  Trash2,
  TrendingUp,
  Type,
  Undo2,
  Ungroup,
  Wand2,
  WrapText,
  ZoomIn,
} from 'lucide-react';
import { RIBBON_TABS } from '../data/excelCatalog';
import { RibbonTabId } from '../types/excel';
import { getControlById, getSubmenuControls } from '../utils/catalogHelpers';

interface RibbonProps {
  activeTab: RibbonTabId;
  backstageOpen: boolean;
  selectedControlId: string;
  onSelectTab: (tabId: RibbonTabId) => void;
  onInspectControl: (controlId: string) => void;
}

interface DropdownAnchor {
  id: string;
  left: number;
  top: number;
}

interface BtnBaseProps {
  id: string;
  label: string;
  icon: React.ReactNode;
  hasDropdown?: boolean;
  selectedControlId: string;
  openDropdownId: string | null;
  onControlClick: (
    controlId: string,
    hasSubmenu: boolean,
    el?: HTMLElement | null,
  ) => void;
}

function LargeBtn({
  id,
  label,
  icon,
  hasDropdown = false,
  selectedControlId,
  openDropdownId,
  onControlClick,
}: BtnBaseProps) {
  const active = selectedControlId === id || openDropdownId === id;
  return (
    <button
      type="button"
      onClick={(e) => onControlClick(id, hasDropdown, e.currentTarget)}
      aria-pressed={active}
      aria-expanded={hasDropdown ? openDropdownId === id : undefined}
      className={`flex flex-col items-center justify-center gap-1 px-1.5 py-1 rounded-md min-w-[42px] h-[60px] text-[10.5px] leading-tight transition-colors cursor-pointer shrink-0 ${
        active
          ? 'bg-[#163826] text-[#4ADE80] ring-2 ring-[#21A366]'
          : 'text-slate-100 hover:bg-[#363636]'
      }`}
    >
      <span className="shrink-0">{icon}</span>
      <span className="text-center font-medium whitespace-nowrap flex items-center gap-0.5">
        <span>{label}</span>
        {hasDropdown && (
          <ChevronDown className="w-2.5 h-2.5 opacity-70" aria-hidden="true" />
        )}
      </span>
    </button>
  );
}

function SmallBtn({
  id,
  label,
  icon,
  hasDropdown = false,
  selectedControlId,
  openDropdownId,
  onControlClick,
}: BtnBaseProps) {
  const active = selectedControlId === id || openDropdownId === id;
  return (
    <button
      type="button"
      onClick={(e) => onControlClick(id, hasDropdown, e.currentTarget)}
      aria-pressed={active}
      aria-expanded={hasDropdown ? openDropdownId === id : undefined}
      className={`flex items-center gap-1 px-1.5 py-0.5 h-[20px] rounded-md text-[10.5px] font-medium whitespace-nowrap transition-colors cursor-pointer w-full ${
        active
          ? 'bg-[#163826] text-[#4ADE80] ring-2 ring-[#21A366]'
          : 'text-slate-100 hover:bg-[#363636]'
      }`}
    >
      <span className="shrink-0">{icon}</span>
      <span>{label}</span>
      {hasDropdown && (
        <ChevronDown className="w-2.5 h-2.5 opacity-70 ml-auto" aria-hidden="true" />
      )}
    </button>
  );
}

function IconBtn({
  id,
  label,
  icon,
  hasDropdown = false,
  selectedControlId,
  openDropdownId,
  onControlClick,
}: BtnBaseProps) {
  const active = selectedControlId === id || openDropdownId === id;
  return (
    <button
      type="button"
      onClick={(e) => onControlClick(id, hasDropdown, e.currentTarget)}
      aria-label={label}
      aria-pressed={active}
      aria-expanded={hasDropdown ? openDropdownId === id : undefined}
      title={label}
      className={`flex items-center justify-center gap-0.5 h-6 px-1.5 rounded-md text-xs transition-colors cursor-pointer shrink-0 ${
        active
          ? 'bg-[#163826] text-[#4ADE80] ring-2 ring-[#21A366]'
          : 'text-slate-100 hover:bg-[#363636]'
      }`}
    >
      {icon}
      {hasDropdown && (
        <ChevronDown className="w-2.5 h-2.5 opacity-60" aria-hidden="true" />
      )}
    </button>
  );
}

function PenTile({
  id,
  label,
  bodyColor,
  tipColor,
  isHighlighter = false,
  isPencil = false,
  selectedControlId,
  onControlClick,
}: {
  id: string;
  label: string;
  bodyColor: string;
  tipColor: string;
  isHighlighter?: boolean;
  isPencil?: boolean;
  selectedControlId: string;
  onControlClick: (controlId: string, hasSubmenu: boolean) => void;
}) {
  const active = selectedControlId === id;
  return (
    <button
      type="button"
      onClick={() => onControlClick(id, false)}
      aria-label={label}
      title={label}
      className={`flex flex-col items-center justify-end w-7 h-[58px] pb-1 rounded-md transition-colors cursor-pointer shrink-0 ${
        active
          ? 'bg-[#163826] ring-2 ring-[#21A366]'
          : 'hover:bg-[#363636]'
      }`}
    >
      <div className="flex flex-col items-center">
        <div
          className={`${isHighlighter ? 'w-3.5 h-7' : 'w-2.5 h-7'} rounded-t-xs border border-white/25`}
          style={{ backgroundColor: bodyColor }}
        />
        <div
          className={`w-0 h-0 border-l-transparent border-r-transparent border-t-[9px] ${
            isHighlighter
              ? 'border-l-[6px] border-r-[6px]'
              : isPencil
                ? 'border-l-[5px] border-r-[5px]'
                : 'border-l-[5px] border-r-[5px]'
          }`}
          style={{ borderTopColor: tipColor }}
        />
      </div>
    </button>
  );
}

function Group({
  title,
  dialogId,
  selectedControlId,
  onDialogClick,
  children,
}: {
  title: string;
  dialogId?: string;
  selectedControlId: string;
  onDialogClick: (controlId: string) => void;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col justify-between px-1.5 border-r border-[#3B3B3B] last:border-r-0 shrink-0 h-[80px]">
      <div className="flex items-center gap-0.5 h-[62px]">{children}</div>
      <div className="flex items-center justify-center gap-1 relative h-4">
        <span className="text-[10px] text-slate-300/90 font-medium whitespace-nowrap">
          {title}
        </span>
        {dialogId && (
          <button
            type="button"
            onClick={() => onDialogClick(dialogId)}
            aria-label={`Paramètres ${title}`}
            aria-pressed={selectedControlId === dialogId}
            title={`Paramètres ${title}`}
            className={`p-0.5 rounded transition-colors cursor-pointer ${
              selectedControlId === dialogId
                ? 'bg-[#21A366] text-white'
                : 'text-slate-400 hover:text-white hover:bg-[#3B3B3B]'
            }`}
          >
            <ArrowUpRight className="w-2.5 h-2.5" aria-hidden="true" />
          </button>
        )}
      </div>
    </div>
  );
}

export function Ribbon({
  activeTab,
  backstageOpen,
  selectedControlId,
  onSelectTab,
  onInspectControl,
}: RibbonProps) {
  const [dropdownAnchor, setDropdownAnchor] = useState<DropdownAnchor | null>(null);
  const ribbonRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setDropdownAnchor(null);
  }, [activeTab, backstageOpen]);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (ribbonRef.current && !ribbonRef.current.contains(e.target as Node)) {
        setDropdownAnchor(null);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const openDropdownId = dropdownAnchor?.id ?? null;

  const handleControlClick = (
    controlId: string,
    hasSubmenu = false,
    el?: HTMLElement | null,
  ) => {
    onInspectControl(controlId);
    if (hasSubmenu && el) {
      if (dropdownAnchor?.id === controlId) {
        setDropdownAnchor(null);
      } else {
        const rect = el.getBoundingClientRect();
        const clampedLeft = Math.min(rect.left, window.innerWidth - 250);
        setDropdownAnchor({
          id: controlId,
          left: Math.max(8, clampedLeft),
          top: rect.bottom + 4,
        });
      }
    } else {
      setDropdownAnchor(null);
    }
  };

  const handleDialogClick = (controlId: string) => {
    onInspectControl(controlId);
    setDropdownAnchor(null);
  };

  const sharedBtnProps = {
    selectedControlId,
    openDropdownId,
    onControlClick: handleControlClick,
  };

  const activeDropdownParent = dropdownAnchor
    ? getControlById(dropdownAnchor.id)
    : undefined;
  const activeDropdownItems = activeDropdownParent
    ? getSubmenuControls(activeDropdownParent)
    : [];

  return (
    <div ref={ribbonRef} className="bg-[#0A0A0A] select-none relative">
      {/* Ribbon Tab Strip + Partager Button (Microsoft Excel 2024 Black Theme) */}
      <div className="flex items-center justify-between gap-2 px-2 pt-0.5 pb-1 bg-[#0A0A0A]">
        <div
          role="tablist"
          aria-label="Onglets du ruban Excel"
          className="flex items-center gap-0.5 overflow-x-auto min-w-0"
        >
          {RIBBON_TABS.map((tab) => {
            const isFile = tab.id === 'file';
            const isCurrent =
              (isFile && backstageOpen) || (!isFile && !backstageOpen && activeTab === tab.id);

            if (isFile) {
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isCurrent}
                  onClick={() => onSelectTab('file')}
                  className={`px-3 py-1 text-xs rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isCurrent
                      ? 'bg-[#107C41] text-white font-semibold'
                      : 'text-slate-200 font-normal hover:bg-white/10 hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              );
            }

            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isCurrent}
                onClick={() => onSelectTab(tab.id)}
                className={`px-2.5 py-1 text-xs rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer relative ${
                  isCurrent
                    ? 'text-white font-semibold after:content-[""] after:absolute after:bottom-0 after:left-2 after:right-2 after:h-[2.5px] after:rounded-full after:bg-[#21A366]'
                    : 'text-slate-300 font-normal hover:bg-white/10 hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => handleControlClick('file-share', false)}
          aria-label="Partager le classeur"
          aria-pressed={selectedControlId === 'file-share'}
          className={`hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-[5px] text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
            selectedControlId === 'file-share'
              ? 'bg-[#21A366] text-white ring-2 ring-white/70'
              : 'bg-[#107C41] hover:bg-[#148E4B] text-white'
          }`}
        >
          <Share2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span>Partager</span>
          <ChevronDown className="w-3 h-3 opacity-80" aria-hidden="true" />
        </button>
      </div>

      {/* Fluent Floating Dark Ribbon Card Container (Excel 2024 Black Theme) */}
      {!backstageOpen && (
        <div className="mx-1.5 mb-1.5 rounded-lg bg-[#262626] border border-[#3B3B3B] shadow-sm relative flex items-center">
          <div
            role="tabpanel"
            aria-label={`Commandes de l’onglet ${activeTab}`}
            className="flex-1 px-1.5 py-1 flex items-center overflow-x-auto excel-scroll"
          >
            {activeTab === 'home' && (
              <>
                <Group title="Presse-papiers" dialogId="home-clipboard-dialog" selectedControlId={selectedControlId} onDialogClick={handleDialogClick}>
                  <LargeBtn
                    id="home-paste"
                    label="Coller"
                    hasDropdown
                    icon={<Clipboard className="w-4 h-4 text-amber-400" aria-hidden="true" />}
                    {...sharedBtnProps}
                  />
                  <div className="flex flex-col gap-0.5">
                    <SmallBtn
                      id="home-cut"
                      label="Couper"
                      icon={<Scissors className="w-3 h-3 text-slate-300" aria-hidden="true" />}
                      {...sharedBtnProps}
                    />
                    <SmallBtn
                      id="home-copy"
                      label="Copier"
                      icon={<Copy className="w-3 h-3 text-sky-400" aria-hidden="true" />}
                      {...sharedBtnProps}
                    />
                    <SmallBtn
                      id="home-format-painter"
                      label="Repr. forme"
                      icon={<Paintbrush className="w-3 h-3 text-amber-400" aria-hidden="true" />}
                      {...sharedBtnProps}
                    />
                  </div>
                </Group>

                <Group title="Police" dialogId="home-font-dialog" selectedControlId={selectedControlId} onDialogClick={handleDialogClick}>
                  <div className="flex flex-col gap-1">
                    <div className="flex items-center gap-0.5">
                      <button
                        type="button"
                        onClick={() => handleControlClick('home-font-family')}
                        aria-label="Police Aptos Narrow"
                        aria-pressed={selectedControlId === 'home-font-family'}
                        className={`flex items-center justify-between gap-1 px-1.5 h-6 w-24 border rounded text-[10.5px] bg-[#1B1B1B] cursor-pointer ${
                          selectedControlId === 'home-font-family'
                            ? 'border-[#21A366] ring-1 ring-[#21A366] text-[#4ADE80] font-semibold'
                            : 'border-[#454545] text-slate-100 hover:border-[#606060]'
                        }`}
                      >
                        <span className="truncate">Aptos Narrow</span>
                        <ChevronDown className="w-2.5 h-2.5 text-slate-400 shrink-0" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleControlClick('home-font-size')}
                        aria-label="Taille de police 11"
                        aria-pressed={selectedControlId === 'home-font-size'}
                        className={`flex items-center justify-between gap-0.5 px-1.5 h-6 w-10 border rounded text-[10.5px] tabular-nums bg-[#1B1B1B] cursor-pointer ${
                          selectedControlId === 'home-font-size'
                            ? 'border-[#21A366] ring-1 ring-[#21A366] text-[#4ADE80] font-semibold'
                            : 'border-[#454545] text-slate-100 hover:border-[#606060]'
                        }`}
                      >
                        <span>11</span>
                        <ChevronDown className="w-2.5 h-2.5 text-slate-400 shrink-0" aria-hidden="true" />
                      </button>
                      <IconBtn
                        id="home-increase-font"
                        label="Agrandir la police"
                        icon={<span className="text-[10px] font-bold">A^</span>}
                        {...sharedBtnProps}
                      />
                      <IconBtn
                        id="home-decrease-font"
                        label="Réduire la police"
                        icon={<span className="text-[9.5px] font-semibold">Av</span>}
                        {...sharedBtnProps}
                      />
                    </div>

                    <div className="flex items-center gap-0.5">
                      <IconBtn
                        id="home-bold"
                        label="Gras (G)"
                        icon={<span className="font-bold text-xs font-serif">G</span>}
                        {...sharedBtnProps}
                      />
                      <IconBtn
                        id="home-italic"
                        label="Italique (I)"
                        icon={<span className="italic text-xs font-serif font-semibold">I</span>}
                        {...sharedBtnProps}
                      />
                      <IconBtn
                        id="home-underline"
                        label="Souligné (S)"
                        icon={<span className="underline text-xs font-serif font-semibold">S</span>}
                        {...sharedBtnProps}
                      />
                      <div className="w-px h-4 bg-[#3B3B3B] mx-0.5" />
                      <IconBtn
                        id="home-borders"
                        label="Bordures"
                        hasDropdown
                        icon={<Grid3X3 className="w-3.5 h-3.5 text-slate-200" aria-hidden="true" />}
                        {...sharedBtnProps}
                      />
                      <IconBtn
                        id="home-fill-color"
                        label="Couleur de remplissage"
                        icon={<PaintBucket className="w-3.5 h-3.5 text-amber-400" aria-hidden="true" />}
                        {...sharedBtnProps}
                      />
                      <IconBtn
                        id="home-font-color"
                        label="Couleur de police"
                        icon={<Type className="w-3.5 h-3.5 text-rose-400" aria-hidden="true" />}
                        {...sharedBtnProps}
                      />
                    </div>
                  </div>
                </Group>

                <Group title="Alignement" dialogId="home-format-cells-align" selectedControlId={selectedControlId} onDialogClick={handleDialogClick}>
                  <div className="flex flex-col gap-1">
                    <div className="flex items-center gap-0.5">
                      <IconBtn
                        id="home-align-top"
                        label="Aligner en haut"
                        icon={<AlignJustify className="w-3 h-3 -translate-y-0.5" aria-hidden="true" />}
                        {...sharedBtnProps}
                      />
                      <IconBtn
                        id="home-align-middle"
                        label="Aligner au milieu"
                        icon={<AlignJustify className="w-3 h-3" aria-hidden="true" />}
                        {...sharedBtnProps}
                      />
                      <IconBtn
                        id="home-align-bottom"
                        label="Aligner en bas"
                        icon={<AlignJustify className="w-3 h-3 translate-y-0.5" aria-hidden="true" />}
                        {...sharedBtnProps}
                      />
                      <div className="w-px h-4 bg-[#3B3B3B] mx-0.5" />
                      <IconBtn
                        id="home-orientation"
                        label="Orientation"
                        icon={<ArrowUpDown className="w-3 h-3 rotate-45" aria-hidden="true" />}
                        {...sharedBtnProps}
                      />
                    </div>
                    <div className="flex items-center gap-0.5">
                      <IconBtn
                        id="home-align-left"
                        label="Aligner à gauche"
                        icon={<AlignLeft className="w-3 h-3" aria-hidden="true" />}
                        {...sharedBtnProps}
                      />
                      <IconBtn
                        id="home-align-center"
                        label="Centrer"
                        icon={<AlignCenter className="w-3 h-3" aria-hidden="true" />}
                        {...sharedBtnProps}
                      />
                      <IconBtn
                        id="home-align-right"
                        label="Aligner à droite"
                        icon={<AlignRight className="w-3 h-3" aria-hidden="true" />}
                        {...sharedBtnProps}
                      />
                      <div className="w-px h-4 bg-[#3B3B3B] mx-0.5" />
                      <IconBtn
                        id="home-decrease-indent"
                        label="Diminuer le retrait"
                        icon={<IndentDecrease className="w-3 h-3" aria-hidden="true" />}
                        {...sharedBtnProps}
                      />
                      <IconBtn
                        id="home-increase-indent"
                        label="Augmenter le retrait"
                        icon={<IndentIncrease className="w-3 h-3" aria-hidden="true" />}
                        {...sharedBtnProps}
                      />
                    </div>
                  </div>
                  <div className="flex flex-col gap-0.5 ml-0.5">
                    <SmallBtn
                      id="home-wrap-text"
                      label="Renvoyer à la ligne"
                      icon={<WrapText className="w-3 h-3 text-sky-400" aria-hidden="true" />}
                      {...sharedBtnProps}
                    />
                    <SmallBtn
                      id="home-merge-center"
                      label="Fusionner et centrer"
                      hasDropdown
                      icon={<Merge className="w-3 h-3 text-sky-400" aria-hidden="true" />}
                      {...sharedBtnProps}
                    />
                  </div>
                </Group>

                <Group title="Nombre" dialogId="home-number-dialog" selectedControlId={selectedControlId} onDialogClick={handleDialogClick}>
                  <div className="flex flex-col gap-1">
                    <button
                      type="button"
                      onClick={() => handleControlClick('home-number-format')}
                      aria-label="Format de nombre Standard"
                      aria-pressed={selectedControlId === 'home-number-format'}
                      className={`flex items-center justify-between gap-1 px-1.5 h-6 w-24 border rounded text-[10.5px] bg-[#1B1B1B] cursor-pointer ${
                        selectedControlId === 'home-number-format'
                          ? 'border-[#21A366] ring-1 ring-[#21A366] text-[#4ADE80] font-semibold'
                          : 'border-[#454545] text-slate-100 hover:border-[#606060]'
                      }`}
                    >
                      <span>Standard</span>
                      <ChevronDown className="w-2.5 h-2.5 text-slate-400 shrink-0" aria-hidden="true" />
                    </button>
                    <div className="flex items-center gap-0.5">
                      <IconBtn
                        id="home-accounting"
                        label="Format Nombre Comptabilité (€)"
                        icon={<Euro className="w-3 h-3 text-amber-400" aria-hidden="true" />}
                        {...sharedBtnProps}
                      />
                      <IconBtn
                        id="home-percent"
                        label="Style de pourcentage"
                        icon={<Percent className="w-3 h-3" aria-hidden="true" />}
                        {...sharedBtnProps}
                      />
                      <IconBtn
                        id="home-comma"
                        label="Séparateur de milliers"
                        icon={<span className="font-mono font-bold text-[10px]">000</span>}
                        {...sharedBtnProps}
                      />
                      <div className="w-px h-4 bg-[#3B3B3B] mx-0.5" />
                      <IconBtn
                        id="home-increase-decimal"
                        label="Ajouter une décimale"
                        icon={<span className="font-mono text-[9.5px] font-semibold text-sky-400">.0→.00</span>}
                        {...sharedBtnProps}
                      />
                      <IconBtn
                        id="home-decrease-decimal"
                        label="Réduire les décimales"
                        icon={<span className="font-mono text-[9.5px] font-semibold text-sky-400">.00→.0</span>}
                        {...sharedBtnProps}
                      />
                    </div>
                  </div>
                </Group>

                <Group title="Styles" selectedControlId={selectedControlId} onDialogClick={handleDialogClick}>
                  <LargeBtn
                    id="home-conditional-formatting"
                    label="Mise en forme"
                    hasDropdown
                    icon={<SlidersHorizontal className="w-4 h-4 text-rose-400" aria-hidden="true" />}
                    {...sharedBtnProps}
                  />
                  <LargeBtn
                    id="home-format-table"
                    label="Mettre sous forme"
                    icon={<Table className="w-4 h-4 text-sky-400" aria-hidden="true" />}
                    {...sharedBtnProps}
                  />
                  <LargeBtn
                    id="home-cell-styles"
                    label="Styles de cellules"
                    icon={<Palette className="w-4 h-4 text-emerald-400" aria-hidden="true" />}
                    {...sharedBtnProps}
                  />
                </Group>

                <Group title="Cellules" selectedControlId={selectedControlId} onDialogClick={handleDialogClick}>
                  <LargeBtn
                    id="home-insert-cells"
                    label="Insérer"
                    icon={<TableProperties className="w-4 h-4 text-emerald-400" aria-hidden="true" />}
                    {...sharedBtnProps}
                  />
                  <LargeBtn
                    id="home-delete-cells"
                    label="Supprimer"
                    icon={<Trash2 className="w-4 h-4 text-rose-400" aria-hidden="true" />}
                    {...sharedBtnProps}
                  />
                  <LargeBtn
                    id="home-format-cells"
                    label="Format"
                    icon={<Columns3 className="w-4 h-4 text-sky-400" aria-hidden="true" />}
                    {...sharedBtnProps}
                  />
                </Group>

                <Group title="Édition" selectedControlId={selectedControlId} onDialogClick={handleDialogClick}>
                  <div className="flex flex-col gap-0.5">
                    <SmallBtn
                      id="home-autosum"
                      label="Somme automatique"
                      hasDropdown
                      icon={<Sigma className="w-3 h-3 text-amber-400" aria-hidden="true" />}
                      {...sharedBtnProps}
                    />
                    <SmallBtn
                      id="home-fill"
                      label="Recopier"
                      icon={<ArrowDownAZ className="w-3 h-3 text-sky-400" aria-hidden="true" />}
                      {...sharedBtnProps}
                    />
                    <SmallBtn
                      id="home-clear"
                      label="Effacer"
                      icon={<Eraser className="w-3 h-3 text-fuchsia-400" aria-hidden="true" />}
                      {...sharedBtnProps}
                    />
                  </div>
                  <LargeBtn
                    id="home-sort-filter"
                    label="Trier et filtrer"
                    hasDropdown
                    icon={<Filter className="w-4 h-4 text-sky-400" aria-hidden="true" />}
                    {...sharedBtnProps}
                  />
                  <LargeBtn
                    id="home-find-select"
                    label="Rechercher"
                    icon={<Search className="w-4 h-4 text-slate-200" aria-hidden="true" />}
                    {...sharedBtnProps}
                  />
                </Group>

                <Group title="Compléments" selectedControlId={selectedControlId} onDialogClick={handleDialogClick}>
                  <LargeBtn
                    id="home-addins"
                    label="Compléments"
                    icon={<LayoutGrid className="w-4 h-4 text-orange-400" aria-hidden="true" />}
                    {...sharedBtnProps}
                  />
                </Group>
              </>
            )}

            {activeTab === 'insert' && (
              <>
                <Group title="Tableaux" selectedControlId={selectedControlId} onDialogClick={handleDialogClick}>
                  <LargeBtn
                    id="insert-pivottable"
                    label="Tableau croisé"
                    icon={<TableProperties className="w-4 h-4 text-emerald-400" aria-hidden="true" />}
                    {...sharedBtnProps}
                  />
                  <LargeBtn
                    id="insert-rec-pivottables"
                    label="Croisés recom."
                    icon={<Sparkles className="w-4 h-4 text-amber-400" aria-hidden="true" />}
                    {...sharedBtnProps}
                  />
                  <LargeBtn
                    id="insert-table"
                    label="Tableau"
                    icon={<Table className="w-4 h-4 text-sky-400" aria-hidden="true" />}
                    {...sharedBtnProps}
                  />
                </Group>

                <Group title="Illustrations" selectedControlId={selectedControlId} onDialogClick={handleDialogClick}>
                  <LargeBtn
                    id="insert-pictures"
                    label="Images"
                    icon={<Image className="w-4 h-4 text-emerald-400" aria-hidden="true" />}
                    {...sharedBtnProps}
                  />
                  <LargeBtn
                    id="insert-shapes"
                    label="Formes"
                    icon={<Shapes className="w-4 h-4 text-sky-400" aria-hidden="true" />}
                    {...sharedBtnProps}
                  />
                  <LargeBtn
                    id="insert-icons"
                    label="Icônes"
                    icon={<CheckCircle2 className="w-4 h-4 text-slate-200" aria-hidden="true" />}
                    {...sharedBtnProps}
                  />
                  <div className="flex flex-col gap-0.5">
                    <SmallBtn
                      id="insert-3d-models"
                      label="Modèles 3D"
                      icon={<Box className="w-3 h-3 text-sky-400" aria-hidden="true" />}
                      {...sharedBtnProps}
                    />
                    <SmallBtn
                      id="insert-smartart"
                      label="SmartArt"
                      icon={<GitBranch className="w-3 h-3 text-emerald-400" aria-hidden="true" />}
                      {...sharedBtnProps}
                    />
                    <SmallBtn
                      id="insert-screenshot"
                      label="Capture"
                      icon={<Camera className="w-3 h-3 text-slate-300" aria-hidden="true" />}
                      {...sharedBtnProps}
                    />
                  </div>
                </Group>

                <Group title="Graphiques" selectedControlId={selectedControlId} onDialogClick={handleDialogClick}>
                  <LargeBtn
                    id="insert-rec-charts"
                    label="Graph. recom."
                    icon={<BarChart3 className="w-4 h-4 text-emerald-400" aria-hidden="true" />}
                    {...sharedBtnProps}
                  />
                  <div className="flex flex-col gap-0.5">
                    <div className="flex items-center gap-0.5">
                      <IconBtn
                        id="insert-column-chart"
                        label="Histogramme ou graphique à barres"
                        icon={<BarChart3 className="w-3.5 h-3.5 text-sky-400" aria-hidden="true" />}
                        {...sharedBtnProps}
                      />
                      <IconBtn
                        id="insert-line-chart"
                        label="Courbe ou graphique en aires"
                        icon={<LineChart className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />}
                        {...sharedBtnProps}
                      />
                    </div>
                    <div className="flex items-center gap-0.5">
                      <IconBtn
                        id="insert-pie-chart"
                        label="Graphique en secteurs / anneau"
                        icon={<PieChart className="w-3.5 h-3.5 text-amber-400" aria-hidden="true" />}
                        {...sharedBtnProps}
                      />
                      <IconBtn
                        id="insert-scatter-chart"
                        label="Nuage de points (X, Y)"
                        icon={<ScatterChart className="w-3.5 h-3.5 text-rose-400" aria-hidden="true" />}
                        {...sharedBtnProps}
                      />
                    </div>
                  </div>
                  <LargeBtn
                    id="insert-maps"
                    label="Cartes"
                    icon={<Globe className="w-4 h-4 text-emerald-400" aria-hidden="true" />}
                    {...sharedBtnProps}
                  />
                  <LargeBtn
                    id="insert-pivotchart"
                    label="Graph. croisé"
                    icon={<TrendingUp className="w-4 h-4 text-sky-400" aria-hidden="true" />}
                    {...sharedBtnProps}
                  />
                </Group>

                <Group title="Graphiques sparkline" selectedControlId={selectedControlId} onDialogClick={handleDialogClick}>
                  <LargeBtn
                    id="insert-spark-line"
                    label="Courbe"
                    icon={<LineChart className="w-4 h-4 text-emerald-400" aria-hidden="true" />}
                    {...sharedBtnProps}
                  />
                  <LargeBtn
                    id="insert-spark-col"
                    label="Histogramme"
                    icon={<BarChart3 className="w-4 h-4 text-sky-400" aria-hidden="true" />}
                    {...sharedBtnProps}
                  />
                  <LargeBtn
                    id="insert-spark-winloss"
                    label="Concl. et pertes"
                    icon={<ArrowUpDown className="w-4 h-4 text-amber-400" aria-hidden="true" />}
                    {...sharedBtnProps}
                  />
                </Group>

                <Group title="Filtres" selectedControlId={selectedControlId} onDialogClick={handleDialogClick}>
                  <LargeBtn
                    id="insert-slicer"
                    label="Segment"
                    icon={<Filter className="w-4 h-4 text-sky-400" aria-hidden="true" />}
                    {...sharedBtnProps}
                  />
                  <LargeBtn
                    id="insert-timeline"
                    label="Chronologie"
                    icon={<Calendar className="w-4 h-4 text-amber-400" aria-hidden="true" />}
                    {...sharedBtnProps}
                  />
                </Group>

                <Group title="Liens" selectedControlId={selectedControlId} onDialogClick={handleDialogClick}>
                  <LargeBtn
                    id="insert-link"
                    label="Lien"
                    icon={<Link2 className="w-4 h-4 text-sky-400" aria-hidden="true" />}
                    {...sharedBtnProps}
                  />
                </Group>

                <Group title="Texte" selectedControlId={selectedControlId} onDialogClick={handleDialogClick}>
                  <LargeBtn
                    id="insert-textbox"
                    label="Zone de texte"
                    icon={<FileText className="w-4 h-4 text-slate-200" aria-hidden="true" />}
                    {...sharedBtnProps}
                  />
                  <LargeBtn
                    id="insert-header-footer"
                    label="En-tête/Pied"
                    icon={<PanelTop className="w-4 h-4 text-emerald-400" aria-hidden="true" />}
                    {...sharedBtnProps}
                  />
                  <LargeBtn
                    id="insert-wordart"
                    label="WordArt"
                    icon={<Type className="w-4 h-4 text-sky-400" aria-hidden="true" />}
                    {...sharedBtnProps}
                  />
                  <LargeBtn
                    id="insert-signature"
                    label="Signature"
                    icon={<FileSignature className="w-4 h-4 text-amber-400" aria-hidden="true" />}
                    {...sharedBtnProps}
                  />
                  <LargeBtn
                    id="insert-object"
                    label="Objet"
                    icon={<Layers className="w-4 h-4 text-slate-200" aria-hidden="true" />}
                    {...sharedBtnProps}
                  />
                </Group>

                <Group title="Symboles" selectedControlId={selectedControlId} onDialogClick={handleDialogClick}>
                  <LargeBtn
                    id="insert-equation"
                    label="Équation"
                    icon={<span className="text-base font-serif text-slate-100 leading-none">π</span>}
                    {...sharedBtnProps}
                  />
                  <LargeBtn
                    id="insert-symbol"
                    label="Symbole"
                    icon={<span className="text-base font-serif text-slate-100 leading-none">Ω</span>}
                    {...sharedBtnProps}
                  />
                </Group>
              </>
            )}

            {activeTab === 'draw' && (
              <>
                <Group title="Annuler" selectedControlId={selectedControlId} onDialogClick={handleDialogClick}>
                  <div className="flex flex-col gap-1">
                    <IconBtn
                      id="qat-undo"
                      label="Annuler"
                      icon={<Undo2 className="w-3.5 h-3.5 text-slate-200" aria-hidden="true" />}
                      {...sharedBtnProps}
                    />
                    <IconBtn
                      id="qat-redo"
                      label="Rétablir"
                      icon={<Redo2 className="w-3.5 h-3.5 text-slate-200" aria-hidden="true" />}
                      {...sharedBtnProps}
                    />
                  </div>
                </Group>

                <Group title="Outils de dessin" selectedControlId={selectedControlId} onDialogClick={handleDialogClick}>
                  <LargeBtn
                    id="draw-select"
                    label="Sélectionner"
                    icon={<MousePointer className="w-4 h-4 text-slate-200" aria-hidden="true" />}
                    {...sharedBtnProps}
                  />
                  <LargeBtn
                    id="draw-lasso"
                    label="Lasso"
                    icon={<CircleDashed className="w-4 h-4 text-sky-400" aria-hidden="true" />}
                    {...sharedBtnProps}
                  />
                  <LargeBtn
                    id="draw-eraser"
                    label="Gomme"
                    icon={<Eraser className="w-4 h-4 text-rose-400" aria-hidden="true" />}
                    {...sharedBtnProps}
                  />
                  {/* Visual Pen Gallery matching Excel 2024 Dessin tab */}
                  <div className="flex items-center gap-0.5 px-1 border-l border-[#3B3B3B] ml-0.5">
                    <PenTile
                      id="draw-pen"
                      label="Stylo"
                      bodyColor="#111827"
                      tipColor="#E2E8F0"
                      selectedControlId={selectedControlId}
                      onControlClick={handleControlClick}
                    />
                    <PenTile
                      id="draw-pen"
                      label="Stylo rouge"
                      bodyColor="#DC2626"
                      tipColor="#FCA5A5"
                      selectedControlId={selectedControlId}
                      onControlClick={handleControlClick}
                    />
                    <PenTile
                      id="draw-touch"
                      label="Crayon gris / Dessin tactile"
                      bodyColor="#94A3B8"
                      tipColor="#E2E8F0"
                      isPencil
                      selectedControlId={selectedControlId}
                      onControlClick={handleControlClick}
                    />
                    <PenTile
                      id="draw-highlighter"
                      label="Surligneur"
                      bodyColor="#FACC15"
                      tipColor="#FEF08A"
                      isHighlighter
                      selectedControlId={selectedControlId}
                      onControlClick={handleControlClick}
                    />
                    <PenTile
                      id="draw-pen"
                      label="Stylo bleu"
                      bodyColor="#2563EB"
                      tipColor="#93C5FD"
                      selectedControlId={selectedControlId}
                      onControlClick={handleControlClick}
                    />
                    <PenTile
                      id="draw-pen"
                      label="Stylo vert"
                      bodyColor="#16A34A"
                      tipColor="#86EFAC"
                      selectedControlId={selectedControlId}
                      onControlClick={handleControlClick}
                    />
                    <LargeBtn
                      id="draw-add-pen"
                      label="Ajouter"
                      icon={<Plus className="w-4 h-4 text-emerald-400" aria-hidden="true" />}
                      {...sharedBtnProps}
                    />
                  </div>
                </Group>

                <Group title="Convertir" selectedControlId={selectedControlId} onDialogClick={handleDialogClick}>
                  <LargeBtn
                    id="draw-ink-to-shape"
                    label="Entrée en forme"
                    icon={<Shapes className="w-4 h-4 text-sky-400" aria-hidden="true" />}
                    {...sharedBtnProps}
                  />
                  <LargeBtn
                    id="draw-ink-to-math"
                    label="Maths"
                    icon={<Sigma className="w-4 h-4 text-sky-400" aria-hidden="true" />}
                    {...sharedBtnProps}
                  />
                </Group>

                <Group title="Revoir" selectedControlId={selectedControlId} onDialogClick={handleDialogClick}>
                  <LargeBtn
                    id="draw-replay"
                    label="Revoir"
                    icon={<PlayCircle className="w-4 h-4 text-emerald-400" aria-hidden="true" />}
                    {...sharedBtnProps}
                  />
                </Group>

                <Group title="Aide" selectedControlId={selectedControlId} onDialogClick={handleDialogClick}>
                  <LargeBtn
                    id="draw-ink-help"
                    label="Aide manuscrite"
                    icon={<HelpCircle className="w-4 h-4 text-sky-400" aria-hidden="true" />}
                    {...sharedBtnProps}
                  />
                </Group>
              </>
            )}

            {activeTab === 'page-layout' && (
              <>
                <Group title="Thèmes" selectedControlId={selectedControlId} onDialogClick={handleDialogClick}>
                  <LargeBtn
                    id="page-themes"
                    label="Thèmes"
                    icon={<Palette className="w-4 h-4 text-emerald-400" aria-hidden="true" />}
                    {...sharedBtnProps}
                  />
                  <div className="flex flex-col gap-0.5">
                    <SmallBtn
                      id="page-theme-colors"
                      label="Couleurs"
                      icon={<PaintBucket className="w-3 h-3 text-amber-400" aria-hidden="true" />}
                      {...sharedBtnProps}
                    />
                    <SmallBtn
                      id="page-theme-fonts"
                      label="Polices"
                      icon={<Type className="w-3 h-3 text-slate-200" aria-hidden="true" />}
                      {...sharedBtnProps}
                    />
                    <SmallBtn
                      id="page-theme-effects"
                      label="Effets"
                      icon={<Sparkles className="w-3 h-3 text-sky-400" aria-hidden="true" />}
                      {...sharedBtnProps}
                    />
                  </div>
                </Group>

                <Group title="Mise en page" dialogId="page-margins" selectedControlId={selectedControlId} onDialogClick={handleDialogClick}>
                  <LargeBtn
                    id="page-margins"
                    label="Marges"
                    icon={<Ruler className="w-4 h-4 text-sky-400" aria-hidden="true" />}
                    {...sharedBtnProps}
                  />
                  <LargeBtn
                    id="page-orientation"
                    label="Orientation"
                    icon={<BookOpen className="w-4 h-4 text-slate-200" aria-hidden="true" />}
                    {...sharedBtnProps}
                  />
                  <LargeBtn
                    id="page-size"
                    label="Taille"
                    icon={<FileText className="w-4 h-4 text-slate-300" aria-hidden="true" />}
                    {...sharedBtnProps}
                  />
                  <LargeBtn
                    id="page-print-area"
                    label="ZoneImpr"
                    icon={<Printer className="w-4 h-4 text-emerald-400" aria-hidden="true" />}
                    {...sharedBtnProps}
                  />
                  <LargeBtn
                    id="page-breaks"
                    label="Sauts de page"
                    icon={<Split className="w-4 h-4 text-sky-400" aria-hidden="true" />}
                    {...sharedBtnProps}
                  />
                  <LargeBtn
                    id="page-background"
                    label="Arrière-plan"
                    icon={<Image className="w-4 h-4 text-emerald-400" aria-hidden="true" />}
                    {...sharedBtnProps}
                  />
                  <LargeBtn
                    id="page-print-titles"
                    label="Impr. titres"
                    icon={<Heading className="w-4 h-4 text-rose-400" aria-hidden="true" />}
                    {...sharedBtnProps}
                  />
                </Group>

                <Group title="Mise à l’échelle" dialogId="page-scale-width" selectedControlId={selectedControlId} onDialogClick={handleDialogClick}>
                  <LargeBtn
                    id="page-scale-width"
                    label="Largeur / Haut."
                    icon={<Scaling className="w-4 h-4 text-sky-400" aria-hidden="true" />}
                    {...sharedBtnProps}
                  />
                </Group>

                <Group title="Options de feuille" dialogId="page-gridlines-print" selectedControlId={selectedControlId} onDialogClick={handleDialogClick}>
                  <LargeBtn
                    id="page-rtl"
                    label="Droite à gauche"
                    icon={<ArrowLeftRight className="w-4 h-4 text-sky-400" aria-hidden="true" />}
                    {...sharedBtnProps}
                  />
                  <LargeBtn
                    id="page-gridlines-print"
                    label="Quadrillage / En-t."
                    icon={<Grid3X3 className="w-4 h-4 text-slate-200" aria-hidden="true" />}
                    {...sharedBtnProps}
                  />
                </Group>

                <Group title="Organiser" selectedControlId={selectedControlId} onDialogClick={handleDialogClick}>
                  <LargeBtn
                    id="page-arrange-forward"
                    label="Avancer"
                    icon={<Layers className="w-4 h-4 text-amber-400" aria-hidden="true" />}
                    {...sharedBtnProps}
                  />
                  <LargeBtn
                    id="page-arrange-backward"
                    label="Reculer"
                    icon={<Layers className="w-4 h-4 text-slate-300" aria-hidden="true" />}
                    {...sharedBtnProps}
                  />
                  <LargeBtn
                    id="page-selection-pane"
                    label="Volet Sél."
                    icon={<ListChecks className="w-4 h-4 text-amber-400" aria-hidden="true" />}
                    {...sharedBtnProps}
                  />
                  <LargeBtn
                    id="page-align"
                    label="Aligner"
                    icon={<AlignLeft className="w-4 h-4 text-sky-400" aria-hidden="true" />}
                    {...sharedBtnProps}
                  />
                  <LargeBtn
                    id="page-group"
                    label="Grouper"
                    icon={<Ungroup className="w-4 h-4 text-slate-200" aria-hidden="true" />}
                    {...sharedBtnProps}
                  />
                  <LargeBtn
                    id="page-rotate"
                    label="Rotation"
                    icon={<RotateCw className="w-4 h-4 text-slate-200" aria-hidden="true" />}
                    {...sharedBtnProps}
                  />
                </Group>
              </>
            )}

            {activeTab === 'formulas' && (
              <>
                <Group title="Bibliothèque de fonctions" selectedControlId={selectedControlId} onDialogClick={handleDialogClick}>
                  <LargeBtn
                    id="formulas-insert-fn"
                    label="Insérer fonct."
                    icon={<FunctionSquare className="w-4 h-4 text-emerald-400" aria-hidden="true" />}
                    {...sharedBtnProps}
                  />
                  <LargeBtn
                    id="formulas-autosum"
                    label="Somme auto"
                    icon={<Sigma className="w-4 h-4 text-amber-400" aria-hidden="true" />}
                    {...sharedBtnProps}
                  />
                  <LargeBtn
                    id="formulas-recent"
                    label="Récentes"
                    icon={<Calculator className="w-4 h-4 text-sky-400" aria-hidden="true" />}
                    {...sharedBtnProps}
                  />
                  <LargeBtn
                    id="formulas-financial"
                    label="Financier"
                    icon={<Euro className="w-4 h-4 text-emerald-400" aria-hidden="true" />}
                    {...sharedBtnProps}
                  />
                  <LargeBtn
                    id="formulas-logical"
                    label="Logique"
                    icon={<GitBranch className="w-4 h-4 text-purple-400" aria-hidden="true" />}
                    {...sharedBtnProps}
                  />
                  <LargeBtn
                    id="formulas-text"
                    label="Texte"
                    icon={<Type className="w-4 h-4 text-sky-400" aria-hidden="true" />}
                    {...sharedBtnProps}
                  />
                  <LargeBtn
                    id="formulas-date"
                    label="DateHeure"
                    icon={<Calendar className="w-4 h-4 text-rose-400" aria-hidden="true" />}
                    {...sharedBtnProps}
                  />
                  <LargeBtn
                    id="formulas-lookup"
                    label="Recherche & réf."
                    icon={<Search className="w-4 h-4 text-sky-400" aria-hidden="true" />}
                    {...sharedBtnProps}
                  />
                  <LargeBtn
                    id="formulas-math"
                    label="Maths & trigo"
                    icon={<Hash className="w-4 h-4 text-emerald-400" aria-hidden="true" />}
                    {...sharedBtnProps}
                  />
                  <LargeBtn
                    id="formulas-more"
                    label="Plus de fonct."
                    icon={<Sparkles className="w-4 h-4 text-amber-400" aria-hidden="true" />}
                    {...sharedBtnProps}
                  />
                </Group>

                <Group title="Noms définis" selectedControlId={selectedControlId} onDialogClick={handleDialogClick}>
                  <LargeBtn
                    id="formulas-name-manager"
                    label="Gest. noms"
                    icon={<FolderTree className="w-4 h-4 text-amber-400" aria-hidden="true" />}
                    {...sharedBtnProps}
                  />
                  <div className="flex flex-col gap-0.5">
                    <SmallBtn
                      id="formulas-define-name"
                      label="Définir un nom"
                      icon={<FileText className="w-3 h-3 text-sky-400" aria-hidden="true" />}
                      {...sharedBtnProps}
                    />
                    <SmallBtn
                      id="formulas-use-in-formula"
                      label="Dans formule"
                      icon={<FunctionSquare className="w-3 h-3 text-emerald-400" aria-hidden="true" />}
                      {...sharedBtnProps}
                    />
                    <SmallBtn
                      id="formulas-create-from-selection"
                      label="Depuis sélect."
                      icon={<Table className="w-3 h-3 text-slate-300" aria-hidden="true" />}
                      {...sharedBtnProps}
                    />
                  </div>
                </Group>

                <Group title="Vérification des formules" selectedControlId={selectedControlId} onDialogClick={handleDialogClick}>
                  <div className="flex flex-col gap-0.5">
                    <SmallBtn
                      id="formulas-trace-precedents"
                      label="Repérer antécéd."
                      icon={<ArrowUpRight className="w-3 h-3 text-sky-400" aria-hidden="true" />}
                      {...sharedBtnProps}
                    />
                    <SmallBtn
                      id="formulas-trace-dependents"
                      label="Repérer dépend."
                      icon={<ArrowUpRight className="w-3 h-3 text-emerald-400 rotate-90" aria-hidden="true" />}
                      {...sharedBtnProps}
                    />
                    <SmallBtn
                      id="formulas-remove-arrows"
                      label="Suppr. flèches"
                      icon={<Eraser className="w-3 h-3 text-rose-400" aria-hidden="true" />}
                      {...sharedBtnProps}
                    />
                  </div>
                  <div className="flex flex-col gap-0.5">
                    <SmallBtn
                      id="formulas-show"
                      label="Afficher formules"
                      icon={<Eye className="w-3 h-3 text-emerald-400" aria-hidden="true" />}
                      {...sharedBtnProps}
                    />
                    <SmallBtn
                      id="formulas-error-check"
                      label="Vérif. erreurs"
                      icon={<ShieldCheck className="w-3 h-3 text-amber-400" aria-hidden="true" />}
                      {...sharedBtnProps}
                    />
                    <SmallBtn
                      id="formulas-evaluate"
                      label="Évaluer formule"
                      icon={<FlaskConical className="w-3 h-3 text-sky-400" aria-hidden="true" />}
                      {...sharedBtnProps}
                    />
                  </div>
                  <LargeBtn
                    id="formulas-watch-window"
                    label="Fenêtre Espion"
                    icon={<Monitor className="w-4 h-4 text-sky-400" aria-hidden="true" />}
                    {...sharedBtnProps}
                  />
                </Group>

                <Group title="Calcul" selectedControlId={selectedControlId} onDialogClick={handleDialogClick}>
                  <LargeBtn
                    id="formulas-calc-options"
                    label="Options calcul"
                    icon={<Calculator className="w-4 h-4 text-slate-200" aria-hidden="true" />}
                    {...sharedBtnProps}
                  />
                  <div className="flex flex-col gap-0.5">
                    <SmallBtn
                      id="formulas-calc-now"
                      label="Calculer maint."
                      icon={<RefreshCw className="w-3 h-3 text-emerald-400" aria-hidden="true" />}
                      {...sharedBtnProps}
                    />
                    <SmallBtn
                      id="formulas-calc-sheet"
                      label="Calculer feuille"
                      icon={<Sheet className="w-3 h-3 text-sky-400" aria-hidden="true" />}
                      {...sharedBtnProps}
                    />
                  </div>
                </Group>
              </>
            )}

            {activeTab === 'data' && (
              <>
                <Group title="Récupérer et transformer" selectedControlId={selectedControlId} onDialogClick={handleDialogClick}>
                  <LargeBtn
                    id="data-get-data"
                    label="Obtenir donn."
                    icon={<Database className="w-4 h-4 text-emerald-400" aria-hidden="true" />}
                    {...sharedBtnProps}
                  />
                  <LargeBtn
                    id="data-from-csv"
                    label="Texte / CSV"
                    icon={<FileDown className="w-4 h-4 text-sky-400" aria-hidden="true" />}
                    {...sharedBtnProps}
                  />
                  <LargeBtn
                    id="data-from-web"
                    label="À partir du web"
                    icon={<Globe className="w-4 h-4 text-sky-400" aria-hidden="true" />}
                    {...sharedBtnProps}
                  />
                  <LargeBtn
                    id="data-from-table"
                    label="Tableau / Plage"
                    icon={<Table className="w-4 h-4 text-emerald-400" aria-hidden="true" />}
                    {...sharedBtnProps}
                  />
                  <LargeBtn
                    id="data-recent-sources"
                    label="Sources réc."
                    icon={<Clock className="w-4 h-4 text-amber-400" aria-hidden="true" />}
                    {...sharedBtnProps}
                  />
                  <LargeBtn
                    id="data-existing-connections"
                    label="Connexions"
                    icon={<Link2 className="w-4 h-4 text-slate-200" aria-hidden="true" />}
                    {...sharedBtnProps}
                  />
                </Group>

                <Group title="Requêtes et connexions" selectedControlId={selectedControlId} onDialogClick={handleDialogClick}>
                  <LargeBtn
                    id="data-refresh-all"
                    label="Actualiser tout"
                    icon={<RefreshCw className="w-4 h-4 text-emerald-400" aria-hidden="true" />}
                    {...sharedBtnProps}
                  />
                  <div className="flex flex-col gap-0.5">
                    <SmallBtn
                      id="data-queries-connections"
                      label="Requêtes & conn."
                      icon={<Database className="w-3 h-3 text-sky-400" aria-hidden="true" />}
                      {...sharedBtnProps}
                    />
                    <SmallBtn
                      id="data-properties"
                      label="Propriétés"
                      icon={<SlidersHorizontal className="w-3 h-3 text-slate-300" aria-hidden="true" />}
                      {...sharedBtnProps}
                    />
                    <SmallBtn
                      id="data-edit-links"
                      label="Liaisons classeur"
                      icon={<Link2 className="w-3 h-3 text-slate-300" aria-hidden="true" />}
                      {...sharedBtnProps}
                    />
                  </div>
                </Group>

                <Group title="Trier et filtrer" selectedControlId={selectedControlId} onDialogClick={handleDialogClick}>
                  <div className="flex flex-col gap-0.5">
                    <SmallBtn
                      id="data-sort-az"
                      label="Trier A à Z"
                      icon={<ArrowDownAZ className="w-3 h-3 text-sky-400" aria-hidden="true" />}
                      {...sharedBtnProps}
                    />
                    <SmallBtn
                      id="data-sort-za"
                      label="Trier Z à A"
                      icon={<ArrowUpZA className="w-3 h-3 text-sky-400" aria-hidden="true" />}
                      {...sharedBtnProps}
                    />
                  </div>
                  <LargeBtn
                    id="data-sort-dialog"
                    label="Trier"
                    icon={<ArrowUpDown className="w-4 h-4 text-slate-200" aria-hidden="true" />}
                    {...sharedBtnProps}
                  />
                  <LargeBtn
                    id="data-filter"
                    label="Filtrer"
                    icon={<Filter className="w-4 h-4 text-amber-400" aria-hidden="true" />}
                    {...sharedBtnProps}
                  />
                  <div className="flex flex-col gap-0.5">
                    <SmallBtn
                      id="data-clear-filter"
                      label="Effacer / Réappl."
                      icon={<Eraser className="w-3 h-3 text-slate-300" aria-hidden="true" />}
                      {...sharedBtnProps}
                    />
                    <SmallBtn
                      id="data-advanced-filter"
                      label="Avancé"
                      icon={<Filter className="w-3 h-3 text-emerald-400" aria-hidden="true" />}
                      {...sharedBtnProps}
                    />
                  </div>
                </Group>

                <Group title="Outils de données" selectedControlId={selectedControlId} onDialogClick={handleDialogClick}>
                  <LargeBtn
                    id="data-text-to-columns"
                    label="Convertir"
                    icon={<Columns3 className="w-4 h-4 text-sky-400" aria-hidden="true" />}
                    {...sharedBtnProps}
                  />
                  <LargeBtn
                    id="data-flash-fill"
                    label="Rempl. instant."
                    icon={<Wand2 className="w-4 h-4 text-amber-400" aria-hidden="true" />}
                    {...sharedBtnProps}
                  />
                  <LargeBtn
                    id="data-remove-duplicates"
                    label="Suppr. doublons"
                    icon={<Trash2 className="w-4 h-4 text-rose-400" aria-hidden="true" />}
                    {...sharedBtnProps}
                  />
                  <LargeBtn
                    id="data-validation"
                    label="Validation"
                    icon={<ListChecks className="w-4 h-4 text-emerald-400" aria-hidden="true" />}
                    {...sharedBtnProps}
                  />
                  <LargeBtn
                    id="data-consolidate"
                    label="Consolider"
                    icon={<Layers className="w-4 h-4 text-amber-400" aria-hidden="true" />}
                    {...sharedBtnProps}
                  />
                  <LargeBtn
                    id="data-data-model"
                    label="Données Model"
                    icon={<Database className="w-4 h-4 text-emerald-400" aria-hidden="true" />}
                    {...sharedBtnProps}
                  />
                </Group>

                <Group title="Prévision" selectedControlId={selectedControlId} onDialogClick={handleDialogClick}>
                  <LargeBtn
                    id="data-what-if"
                    label="Analyse scén."
                    hasDropdown
                    icon={<FlaskConical className="w-4 h-4 text-sky-400" aria-hidden="true" />}
                    {...sharedBtnProps}
                  />
                  <LargeBtn
                    id="data-forecast-sheet"
                    label="Feuille prévision"
                    icon={<TrendingUp className="w-4 h-4 text-emerald-400" aria-hidden="true" />}
                    {...sharedBtnProps}
                  />
                </Group>

                <Group title="Plan" dialogId="data-group-outline" selectedControlId={selectedControlId} onDialogClick={handleDialogClick}>
                  <LargeBtn
                    id="data-group-outline"
                    label="Grouper"
                    icon={<Layers className="w-4 h-4 text-slate-200" aria-hidden="true" />}
                    {...sharedBtnProps}
                  />
                  <LargeBtn
                    id="data-ungroup"
                    label="Dissocier"
                    icon={<Ungroup className="w-4 h-4 text-slate-200" aria-hidden="true" />}
                    {...sharedBtnProps}
                  />
                  <LargeBtn
                    id="data-subtotal"
                    label="Sous-total"
                    icon={<Sigma className="w-4 h-4 text-amber-400" aria-hidden="true" />}
                    {...sharedBtnProps}
                  />
                </Group>
              </>
            )}

            {activeTab === 'review' && (
              <>
                <Group title="Vérification" selectedControlId={selectedControlId} onDialogClick={handleDialogClick}>
                  <LargeBtn
                    id="review-spelling"
                    label="Orthographe"
                    icon={<SpellCheck className="w-4 h-4 text-emerald-400" aria-hidden="true" />}
                    {...sharedBtnProps}
                  />
                  <LargeBtn
                    id="review-thesaurus"
                    label="Synonymes"
                    icon={<BookOpen className="w-4 h-4 text-sky-400" aria-hidden="true" />}
                    {...sharedBtnProps}
                  />
                  <LargeBtn
                    id="review-workbook-stats"
                    label="Stats classeur"
                    icon={<BarChart3 className="w-4 h-4 text-sky-400" aria-hidden="true" />}
                    {...sharedBtnProps}
                  />
                </Group>

                <Group title="Accessibilité" selectedControlId={selectedControlId} onDialogClick={handleDialogClick}>
                  <LargeBtn
                    id="review-accessibility"
                    label="Vérifier access."
                    icon={<Accessibility className="w-4 h-4 text-sky-400" aria-hidden="true" />}
                    {...sharedBtnProps}
                  />
                </Group>

                <Group title="Langue" selectedControlId={selectedControlId} onDialogClick={handleDialogClick}>
                  <LargeBtn
                    id="review-translate"
                    label="Traduire"
                    icon={<Languages className="w-4 h-4 text-emerald-400" aria-hidden="true" />}
                    {...sharedBtnProps}
                  />
                </Group>

                <Group title="Commentaires" selectedControlId={selectedControlId} onDialogClick={handleDialogClick}>
                  <LargeBtn
                    id="review-comment"
                    label="Nouveau comm."
                    icon={<MessageSquarePlus className="w-4 h-4 text-emerald-400" aria-hidden="true" />}
                    {...sharedBtnProps}
                  />
                  <LargeBtn
                    id="review-comment-delete"
                    label="Supprimer"
                    icon={<Trash2 className="w-4 h-4 text-rose-400" aria-hidden="true" />}
                    {...sharedBtnProps}
                  />
                  <LargeBtn
                    id="review-comment-prev"
                    label="Précédent"
                    icon={<MessageSquare className="w-4 h-4 text-slate-300" aria-hidden="true" />}
                    {...sharedBtnProps}
                  />
                  <LargeBtn
                    id="review-comment-next"
                    label="Suivant"
                    icon={<MessageSquare className="w-4 h-4 text-sky-400" aria-hidden="true" />}
                    {...sharedBtnProps}
                  />
                  <LargeBtn
                    id="review-comment-show"
                    label="Afficher comm."
                    icon={<Eye className="w-4 h-4 text-amber-400" aria-hidden="true" />}
                    {...sharedBtnProps}
                  />
                </Group>

                <Group title="Protéger" selectedControlId={selectedControlId} onDialogClick={handleDialogClick}>
                  <LargeBtn
                    id="review-protect-sheet"
                    label="Protéger feuille"
                    icon={<Lock className="w-4 h-4 text-amber-400" aria-hidden="true" />}
                    {...sharedBtnProps}
                  />
                  <LargeBtn
                    id="review-protect-workbook"
                    label="Protéger classeur"
                    icon={<Sheet className="w-4 h-4 text-amber-400" aria-hidden="true" />}
                    {...sharedBtnProps}
                  />
                  <LargeBtn
                    id="review-allow-edit-ranges"
                    label="Modif. plages"
                    icon={<ShieldCheck className="w-4 h-4 text-slate-200" aria-hidden="true" />}
                    {...sharedBtnProps}
                  />
                  <LargeBtn
                    id="review-unshare-workbook"
                    label="Annuler partage"
                    icon={<Share2 className="w-4 h-4 text-slate-400" aria-hidden="true" />}
                    {...sharedBtnProps}
                  />
                </Group>

                <Group title="Entrée manuscrite" selectedControlId={selectedControlId} onDialogClick={handleDialogClick}>
                  <LargeBtn
                    id="review-hide-ink"
                    label="Masquer manus."
                    icon={<EyeOff className="w-4 h-4 text-rose-400" aria-hidden="true" />}
                    {...sharedBtnProps}
                  />
                </Group>
              </>
            )}

            {activeTab === 'view' && (
              <>
                <Group title="Modes d’affichage" selectedControlId={selectedControlId} onDialogClick={handleDialogClick}>
                  <LargeBtn
                    id="view-normal"
                    label="Normal"
                    icon={<LayoutGrid className="w-4 h-4 text-emerald-400" aria-hidden="true" />}
                    {...sharedBtnProps}
                  />
                  <LargeBtn
                    id="view-page-break"
                    label="Sauts de page"
                    icon={<FileSpreadsheet className="w-4 h-4 text-sky-400" aria-hidden="true" />}
                    {...sharedBtnProps}
                  />
                  <LargeBtn
                    id="view-page-layout"
                    label="Mise en page"
                    icon={<BookOpen className="w-4 h-4 text-slate-200" aria-hidden="true" />}
                    {...sharedBtnProps}
                  />
                  <LargeBtn
                    id="view-custom-views"
                    label="Personnalisé"
                    icon={<Monitor className="w-4 h-4 text-slate-200" aria-hidden="true" />}
                    {...sharedBtnProps}
                  />
                </Group>

                <Group title="Afficher" selectedControlId={selectedControlId} onDialogClick={handleDialogClick}>
                  <div className="flex flex-col gap-0.5">
                    <SmallBtn
                      id="view-ruler"
                      label="Règle"
                      icon={<Ruler className="w-3 h-3 text-slate-400" aria-hidden="true" />}
                      {...sharedBtnProps}
                    />
                    <SmallBtn
                      id="view-gridlines"
                      label="Quadrillage"
                      icon={<CheckSquare className="w-3 h-3 text-sky-400" aria-hidden="true" />}
                      {...sharedBtnProps}
                    />
                    <SmallBtn
                      id="view-formula-bar"
                      label="Barre formule"
                      icon={<CheckSquare className="w-3 h-3 text-sky-400" aria-hidden="true" />}
                      {...sharedBtnProps}
                    />
                  </div>
                  <div className="flex flex-col gap-0.5">
                    <SmallBtn
                      id="view-headings"
                      label="En-têtes"
                      icon={<CheckSquare className="w-3 h-3 text-sky-400" aria-hidden="true" />}
                      {...sharedBtnProps}
                    />
                  </div>
                </Group>

                <Group title="Zoom" selectedControlId={selectedControlId} onDialogClick={handleDialogClick}>
                  <LargeBtn
                    id="view-zoom"
                    label="Zoom"
                    icon={<ZoomIn className="w-4 h-4 text-slate-200" aria-hidden="true" />}
                    {...sharedBtnProps}
                  />
                  <LargeBtn
                    id="view-zoom-100"
                    label="100 %"
                    icon={<span className="px-1 py-0.5 text-[9.5px] font-bold bg-sky-500/20 text-sky-300 border border-sky-400/50 rounded">100</span>}
                    {...sharedBtnProps}
                  />
                  <LargeBtn
                    id="view-zoom-selection"
                    label="Zoom sélection"
                    icon={<Maximize2 className="w-4 h-4 text-sky-400" aria-hidden="true" />}
                    {...sharedBtnProps}
                  />
                </Group>

                <Group title="Fenêtre" selectedControlId={selectedControlId} onDialogClick={handleDialogClick}>
                  <LargeBtn
                    id="view-new-window"
                    label="Nouvelle fen."
                    icon={<Plus className="w-4 h-4 text-emerald-400" aria-hidden="true" />}
                    {...sharedBtnProps}
                  />
                  <LargeBtn
                    id="view-arrange-all"
                    label="Réorganiser"
                    icon={<LayoutGrid className="w-4 h-4 text-slate-200" aria-hidden="true" />}
                    {...sharedBtnProps}
                  />
                  <LargeBtn
                    id="view-freeze-panes"
                    label="Figer les volets"
                    hasDropdown
                    icon={<Maximize2 className="w-4 h-4 text-sky-400" aria-hidden="true" />}
                    {...sharedBtnProps}
                  />
                  <div className="flex flex-col gap-0.5">
                    <SmallBtn
                      id="view-split"
                      label="Fractionner"
                      icon={<Split className="w-3 h-3 text-slate-200" aria-hidden="true" />}
                      {...sharedBtnProps}
                    />
                    <SmallBtn
                      id="view-hide"
                      label="Masquer / Aff."
                      icon={<EyeOff className="w-3 h-3 text-slate-300" aria-hidden="true" />}
                      {...sharedBtnProps}
                    />
                    <SmallBtn
                      id="view-side-by-side"
                      label="Côte à côte"
                      icon={<Columns3 className="w-3 h-3 text-slate-300" aria-hidden="true" />}
                      {...sharedBtnProps}
                    />
                  </div>
                  <LargeBtn
                    id="view-switch-windows"
                    label="Changer fen."
                    icon={<Monitor className="w-4 h-4 text-amber-400" aria-hidden="true" />}
                    {...sharedBtnProps}
                  />
                </Group>

                <Group title="Macros" selectedControlId={selectedControlId} onDialogClick={handleDialogClick}>
                  <LargeBtn
                    id="view-macros"
                    label="Macros"
                    icon={<SquareCode className="w-4 h-4 text-rose-400" aria-hidden="true" />}
                    {...sharedBtnProps}
                  />
                </Group>
              </>
            )}

            {activeTab === 'help' && (
              <>
                <Group title="Aide" selectedControlId={selectedControlId} onDialogClick={handleDialogClick}>
                  <LargeBtn
                    id="help-help"
                    label="Aide"
                    icon={<HelpCircle className="w-4 h-4 text-sky-400" aria-hidden="true" />}
                    {...sharedBtnProps}
                  />
                  <LargeBtn
                    id="help-support"
                    label="Contacter support"
                    icon={<MessageSquare className="w-4 h-4 text-slate-200" aria-hidden="true" />}
                    {...sharedBtnProps}
                  />
                  <LargeBtn
                    id="help-feedback"
                    label="Commentaires"
                    icon={<MessageSquarePlus className="w-4 h-4 text-slate-200" aria-hidden="true" />}
                    {...sharedBtnProps}
                  />
                  <LargeBtn
                    id="help-training"
                    label="Afficher format."
                    icon={<BookOpen className="w-4 h-4 text-amber-400" aria-hidden="true" />}
                    {...sharedBtnProps}
                  />
                </Group>
              </>
            )}
          </div>

          {/* Subtle Ribbon Collapse Chevron matching Excel 2024 Screenshots */}
          <span
            aria-hidden="true"
            className="hidden sm:flex items-center justify-center self-end p-1 text-slate-400 shrink-0"
          >
            <ChevronDown className="w-3 h-3" />
          </span>
        </div>
      )}

      {/* Unclipped Floating Submenu Overlay (Dark Fluent Menu, French UI) */}
      {dropdownAnchor && activeDropdownParent && activeDropdownItems.length > 0 && (
        <div
          role="menu"
          aria-label={`Menu ${activeDropdownParent.name}`}
          style={{ left: `${dropdownAnchor.left}px`, top: `${dropdownAnchor.top}px` }}
          className="fixed z-50 w-60 bg-[#262626] border border-[#454545] rounded-md shadow-xl py-1"
        >
          <div className="px-3 py-1 text-[10px] font-semibold text-slate-400 border-b border-[#383838]">
            Menu {activeDropdownParent.name}
          </div>
          {activeDropdownItems.map((item) => (
            <button
              key={item.id}
              type="button"
              role="menuitem"
              onClick={() => {
                onInspectControl(item.id);
                setDropdownAnchor(null);
              }}
              className={`w-full text-left px-3 py-1.5 text-xs flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                selectedControlId === item.id
                  ? 'bg-[#163826] text-[#4ADE80] font-semibold'
                  : 'text-slate-100 hover:bg-[#363636]'
              }`}
            >
              <span className="truncate">{item.name}</span>
              {item.shortcut && (
                <span className="text-[10px] font-mono text-slate-400 shrink-0">
                  {item.shortcut}
                </span>
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
