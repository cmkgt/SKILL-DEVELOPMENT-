import React from 'react';
import { X, Layers, Sparkles, ShieldCheck, Code2, Keyboard } from 'lucide-react';

interface AboutModalProps {
  open: boolean;
  onClose: () => void;
}

export const AboutModal: React.FC<AboutModalProps> = ({ open, onClose }) => {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/65 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="About LayoutForge"
      onClick={onClose}
    >
      <div
        className="animate-modal-in w-full max-w-2xl max-h-[85vh] flex flex-col rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0e1422] shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-500 to-cyan-500 flex items-center justify-center">
              <Layers className="w-4 h-4 text-white" />
            </span>
            <div>
              <h2 className="text-base font-bold text-slate-900 dark:text-white">
                About LayoutForge
              </h2>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                HTML/CSS Layout Generator &middot; Mini Project
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close about dialog"
            className="p-2 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-5 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
          <p className="text-sm text-slate-700 dark:text-slate-200">
            <strong>LayoutForge</strong> is an interactive frontend web studio where students,
            designers, and developers can pick from 10 responsive layouts, customize colors,
            gradients, fonts, spacing, animations, and sections, preview changes in real time, and
            export clean, reusable HTML5 and CSS3.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/70 p-3 space-y-1">
              <Code2 className="w-4 h-4 text-brand-500" />
              <div className="font-semibold text-slate-900 dark:text-white">Clean Code</div>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                CSS Grid, Flexbox, custom properties, Prism.js highlighting &amp; live editing.
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/70 p-3 space-y-1">
              <ShieldCheck className="w-4 h-4 text-emerald-500" />
              <div className="font-semibold text-slate-900 dark:text-white">Safe &amp; Accessible</div>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                Sandboxed iframe preview plus real WCAG 2.1 contrast scoring &amp; one-click fixes.
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/70 p-3 space-y-1">
              <Sparkles className="w-4 h-4 text-amber-500" />
              <div className="font-semibold text-slate-900 dark:text-white">Zero Backend</div>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                100% browser-based with LocalStorage saving, offline AI ideas &amp; ZIP export.
              </p>
            </div>
          </div>

          <div className="space-y-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
              <Keyboard className="w-3.5 h-3.5" />
              Keyboard Shortcuts
            </h3>
            <div className="grid grid-cols-2 gap-2">
              {[
                ['Ctrl / Cmd + Z', 'Undo last change'],
                ['Ctrl / Cmd + Y', 'Redo change'],
                ['Ctrl / Cmd + S', 'Save project locally'],
                ['Esc', 'Close active modal'],
              ].map(([key, label]) => (
                <div
                  key={key}
                  className="flex items-center justify-between gap-2 px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900"
                >
                  <kbd className="font-mono text-[10.5px] font-semibold px-1.5 py-0.5 rounded bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200">
                    {key}
                  </kbd>
                  <span className="text-[11px] text-slate-500 dark:text-slate-400">{label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-1.5">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Tech Stack
            </h3>
            <div className="flex flex-wrap gap-1.5">
              {[
                'React 18',
                'TypeScript',
                'Vite',
                'Tailwind CSS',
                'CSS Grid & Flexbox',
                'Prism.js',
                'JSZip',
                'LocalStorage',
                'GitHub Pages Ready',
              ].map((tech) => (
                <span
                  key={tech}
                  className="px-2 py-1 rounded-md text-[10.5px] font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="px-6 py-3 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400">
          <span>No login required &middot; Free &amp; Open Source</span>
          <button
            type="button"
            onClick={onClose}
            className="px-3 py-1.5 rounded-lg bg-brand-600 hover:bg-brand-500 text-white font-semibold"
          >
            Back to Studio
          </button>
        </div>
      </div>
    </div>
  );
};
