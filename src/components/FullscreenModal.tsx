import React, { useState } from 'react';
import { Monitor, Tablet, Smartphone, X } from 'lucide-react';
import { ViewportMode } from '../types/layout';

interface FullscreenModalProps {
  open: boolean;
  srcDoc: string;
  title: string;
  initialViewport: ViewportMode;
  onClose: () => void;
}

const WIDTHS: Record<ViewportMode, string> = {
  desktop: '100%',
  tablet: '768px',
  mobile: '375px',
};

export const FullscreenModal: React.FC<FullscreenModalProps> = ({
  open,
  srcDoc,
  title,
  initialViewport,
  onClose,
}) => {
  const [viewport, setViewport] = useState<ViewportMode>(initialViewport);
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[70] flex flex-col bg-slate-950/95 backdrop-blur-sm">
      <div className="h-12 shrink-0 px-4 border-b border-slate-800 bg-[#0e1422] flex items-center justify-between gap-3">
        <div className="text-xs font-semibold text-white truncate">
          Full-Screen Preview &middot; <span className="text-slate-400">{title}</span>
        </div>

        <div className="flex items-center gap-1 p-0.5 rounded-lg bg-slate-900 border border-slate-800">
          {(
            [
              { id: 'desktop', icon: Monitor, label: 'Desktop' },
              { id: 'tablet', icon: Tablet, label: 'Tablet' },
              { id: 'mobile', icon: Smartphone, label: 'Mobile' },
            ] as const
          ).map(({ id, icon: Icon, label }) => (
            <button
              key={id}
              type="button"
              onClick={() => setViewport(id)}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium transition-colors ${
                viewport === id
                  ? 'bg-brand-600 text-white'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{label}</span>
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={onClose}
          className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium bg-slate-800 hover:bg-slate-700 text-slate-100 transition-colors"
        >
          <X className="w-3.5 h-3.5" />
          Exit
        </button>
      </div>

      <div className="flex-1 overflow-auto p-4 flex justify-center">
        <div
          className="h-full min-h-[500px] bg-white rounded-xl overflow-hidden shadow-2xl border border-slate-700 transition-[width] duration-300"
          style={{ width: WIDTHS[viewport], maxWidth: '100%' }}
        >
          <iframe
            title="Full-Screen Isolated Preview"
            srcDoc={srcDoc}
            sandbox=""
            className="w-full h-full border-0 bg-white"
          />
        </div>
      </div>
    </div>
  );
};
