import React, { useState } from 'react';
import { Save, FolderOpen, Trash2, Download, Upload } from 'lucide-react';
import { DesignConfig, SavedProject } from '../../types/layout';
import { downloadTextFile } from '../../utils/exporter';

interface ProjectsPanelProps {
  projects: SavedProject[];
  currentConfig: DesignConfig;
  onSave: (name: string) => void;
  onLoad: (project: SavedProject) => void;
  onDelete: (id: string) => void;
  onImport: (config: DesignConfig, name: string) => void;
}

export const ProjectsPanel: React.FC<ProjectsPanelProps> = ({
  projects,
  currentConfig,
  onSave,
  onLoad,
  onDelete,
  onImport,
}) => {
  const [name, setName] = useState('');
  const [error, setError] = useState('');

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = name.trim() || `${currentConfig.siteTitle || 'Untitled'} (${currentConfig.templateId})`;
    onSave(trimmed);
    setName('');
    setError('');
  };

  const handleExportJson = () => {
    const payload = {
      name: currentConfig.siteTitle || 'LayoutForge Project',
      exportedAt: new Date().toISOString(),
      config: currentConfig,
    };
    downloadTextFile('layoutforge-project.json', JSON.stringify(payload, null, 2), 'application/json');
  };

  const handleImportJson = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        const cfg: DesignConfig = parsed.config ?? parsed;
        if (!cfg || !cfg.templateId || !cfg.colors || !Array.isArray(cfg.sections)) {
          setError('Invalid LayoutForge project file.');
          return;
        }
        onImport(cfg, parsed.name || file.name.replace(/\.json$/i, ''));
        setError('');
      } catch {
        setError('Could not parse JSON file.');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  return (
    <div className="space-y-3">
      <form onSubmit={handleSave} className="space-y-2">
        <label className="block text-xs font-semibold text-slate-700 dark:text-slate-200">
          Save Current Layout
        </label>
        <div className="flex gap-1.5">
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Project name..."
            className="flex-1 min-w-0 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-2.5 py-1.5 text-xs text-slate-800 dark:text-slate-100 placeholder:text-slate-400 focus:border-brand-500 focus:outline-none"
          />
          <button
            type="submit"
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold bg-brand-600 hover:bg-brand-500 text-white shrink-0 transition-colors"
          >
            <Save className="w-3.5 h-3.5" />
            Save
          </button>
        </div>
      </form>

      <div className="grid grid-cols-2 gap-1.5">
        <button
          type="button"
          onClick={handleExportJson}
          className="inline-flex items-center justify-center gap-1.5 py-1.5 px-2 rounded-lg border border-slate-200 dark:border-slate-700 text-[11px] font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
        >
          <Download className="w-3.5 h-3.5" />
          Export JSON
        </button>
        <label className="inline-flex items-center justify-center gap-1.5 py-1.5 px-2 rounded-lg border border-slate-200 dark:border-slate-700 text-[11px] font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer transition-colors">
          <Upload className="w-3.5 h-3.5" />
          Import JSON
          <input type="file" accept=".json,application/json" onChange={handleImportJson} className="hidden" />
        </label>
      </div>

      {error && (
        <p className="text-[11px] text-rose-500 bg-rose-500/10 border border-rose-500/20 rounded-md px-2 py-1">
          {error}
        </p>
      )}

      <div className="space-y-1.5 pt-2 border-t border-slate-200 dark:border-slate-800">
        <div className="flex items-center justify-between text-[11px] font-semibold text-slate-500 dark:text-slate-400">
          <span>Saved in Browser ({projects.length})</span>
        </div>

        {projects.length === 0 ? (
          <div className="rounded-lg border border-dashed border-slate-300 dark:border-slate-700 p-4 text-center text-[11px] text-slate-500 dark:text-slate-400">
            No saved projects yet. Save your current layout to revisit it anytime.
          </div>
        ) : (
          <ul className="space-y-1.5 max-h-60 overflow-y-auto pr-0.5">
            {projects.map((proj) => (
              <li
                key={proj.id}
                className="flex items-center gap-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-2"
              >
                <div
                  className="w-6 h-6 rounded-md shrink-0 border border-black/10"
                  style={{ background: proj.config.colors.primary }}
                />
                <div className="flex-1 min-w-0">
                  <div className="text-xs font-semibold text-slate-800 dark:text-slate-100 truncate">
                    {proj.name}
                  </div>
                  <div className="text-[10px] text-slate-400">
                    {proj.config.templateId} &middot; {new Date(proj.updatedAt).toLocaleDateString()}
                  </div>
                </div>
                <button
                  type="button"
                  title="Load project"
                  onClick={() => onLoad(proj)}
                  className="p-1.5 rounded-md text-brand-600 dark:text-brand-400 hover:bg-brand-500/10 transition-colors"
                >
                  <FolderOpen className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  title="Delete project"
                  onClick={() => onDelete(proj.id)}
                  className="p-1.5 rounded-md text-slate-400 hover:text-rose-500 hover:bg-rose-500/10 transition-colors"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};
