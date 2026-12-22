import React, { useState } from 'react';
import { X, Check } from 'lucide-react';
import { TemplateCategory, TemplateId } from '../types/layout';
import { LAYOUT_TEMPLATES } from '../data/templates';

interface TemplatesModalProps {
  open: boolean;
  selectedId: TemplateId;
  onClose: () => void;
  onSelect: (id: TemplateId) => void;
}

const CATEGORIES: Array<{ id: TemplateCategory; label: string }> = [
  { id: 'all', label: 'All Layouts (10)' },
  { id: 'basic', label: 'Basic Grids' },
  { id: 'marketing', label: 'Marketing' },
  { id: 'app', label: 'App & Docs' },
  { id: 'creative', label: 'Creative' },
];

const Wireframe: React.FC<{ id: TemplateId }> = ({ id }) => {
  const bar = 'bg-slate-300 dark:bg-slate-600/80 rounded-sm';
  const accent = 'bg-brand-500/80 rounded-sm';
  const box = 'bg-slate-200 dark:bg-slate-700/70 rounded';

  switch (id) {
    case 'single-column':
      return (
        <div className="flex flex-col gap-1.5 w-3/4 mx-auto">
          <div className={`h-3 ${accent}`} />
          <div className={`h-14 ${box}`} />
          <div className={`h-4 ${bar}`} />
        </div>
      );
    case 'two-column':
      return (
        <div className="flex flex-col gap-1.5 w-full">
          <div className={`h-2.5 ${bar}`} />
          <div className={`h-5 ${accent}`} />
          <div className="grid grid-cols-2 gap-1.5 h-12">
            <div className={box} />
            <div className={box} />
          </div>
        </div>
      );
    case 'three-column':
      return (
        <div className="flex flex-col gap-1.5 w-full">
          <div className={`h-2.5 ${bar}`} />
          <div className="grid grid-cols-3 gap-1.5 h-14">
            <div className={box} />
            <div className="bg-brand-500/35 border border-brand-500/60 rounded" />
            <div className={box} />
          </div>
          <div className={`h-2.5 ${bar}`} />
        </div>
      );
    case 'navbar-cards':
      return (
        <div className="flex flex-col gap-1.5 w-full">
          <div className={`h-3 ${accent}`} />
          <div className="grid grid-cols-3 gap-1.5 h-8">
            <div className={box} />
            <div className={box} />
            <div className={box} />
          </div>
          <div className="grid grid-cols-3 gap-1.5 h-8">
            <div className={box} />
            <div className={box} />
            <div className={box} />
          </div>
        </div>
      );
    case 'sidebar-content':
      return (
        <div className="flex flex-col gap-1.5 w-full">
          <div className={`h-2.5 ${bar}`} />
          <div className="grid grid-cols-4 gap-1.5 h-16">
            <div className={`col-span-1 ${accent} opacity-75`} />
            <div className={`col-span-3 ${box}`} />
          </div>
        </div>
      );
    case 'header-content-footer':
      return (
        <div className="flex flex-col gap-1.5 w-full">
          <div className={`h-4 ${accent}`} />
          <div className={`h-11 ${box}`} />
          <div className={`h-3 ${bar}`} />
        </div>
      );
    case 'landing-page':
      return (
        <div className="flex flex-col gap-1.5 w-full">
          <div className={`h-2 ${bar}`} />
          <div className="h-7 rounded bg-gradient-to-r from-brand-500 to-cyan-500" />
          <div className="grid grid-cols-4 gap-1 h-3">
            <div className={box} />
            <div className={box} />
            <div className={box} />
            <div className={box} />
          </div>
          <div className="grid grid-cols-3 gap-1 h-5">
            <div className={box} />
            <div className={box} />
            <div className={box} />
          </div>
        </div>
      );
    case 'image-gallery':
      return (
        <div className="flex flex-col gap-1.5 w-full">
          <div className={`h-2.5 ${bar}`} />
          <div className="grid grid-cols-3 gap-1.5 h-16">
            <div className="bg-gradient-to-br from-indigo-400 to-cyan-400 rounded-sm" />
            <div className="bg-gradient-to-br from-purple-400 to-pink-400 rounded-sm" />
            <div className="bg-gradient-to-br from-amber-400 to-rose-400 rounded-sm" />
            <div className="bg-gradient-to-br from-emerald-400 to-teal-400 rounded-sm" />
            <div className="bg-gradient-to-br from-sky-400 to-indigo-400 rounded-sm" />
            <div className="bg-gradient-to-br from-fuchsia-400 to-orange-400 rounded-sm" />
          </div>
        </div>
      );
    case 'dashboard':
      return (
        <div className="flex flex-col gap-1.5 w-full">
          <div className="grid grid-cols-4 gap-1 h-4">
            <div className={accent} />
            <div className={box} />
            <div className={box} />
            <div className={box} />
          </div>
          <div className="grid grid-cols-3 gap-1.5 h-13 flex-1">
            <div className="col-span-2 bg-slate-200 dark:bg-slate-700/70 rounded flex items-end gap-1 p-1.5 h-12">
              <div className="flex-1 h-1/3 bg-brand-400 rounded-t-sm" />
              <div className="flex-1 h-2/3 bg-brand-500 rounded-t-sm" />
              <div className="flex-1 h-1/2 bg-brand-400 rounded-t-sm" />
              <div className="flex-1 h-full bg-cyan-400 rounded-t-sm" />
            </div>
            <div className={box} />
          </div>
        </div>
      );
    case 'portfolio':
      return (
        <div className="flex flex-col gap-1.5 w-full">
          <div className="h-6 rounded bg-gradient-to-r from-violet-500 to-blue-500" />
          <div className="grid grid-cols-2 gap-1.5 h-12">
            <div className={box} />
            <div className={box} />
          </div>
        </div>
      );
  }
};

