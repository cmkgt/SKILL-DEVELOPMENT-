import React from 'react';
import {
  Copy,
  Download,
  FileArchive,
  RotateCcw,
  Undo2,
  Redo2,
  FileCode2,
  FileType2,
} from 'lucide-react';

interface BottomToolbarProps {
  onCopyAll: () => void;
  onDownloadHtml: () => void;
  onDownloadCss: () => void;
  onExportZip: () => void;
  onReset: () => void;
  canUndo: boolean;
  canRedo: boolean;
  onUndo: () => void;
  onRedo: () => void;
  templateName: string;
  sectionCount: number;
}

export const BottomToolbar: React.FC<BottomToolbarProps> = ({
  onCopyAll,
  onDownloadHtml,
  onDownloadCss,
  onExportZip,
  onReset,
  canUndo,
  canRedo,
  onUndo,
  onRedo,
  templateName,
  sectionCount,
}) => {
  return (
    <footer className="shrink-0 min-h-12 border-t border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-[#0e1422]/95 backdrop-blur-md px-3 sm:px-4 py-2 flex flex-wrap items-center justify-between gap-2 z-20">
      {/* Left status & undo/redo */}
      <div className="flex items-center gap-2 text-xs">
        <div className="flex items-center gap-0.5 sm:hidden">
          <button
            type="button"
            disabled={!canUndo}
            onClick={onUndo}
            aria-label="Undo"
            className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 disabled:opacity-30 text-slate-600 dark:text-slate-300"
          >
            <Undo2 className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            disabled={!canRedo}
            onClick={onRedo}
            aria-label="Redo"
            className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 disabled:opacity-30 text-slate-600 dark:text-slate-300"
          >
            <Redo2 className="w-3.5 h-3.5" />
          </button>
        </div>
        <span className="hidden md:inline-flex items-center gap-1.5 text-[11px] font-medium text-slate-500 dark:text-slate-400">
          <span className="w-1.5 h-1.5 rounded-full bg-brand-500" />
          <strong className="text-slate-700 dark:text-slate-200">{templateName}</strong>
          <span>&middot;</span>
          <span className="tabular-nums">{sectionCount} visible sections</span>
        </span>
      </div>

      {/* Action buttons */}
      <div className="flex flex-wrap items-center gap-1.5">
        <button
          type="button"
          onClick={onCopyAll}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-brand-600 hover:bg-brand-500 text-white shadow-sm shadow-brand-600/20 transition-colors"
        >
          <Copy className="w-3.5 h-3.5" />
          <span>Copy Code</span>
        </button>

        <button
          type="button"
          onClick={onDownloadHtml}
          className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
        >
          <FileCode2 className="w-3.5 h-3.5 text-orange-500" />
          <span className="hidden sm:inline">HTML</span>
          <Download className="w-3 h-3 opacity-60" />
        </button>

        <button
          type="button"
          onClick={onDownloadCss}
          className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
        >
          <FileType2 className="w-3.5 h-3.5 text-sky-500" />
          <span className="hidden sm:inline">CSS</span>
          <Download className="w-3 h-3 opacity-60" />
        </button>

        <button
          type="button"
          onClick={onExportZip}
          className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold border border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-500 hover:text-white transition-colors"
        >
          <FileArchive className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Export ZIP</span>
        </button>

        <div className="hidden sm:block h-5 w-px bg-slate-200 dark:bg-slate-800 mx-0.5" />

        <button
          type="button"
          onClick={onReset}
          className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium text-rose-600 dark:text-rose-400 hover:bg-rose-500/10 border border-transparent hover:border-rose-500/25 transition-colors"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reset</span>
        </button>
      </div>
    </footer>
  );
};
