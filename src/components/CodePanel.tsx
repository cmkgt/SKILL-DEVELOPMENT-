import React, { useMemo, useState } from 'react';
import Prism from 'prismjs';
import 'prismjs/components/prism-markup';
import 'prismjs/components/prism-css';
import { Code2, Copy, Check, Pencil, Eye, RefreshCw } from 'lucide-react';
import { generateCombinedFile } from '../utils/codeGenerator';

export type CodeTab = 'html' | 'css' | 'combined';

interface CodePanelProps {
  html: string;
  css: string;
  activeTab: CodeTab;
  onTabChange: (tab: CodeTab) => void;
  isEditMode: boolean;
  onToggleEditMode: () => void;
  onCustomCodeChange: (kind: 'html' | 'css', value: string) => void;
  isCustomOverride: boolean;
  onResetCustomOverride: () => void;
  onCopy: (content: string, label: string) => void;
}

export const CodePanel: React.FC<CodePanelProps> = ({
  html,
  css,
  activeTab,
  onTabChange,
  isEditMode,
  onToggleEditMode,
  onCustomCodeChange,
  isCustomOverride,
  onResetCustomOverride,
  onCopy,
}) => {
  const [copiedJustNow, setCopiedJustNow] = useState(false);

  const displayedCode = useMemo(() => {
    if (activeTab === 'html') return html;
    if (activeTab === 'css') return css;
    return generateCombinedFile(html, css);
  }, [activeTab, html, css]);

  const highlighted = useMemo(() => {
    const lang = activeTab === 'css' ? 'css' : 'markup';
    const grammar = Prism.languages[lang] || Prism.languages.markup;
    return Prism.highlight(displayedCode, grammar, lang);
  }, [displayedCode, activeTab]);

  const lineCount = useMemo(() => displayedCode.split('\n').length, [displayedCode]);

  const handleCopyActive = () => {
    onCopy(displayedCode, activeTab.toUpperCase());
    setCopiedJustNow(true);
    window.setTimeout(() => setCopiedJustNow(false), 1500);
  };

  return (
    <aside className="flex flex-col h-full min-h-0 bg-white dark:bg-[#0e1422] border-l border-slate-200 dark:border-slate-800">
      {/* Header tabs */}
      <div className="h-11 shrink-0 px-2.5 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-2">
        <div className="flex items-center gap-0.5 p-0.5 rounded-lg bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
          {(
            [
              { id: 'html', label: 'HTML' },
              { id: 'css', label: 'CSS' },
              { id: 'combined', label: 'Single File' },
            ] as const
          ).map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => onTabChange(t.id)}
              className={`px-2 py-1 rounded-md text-[11px] font-semibold transition-all ${
                activeTab === t.id
                  ? 'bg-white dark:bg-slate-800 text-brand-600 dark:text-brand-300 shadow-sm'
                  : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-1 shrink-0">
          {activeTab !== 'combined' && (
            <button
              type="button"
              onClick={onToggleEditMode}
              title={isEditMode ? 'Switch to Prism highlighted view' : 'Edit code directly'}
              className={`inline-flex items-center gap-1 px-2 py-1 rounded-md text-[10.5px] font-semibold border transition-colors ${
                isEditMode
                  ? 'bg-brand-500 text-white border-brand-500'
                  : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              {isEditMode ? <Eye className="w-3 h-3" /> : <Pencil className="w-3 h-3" />}
              <span className="hidden sm:inline">{isEditMode ? 'View' : 'Edit'}</span>
            </button>
          )}
          <button
            type="button"
            onClick={handleCopyActive}
            title={`Copy ${activeTab.toUpperCase()} code`}
            className="inline-flex items-center gap-1 px-2 py-1 rounded-md text-[10.5px] font-semibold border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            {copiedJustNow ? (
              <Check className="w-3 h-3 text-emerald-500" />
            ) : (
              <Copy className="w-3 h-3" />
            )}
            <span className="hidden sm:inline">{copiedJustNow ? 'Copied' : 'Copy'}</span>
          </button>
        </div>
      </div>

      {/* Custom override notice */}
      {isCustomOverride && (
        <div className="shrink-0 px-3 py-1.5 bg-amber-500/10 border-b border-amber-500/20 flex items-center justify-between gap-2 text-[11px] text-amber-700 dark:text-amber-300">
          <span className="truncate font-medium">Custom code edits active</span>
          <button
            type="button"
            onClick={onResetCustomOverride}
            className="inline-flex items-center gap-1 font-semibold underline hover:no-underline shrink-0"
          >
            <RefreshCw className="w-3 h-3" />
            Auto-sync
          </button>
        </div>
      )}

      {/* Code viewport */}
      <div className="flex-1 min-h-0 overflow-auto bg-slate-50 dark:bg-[#0b101b]">
        {isEditMode && activeTab !== 'combined' ? (
          <textarea
            value={activeTab === 'html' ? html : css}
            onChange={(e) => onCustomCodeChange(activeTab, e.target.value)}
            spellCheck={false}
            aria-label={`Edit ${activeTab.toUpperCase()} code`}
            className="prism-code w-full h-full min-h-full p-3.5 bg-transparent text-slate-800 dark:text-slate-100 outline-none resize-none"
          />
        ) : (
          <div className="flex min-w-max p-3">
            {/* Line numbers */}
            <div
              aria-hidden="true"
              className="select-none pr-3 mr-3 border-r border-slate-200 dark:border-slate-800 text-right font-mono text-[11.5px] leading-[1.65] text-slate-400 dark:text-slate-600 tabular-nums"
            >
              {Array.from({ length: lineCount }, (_, i) => (
                <div key={i}>{i + 1}</div>
              ))}
            </div>
            {/* Prism highlighted markup */}
            <pre className="prism-code m-0 flex-1 text-slate-800 dark:text-slate-200">
              <code dangerouslySetInnerHTML={{ __html: highlighted }} />
            </pre>
          </div>
        )}
      </div>

      {/* Footer status strip */}
      <div className="h-7 shrink-0 px-3 border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0e1422] flex items-center justify-between text-[10.5px] font-mono text-slate-400">
        <span className="inline-flex items-center gap-1.5">
          <Code2 className="w-3 h-3 text-brand-500" />
          {activeTab === 'html' ? 'index.html' : activeTab === 'css' ? 'styles.css' : 'complete-site.html'}
        </span>
        <span className="tabular-nums">
          {lineCount} lines &middot; {(new Blob([displayedCode]).size / 1024).toFixed(1)} KB
        </span>
      </div>
    </aside>
  );
};