export const TemplatesModal: React.FC<TemplatesModalProps> = ({
  open,
  selectedId,
  onClose,
  onSelect,
}) => {
  const [category, setCategory] = useState<TemplateCategory>('all');
  if (!open) return null;

  const filtered =
    category === 'all'
      ? LAYOUT_TEMPLATES
      : LAYOUT_TEMPLATES.filter((t) => t.category === category);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/65 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Template gallery"
      onClick={onClose}
    >
      <div
        className="animate-modal-in w-full max-w-5xl max-h-[86vh] flex flex-col rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0e1422] shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              Choose a Layout Template
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              All templates generate clean, semantic HTML5 &amp; responsive CSS3 using Grid and Flexbox.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close templates gallery"
            className="p-2 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="px-6 py-3 border-b border-slate-200 dark:border-slate-800 flex items-center gap-2 overflow-x-auto">
          {CATEGORIES.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setCategory(c.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${
                category === c.id
                  ? 'bg-brand-600 text-white'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>

        <div className="flex-1 overflow-y-auto p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((tpl) => {
            const active = tpl.id === selectedId;
            return (
              <button
                key={tpl.id}
                type="button"
                onClick={() => {
                  onSelect(tpl.id);
                  onClose();
                }}
                className={`group text-left rounded-xl border p-3.5 transition-all flex flex-col gap-3 ${
                  active
                    ? 'border-brand-500 bg-brand-500/5 ring-2 ring-brand-500/25'
                    : 'border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/60 hover:border-brand-500/60 hover:-translate-y-0.5 hover:shadow-lg'
                }`}
              >
                <div className="h-28 rounded-lg bg-white dark:bg-[#0b101b] border border-slate-200 dark:border-slate-800 p-3 flex items-center justify-center relative">
                  <Wireframe id={tpl.id} />
                  {active && (
                    <span className="absolute top-2 right-2 w-5 h-5 rounded-full bg-brand-500 text-white flex items-center justify-center shadow">
                      <Check className="w-3 h-3" />
                    </span>
                  )}
                </div>
                <div className="space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-brand-600 dark:group-hover:text-brand-300 transition-colors">
                      {tpl.name}
                    </h3>
                    <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-slate-200/70 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                      {tpl.layoutTech}
                    </span>
                  </div>
                  <p className="text-[11.5px] text-slate-500 dark:text-slate-400 leading-snug">
                    {tpl.shortDesc}
                  </p>
                  <div className="flex flex-wrap gap-1 pt-1">
                    {tpl.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-1.5 py-0.5 text-[10px] rounded bg-slate-100 dark:bg-slate-800/80 text-slate-500 dark:text-slate-400"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
