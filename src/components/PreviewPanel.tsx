import React, { useState } from 'react';
import { Monitor, Tablet, Smartphone, Maximize2, RotateCw, Shield } from 'lucide-react';
import { ViewportMode } from '../types/layout';

interface PreviewPanelProps {
  srcDoc: string;
  viewport: ViewportMode;
  onViewportChange: (v: ViewportMode) => void;
  onOpenFullscreen: () => void;
  isCustomCode: boolean;
  siteTitle: string;
}

const VIEWPORT_META: Record<ViewportMode, { label: string; width: string; badge: string }> = {
  desktop: { label: 'Desktop', width: '100%', badge: '100% fluid' },
  tablet: { label: 'Tablet', width: '768px', badge: '768px' },
  mobile: { label: 'Mobile', width: '375px', badge: '375px' },
};

export const PreviewPanel: React.FC<PreviewPanelProps> = ({
  srcDoc,
  viewport,
  onViewportChange,
  onOpenFullscreen,
  isCustomCode,
  siteTitle,
}) => {
  const [reloadKey, setReloadKey] = useState(0);

  return (
    <section className="flex flex-col h-full min-h-0 min-w-0 bg-slate-100 dark:bg-[#090d16]">
      {/* Preview Toolbar */}
      <div className="h-11 shrink-0 px-3 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0e1422] flex items-center justify-between gap-2">
        {/* Browser traffic lights + fake URL */}
        <div className="hidden xl:flex items-center gap-2 min-w-0">
          <span className="flex items-center gap-1.5 shrink-0">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-400/90" />
            <span className="w-2.5 h-2.5 rounded-full bg-amber-400/90" />
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/90" />
          </span>
          <div className="px-2.5 py-0.5 rounded-md bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-[10.5px] font-mono text-slate-500 dark:text-slate-400 truncate max-w-[180px] flex items-center gap-1">
            <Shield className="w-2.5 h-2.5 text-emerald-500 shrink-0" />
            <span className="truncate">
              {(siteTitle || 'preview').toLowerCase().replace(/[^a-z0-9]+/g, '-')}.html
            </span>
          </div>
        </div>

        {/* Device switcher */}
        <div className="flex items-center gap-1 p-0.5 rounded-lg bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 mx-auto xl:mx-0">
          {(
            [
              { id: 'desktop', icon: Monitor },
              { id: 'tablet', icon: Tablet },
              { id: 'mobile', icon: Smartphone },
            ] as const
          ).map(({ id, icon: Icon }) => {
            const active = viewport === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => onViewportChange(id)}
                title={`${VIEWPORT_META[id].label} (${VIEWPORT_META[id].badge})`}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-medium transition-all ${
                  active
                    ? 'bg-white dark:bg-slate-800 text-brand-600 dark:text-brand-300 shadow-sm'
                    : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">{VIEWPORT_META[id].label}</span>
              </button>
            );
          })}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-1.5 shrink-0">
          {isCustomCode && (
            <span className="hidden sm:inline-flex items-center px-2 py-0.5 rounded-md text-[10px] font-semibold bg-amber-500/15 text-amber-600 dark:text-amber-300 border border-amber-500/30">
              Edited
            </span>
          )}
          <span className="hidden sm:inline text-[10.5px] font-mono text-slate-400 tabular-nums">
            {VIEWPORT_META[viewport].badge}
          </span>
          <button
            type="button"
            onClick={() => setReloadKey((k) => k + 1)}
            title="Replay animations / Reload preview"
            className="p-1.5 rounded-md text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-800 dark:hover:text-slate-100 transition-colors"
          >
            <RotateCw className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={onOpenFullscreen}
            title="Full-screen preview"
            className="p-1.5 rounded-md text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-brand-500 transition-colors"
          >
            <Maximize2 className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Sandboxed Live Preview Canvas */}
      <div className="flex-1 min-h-0 overflow-auto p-3 sm:p-5 preview-backdrop-light preview-backdrop-dark flex justify-center">
        <div
          className={`h-full min-h-[420px] bg-white rounded-xl overflow-hidden border border-slate-300/80 dark:border-slate-700/80 shadow-device transition-[width] duration-300 ease-out flex flex-col ${
            viewport === 'desktop' ? 'w-full' : ''
          }`}
          style={{
            width: VIEWPORT_META[viewport].width,
            maxWidth: '100%',
          }}
        >
          <iframe
            key={reloadKey}
            title="LayoutForge Isolated Live Preview"
            srcDoc={srcDoc}
            sandbox=""
            className="w-full h-full flex-1 border-0 bg-white"
          />
        </div>
      </div>
    </section>
  );
};
