import React, { useState } from 'react';
import {
  GripVertical,
  Eye,
  EyeOff,
  Trash2,
  Plus,
  ChevronUp,
  ChevronDown,
  Lock,
} from 'lucide-react';
import { SectionBlock, SectionType } from '../../types/layout';
import { ADDABLE_SECTIONS } from '../../data/templates';

interface SectionsManagerProps {
  sections: SectionBlock[];
  onChange: (next: SectionBlock[]) => void;
}

export const SectionsManager: React.FC<SectionsManagerProps> = ({ sections, onChange }) => {
  const [dragIndex, setDragIndex] = useState<number | null>(null);
  const [overIndex, setOverIndex] = useState<number | null>(null);
  const [showAddMenu, setShowAddMenu] = useState(false);

  const reorder = (from: number, to: number) => {
    if (from === to || from < 0 || to < 0 || from >= sections.length || to >= sections.length) return;
    const copy = [...sections];
    const [moved] = copy.splice(from, 1);
    copy.splice(to, 0, moved);
    onChange(copy);
  };

  const toggleVisibility = (id: string) => {
    onChange(sections.map((s) => (s.id === id ? { ...s, visible: !s.visible } : s)));
  };

  const removeSection = (id: string) => {
    onChange(sections.filter((s) => s.id !== id));
  };

  const addSection = (type: SectionType, label: string) => {
    const newBlock: SectionBlock = {
      id: `${type}-${Date.now().toString(36)}`,
      type,
      label,
      visible: true,
    };
    const footerIdx = sections.findIndex((s) => s.type === 'footer');
    if (footerIdx !== -1) {
      const next = [...sections];
      next.splice(footerIdx, 0, newBlock);
      onChange(next);
    } else {
      onChange([...sections, newBlock]);
    }
    setShowAddMenu(false);
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-xs font-semibold text-slate-800 dark:text-slate-100">
            Page Sections
          </h3>
          <p className="text-[11px] text-slate-500 dark:text-slate-400">
            Drag to reorder or toggle visibility
          </p>
        </div>
        <button
          type="button"
          onClick={() => setShowAddMenu((v) => !v)}
          className="inline-flex items-center gap-1 px-2 py-1 rounded-md text-[11px] font-medium bg-brand-500 text-white hover:bg-brand-600 transition-colors"
        >
          <Plus className="w-3 h-3" />
          Add
        </button>
      </div>

      {showAddMenu && (
        <div className="rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 p-1.5 space-y-1 max-h-56 overflow-y-auto">
          {ADDABLE_SECTIONS.map((item) => (
            <button
              key={item.type}
              type="button"
              onClick={() => addSection(item.type, item.label)}
              className="w-full text-left px-2 py-1.5 rounded-md hover:bg-white dark:hover:bg-slate-800 transition-colors"
            >
              <div className="text-xs font-medium text-slate-800 dark:text-slate-100">
                {item.label}
              </div>
              <div className="text-[10px] text-slate-500 dark:text-slate-400">{item.desc}</div>
            </button>
          ))}
        </div>
      )}

      <ul className="space-y-1.5">
        {sections.map((section, idx) => (
          <li
            key={section.id}
            draggable={!section.locked}
            onDragStart={(e) => {
              if (section.locked) {
                e.preventDefault();
                return;
              }
              setDragIndex(idx);
              e.dataTransfer.effectAllowed = 'move';
            }}
            onDragOver={(e) => {
              if (dragIndex === null || section.locked) return;
              e.preventDefault();
              setOverIndex(idx);
            }}
            onDragLeave={() => {
              if (overIndex === idx) setOverIndex(null);
            }}
            onDrop={(e) => {
              e.preventDefault();
              if (dragIndex !== null && !section.locked) {
                reorder(dragIndex, idx);
              }
              setDragIndex(null);
              setOverIndex(null);
            }}
            onDragEnd={() => {
              setDragIndex(null);
              setOverIndex(null);
            }}
            className={`group flex items-center gap-1.5 px-2 py-2 rounded-lg border text-xs transition-all ${
              overIndex === idx && dragIndex !== idx
                ? 'border-brand-500 bg-brand-500/10'
                : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/70'
            } ${!section.visible ? 'opacity-55' : ''}`}
          >
            {section.locked ? (
              <Lock className="w-3.5 h-3.5 text-slate-400 shrink-0" />
            ) : (
              <GripVertical className="w-3.5 h-3.5 text-slate-400 group-hover:text-brand-500 cursor-grab shrink-0" />
            )}

            <div className="flex-1 min-w-0">
              <div className="font-medium text-slate-800 dark:text-slate-100 truncate">
                {section.label}
              </div>
              <div className="text-[10px] font-mono text-slate-400">{section.type}</div>
            </div>

            {!section.locked && (
              <div className="flex items-center gap-0.5">
                <button
                  type="button"
                  title="Move up"
                  disabled={idx <= 0 || sections[idx - 1]?.locked}
                  onClick={() => reorder(idx, idx - 1)}
                  className="p-1 rounded text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 disabled:opacity-25"
                >
                  <ChevronUp className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  title="Move down"
                  disabled={idx >= sections.length - 1 || sections[idx + 1]?.locked}
                  onClick={() => reorder(idx, idx + 1)}
                  className="p-1 rounded text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 disabled:opacity-25"
                >
                  <ChevronDown className="w-3.5 h-3.5" />
                </button>
              </div>
            )}

            <button
              type="button"
              title={section.visible ? 'Hide section' : 'Show section'}
              onClick={() => toggleVisibility(section.id)}
              className="p-1 rounded text-slate-400 hover:text-brand-500 transition-colors"
            >
              {section.visible ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
            </button>

            {!section.locked && (
              <button
                type="button"
                title="Remove section"
                onClick={() => removeSection(section.id)}
                className="p-1 rounded text-slate-400 hover:text-rose-500 transition-colors"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
};
