import React from 'react';
import {
  Layers,
  LayoutGrid,
  Info,
  Sun,
  Moon,
  Home,
  Undo2,
  Redo2,
  ShieldCheck,
} from 'lucide-react';

interface TopNavProps {
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  onOpenTemplates: () => void;
  onOpenAbout: () => void;
  onGoHome: () => void;
  canUndo: boolean;
  canRedo: boolean;
  onUndo: () => void;
  onRedo: () => void;
  a11yScore: number;
  onOpenA11y: () => void;
  templateName: string;
}

export const TopNav: React.FC<TopNavProps> = ({
  theme,
  onToggleTheme,
  onOpenTemplates,
  onOpenAbout,
  onGoHome,
  canUndo,
  canRedo,
  onUndo,
  onRedo,
  a11yScore,
  onOpenA11y,
  templateName,
}) => {
  const scoreTone =
    a11yScore >= 90
      ? 'text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 border-emerald-500/25'
      : a11yScore >= 70
      ? 'text-amber-600 dark:text-amber-400 bg-amber-500/10 border-amber-500/25'
      : 'text-rose-600 dark:text-rose-400 bg-rose-500/10 border-rose-500/25';

  return (
    <header className="h-14 shrink-0 border-b border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-[#0e1422]/95 backdrop-blur-md px-3 sm:px-4 flex items-center justify-between gap-2 z-30">
      {/* Brand */}
      <div className="flex items-center gap-3 min-w-0">
        <button
          type="button"
          onClick={onGoHome}
          className="flex items-center gap-2.5 group shrink-0"
          aria-label="LayoutForge Home"
        >
          <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-500 via-indigo-500 to-cyan-500 flex items-center justify-center shadow-sm shadow-brand-500/30 group-hover:scale-105 transition-transform">
            <Layers className="w-4 h-4 text-white" />
          </span>
          <div className="text-left leading-none">
            <div className="text-sm font-extrabold tracking-tight text-slate-900 dark:text-white">
              Layout<span className="text-brand-500">Forge</span>
            </div>
            <div className="text-[10px] font-medium text-slate-500 dark:text-slate-400 hidden sm:block">
              HTML/CSS Generator
            </div>
          </div>
        </button>

        <span className="hidden lg:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium bg-slate-100 dark:bg-slate-800/80 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700/80 truncate max-w-[200px]">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0" />
          {templateName}
        </span>
      </div>

      {/* Primary navigation */}
      <nav className="flex items-center gap-1 sm:gap-1.5" aria-label="Main navigation">
        <button
          type="button"
          onClick={onGoHome}
          className="hidden md:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800/90 hover:bg-slate-200/70 dark:hover:bg-slate-700 transition-colors"
        >
          <Home className="w-3.5 h-3.5" />
          <span>Home</span>
        </button>

        <button
          type="button"
          onClick={onOpenTemplates}
          className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
        >
          <LayoutGrid className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Templates</span>
        </button>

        <button
          type="button"
          onClick={onOpenAbout}
          className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
        >
          <Info className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">About</span>
        </button>

        <div className="hidden sm:block h-5 w-px bg-slate-200 dark:bg-slate-800 mx-1" />

        {/* Undo / Redo quick controls */}
        <div className="hidden sm:flex items-center gap-0.5">
          <button
            type="button"
            title="Undo (Ctrl+Z)"
            disabled={!canUndo}
            onClick={onUndo}
            className="p-1.5 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-30 transition-colors"
          >
            <Undo2 className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            title="Redo (Ctrl+Y)"
            disabled={!canRedo}
            onClick={onRedo}
            className="p-1.5 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-30 transition-colors"
          >
            <Redo2 className="w-3.5 h-3.5" />
          </button>
        </div>

        <button
          type="button"
          onClick={onOpenA11y}
          title="Open Accessibility Checker"
          className={`hidden md:inline-flex items-center gap-1 px-2 py-1 rounded-lg border text-[11px] font-semibold tabular-nums transition-colors ${scoreTone}`}
        >
          <ShieldCheck className="w-3.5 h-3.5" />
          {a11yScore}%
        </button>

        <button
          type="button"
          onClick={onToggleTheme}
          title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          aria-label="Toggle theme"
          className="ml-0.5 p-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-amber-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
        >
          {theme === 'dark' ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5 text-slate-700" />}
        </button>
      </nav>
    </header>
  );
};
