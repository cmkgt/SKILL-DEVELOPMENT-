import React from 'react';
import {
  LayoutTemplate as LayoutIcon,
  Palette,
  Type,
  Rows3,
  Sparkles,
  ShieldCheck,
  FolderHeart,
  Zap,
} from 'lucide-react';
import {
  AuditIssue,
  AuditReport,
  DesignConfig,
  SavedProject,
  TemplateId,
} from '../types/layout';
import { LAYOUT_TEMPLATES } from '../data/templates';
import { ANIMATION_PRESETS, COLOR_PALETTES } from '../data/defaults';
import { FONT_OPTIONS } from '../data/fonts';
import { AiSuggestion } from '../data/aiSuggestions';
import { ColorField } from './controls/ColorField';
import { SliderField } from './controls/SliderField';
import { GradientEditor } from './controls/GradientEditor';
import { SectionsManager } from './controls/SectionsManager';
import { AiSuggester } from './controls/AiSuggester';
import { AccessibilityPanel } from './controls/AccessibilityPanel';
import { ProjectsPanel } from './controls/ProjectsPanel';

export type LeftTab = 'layouts' | 'colors' | 'type' | 'sections' | 'effects' | 'ai' | 'a11y' | 'projects';

interface LeftPanelProps {
  activeTab: LeftTab;
  onTabChange: (tab: LeftTab) => void;
  config: DesignConfig;
  onUpdateConfig: (updater: (prev: DesignConfig) => DesignConfig) => void;
  onSelectTemplate: (id: TemplateId) => void;
  auditReport: AuditReport;
  onFixIssue: (key: NonNullable<AuditIssue['fixKey']>) => void;
  onApplyAiSuggestion: (suggestion: AiSuggestion) => void;
  savedProjects: SavedProject[];
  onSaveProject: (name: string) => void;
  onLoadProject: (project: SavedProject) => void;
  onDeleteProject: (id: string) => void;
  onImportProject: (config: DesignConfig, name: string) => void;
}

const TABS: Array<{ id: LeftTab; label: string; icon: React.ComponentType<{ className?: string }> }> = [
  { id: 'layouts', label: 'Layouts', icon: LayoutIcon },
  { id: 'colors', label: 'Colors', icon: Palette },
  { id: 'type', label: 'Type & Space', icon: Type },
  { id: 'sections', label: 'Sections', icon: Rows3 },
  { id: 'effects', label: 'Motion', icon: Zap },
  { id: 'ai', label: 'AI Ideas', icon: Sparkles },
  { id: 'a11y', label: 'A11y', icon: ShieldCheck },
  { id: 'projects', label: 'Saved', icon: FolderHeart },
];

export const LeftPanel: React.FC<LeftPanelProps> = ({
  activeTab,
  onTabChange,
  config,
  onUpdateConfig,
  onSelectTemplate,
  auditReport,
  onFixIssue,
  onApplyAiSuggestion,
  savedProjects,
  onSaveProject,
  onLoadProject,
  onDeleteProject,
  onImportProject,
}) => {
  return (
    <aside className="flex h-full min-h-0 bg-white dark:bg-[#0e1422] border-r border-slate-200 dark:border-slate-800">
      {/* Slim icon rail */}
      <div className="w-[62px] shrink-0 border-r border-slate-200 dark:border-slate-800/80 bg-slate-50/70 dark:bg-[#0b101b] flex flex-col items-center py-2 gap-1 overflow-y-auto">
        {TABS.map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onTabChange(tab.id)}
              className={`w-[50px] py-2 rounded-lg flex flex-col items-center justify-center gap-1 transition-all relative ${
                active
                  ? 'bg-brand-500/15 text-brand-600 dark:text-brand-300 font-semibold'
                  : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200 hover:bg-slate-200/50 dark:hover:bg-slate-800/50'
              }`}
              title={tab.label}
            >
              {active && (
                <span className="absolute left-0 top-2 bottom-2 w-0.5 rounded-r bg-brand-500" />
              )}
              <Icon className="w-4 h-4" />
              <span className="text-[9.5px] leading-none text-center truncate w-full px-0.5">
                {tab.label.split(' ')[0]}
              </span>
            </button>
          );
        })}
      </div>

      {/* Inspector content */}
      <div className="flex-1 min-w-0 flex flex-col min-h-0">
        <div className="px-3.5 py-2.5 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between shrink-0">
          <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            {TABS.find((t) => t.id === activeTab)?.label}
          </h2>
          {activeTab === 'layouts' && (
            <span className="text-[10px] font-mono text-slate-400">
              {LAYOUT_TEMPLATES.length} templates
            </span>
          )}
        </div>

        <div className="flex-1 overflow-y-auto p-3.5 space-y-4">
          {/* LAYOUTS TAB */}
          {activeTab === 'layouts' && (
            <div className="space-y-3">
              <div>
                <label className="block text-[11px] font-medium text-slate-500 dark:text-slate-400 mb-1">
                  Website / Project Title
                </label>
                <input
                  type="text"
                  value={config.siteTitle}
                  onChange={(e) =>
                    onUpdateConfig((prev) => ({ ...prev, siteTitle: e.target.value.slice(0, 48) }))
                  }
                  placeholder="Enter brand or site name"
                  className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 px-2.5 py-1.5 text-xs text-slate-800 dark:text-slate-100 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20"
                />
              </div>

              <div className="grid grid-cols-1 gap-2">
                {LAYOUT_TEMPLATES.map((tpl) => {
                  const selected = config.templateId === tpl.id;
                  return (
                    <button
                      key={tpl.id}
                      type="button"
                      onClick={() => onSelectTemplate(tpl.id)}
                      className={`w-full text-left p-2.5 rounded-xl border transition-all ${
                        selected
                          ? 'border-brand-500 bg-brand-500/10 ring-1 ring-brand-500/30'
                          : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/70 hover:border-slate-300 dark:hover:border-slate-700'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-semibold text-slate-900 dark:text-slate-100">
                          {tpl.name}
                        </span>
                        <span
                          className={`text-[9.5px] font-mono px-1.5 py-0.5 rounded-md ${
                            selected
                              ? 'bg-brand-500 text-white'
                              : 'bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400'
                          }`}
                        >
                          {tpl.layoutTech}
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 leading-snug">
                        {tpl.shortDesc}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* COLORS & GRADIENT TAB */}
          {activeTab === 'colors' && (
            <div className="space-y-4">
              <div className="space-y-2">
                <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                  Quick Palettes
                </span>
                <div className="grid grid-cols-2 gap-1.5">
                  {COLOR_PALETTES.map((pal) => (
                    <button
                      key={pal.id}
                      type="button"
                      onClick={() =>
                        onUpdateConfig((prev) => ({
                          ...prev,
                          colors: { ...pal.colors },
                        }))
                      }
                      className="flex items-center gap-2 p-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/80 hover:border-brand-500 transition-colors text-left"
                    >
                      <span className="flex -space-x-1 shrink-0">
                        <span
                          className="w-3.5 h-3.5 rounded-full border border-black/15"
                          style={{ background: pal.colors.background }}
                        />
                        <span
                          className="w-3.5 h-3.5 rounded-full border border-black/15"
                          style={{ background: pal.colors.primary }}
                        />
                        <span
                          className="w-3.5 h-3.5 rounded-full border border-black/15"
                          style={{ background: pal.colors.accent }}
                        />
                      </span>
                      <span className="text-[10.5px] font-medium text-slate-700 dark:text-slate-200 truncate">
                        {pal.name}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2.5 pt-2 border-t border-slate-200 dark:border-slate-800">
                <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                  Custom Colors
                </span>
                <ColorField
                  label="Background"
                  value={config.colors.background}
                  onChange={(background) =>
                    onUpdateConfig((p) => ({ ...p, colors: { ...p.colors, background } }))
                  }
                />
                <ColorField
                  label="Surface / Card"
                  value={config.colors.surface}
                  onChange={(surface) =>
                    onUpdateConfig((p) => ({ ...p, colors: { ...p.colors, surface } }))
                  }
                />
                <ColorField
                  label="Body Text"
                  value={config.colors.text}
                  onChange={(text) =>
                    onUpdateConfig((p) => ({ ...p, colors: { ...p.colors, text } }))
                  }
                />
                <ColorField
                  label="Muted Text"
                  value={config.colors.mutedText}
                  onChange={(mutedText) =>
                    onUpdateConfig((p) => ({ ...p, colors: { ...p.colors, mutedText } }))
                  }
                />
                <ColorField
                  label="Button / Primary"
                  value={config.colors.primary}
                  onChange={(primary) =>
                    onUpdateConfig((p) => ({ ...p, colors: { ...p.colors, primary } }))
                  }
                />
                <ColorField
                  label="Button Text"
                  value={config.colors.primaryText}
                  onChange={(primaryText) =>
                    onUpdateConfig((p) => ({ ...p, colors: { ...p.colors, primaryText } }))
                  }
                />
                <ColorField
                  label="Accent"
                  value={config.colors.accent}
                  onChange={(accent) =>
                    onUpdateConfig((p) => ({ ...p, colors: { ...p.colors, accent } }))
                  }
                />
                <ColorField
                  label="Border"
                  value={config.colors.border}
                  onChange={(border) =>
                    onUpdateConfig((p) => ({ ...p, colors: { ...p.colors, border } }))
                  }
                />
              </div>

              <GradientEditor
                gradient={config.gradient}
                onChange={(gradient) => onUpdateConfig((p) => ({ ...p, gradient }))}
              />
            </div>
          )}

          {/* TYPOGRAPHY & SPACING TAB */}
          {activeTab === 'type' && (
            <div className="space-y-4">
              <div className="space-y-2">
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-200">
                  Font Family
                </label>
                <div className="grid grid-cols-1 gap-1.5">
                  {FONT_OPTIONS.map((font) => {
                    const selected = config.typography.fontFamily === font.family;
                    return (
                      <button
                        key={font.id}
                        type="button"
                        onClick={() =>
                          onUpdateConfig((p) => ({
                            ...p,
                            typography: { ...p.typography, fontFamily: font.family },
                          }))
                        }
                        className={`flex items-center justify-between px-2.5 py-2 rounded-lg border text-left transition-colors ${
                          selected
                            ? 'border-brand-500 bg-brand-500/10 text-brand-700 dark:text-brand-300'
                            : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:border-slate-300 dark:hover:border-slate-700'
                        }`}
                      >
                        <div>
                          <div className="text-xs font-semibold">{font.label}</div>
                          <div className="text-[10px] text-slate-400">{font.sample}</div>
                        </div>
                        <span className="text-[9.5px] font-mono text-slate-400">
                          {font.category}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-3 pt-2 border-t border-slate-200 dark:border-slate-800">
                <span className="text-xs font-semibold text-slate-700 dark:text-slate-200 block">
                  Type Scale
                </span>
                <SliderField
                  label="Base Font Size"
                  value={config.typography.fontSize}
                  min={13}
                  max={22}
                  unit="px"
                  onChange={(fontSize) =>
                    onUpdateConfig((p) => ({ ...p, typography: { ...p.typography, fontSize } }))
                  }
                />
                <SliderField
                  label="Line Height"
                  value={config.typography.lineHeight}
                  min={1.2}
                  max={2.0}
                  step={0.05}
                  onChange={(lineHeight) =>
                    onUpdateConfig((p) => ({ ...p, typography: { ...p.typography, lineHeight } }))
                  }
                />
                <SliderField
                  label="Heading Scale"
                  value={config.typography.headingScale}
                  min={1.1}
                  max={1.45}
                  step={0.05}
                  unit="×"
                  onChange={(headingScale) =>
                    onUpdateConfig((p) => ({ ...p, typography: { ...p.typography, headingScale } }))
                  }
                />
              </div>

              <div className="space-y-3 pt-2 border-t border-slate-200 dark:border-slate-800">
                <span className="text-xs font-semibold text-slate-700 dark:text-slate-200 block">
                  Spacing & Layout
                </span>
                <SliderField
                  label="Page Margin"
                  value={config.spacing.pageMargin}
                  min={8}
                  max={64}
                  unit="px"
                  onChange={(pageMargin) =>
                    onUpdateConfig((p) => ({ ...p, spacing: { ...p.spacing, pageMargin } }))
                  }
                />
                <SliderField
                  label="Inner Padding"
                  value={config.spacing.padding}
                  min={10}
                  max={48}
                  unit="px"
                  onChange={(padding) =>
                    onUpdateConfig((p) => ({ ...p, spacing: { ...p.spacing, padding } }))
                  }
                />
                <SliderField
                  label="Grid / Flex Gap"
                  value={config.spacing.gap}
                  min={8}
                  max={44}
                  unit="px"
                  onChange={(gap) =>
                    onUpdateConfig((p) => ({ ...p, spacing: { ...p.spacing, gap } }))
                  }
                />
                <SliderField
                  label="Corner Radius"
                  value={config.spacing.borderRadius}
                  min={0}
                  max={28}
                  unit="px"
                  onChange={(borderRadius) =>
                    onUpdateConfig((p) => ({ ...p, spacing: { ...p.spacing, borderRadius } }))
                  }
                />
                <SliderField
                  label="Max Width"
                  value={config.spacing.maxWidth}
                  min={680}
                  max={1440}
                  step={20}
                  unit="px"
                  onChange={(maxWidth) =>
                    onUpdateConfig((p) => ({ ...p, spacing: { ...p.spacing, maxWidth } }))
                  }
                />
              </div>
            </div>
          )}

          {/* SECTIONS (DRAG & DROP) TAB */}
          {activeTab === 'sections' && (
            <SectionsManager
              sections={config.sections}
              onChange={(sections) => onUpdateConfig((p) => ({ ...p, sections }))}
            />
          )}

          {/* MOTION & EFFECTS TAB */}
          {activeTab === 'effects' && (
            <div className="space-y-4">
              <div>
                <h3 className="text-xs font-semibold text-slate-800 dark:text-slate-100 mb-1">
                  Animation & Hover Effects
                </h3>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  Add smooth CSS transitions, hover lifts, or entrance keyframes.
                </p>
              </div>
              <div className="space-y-1.5">
                {ANIMATION_PRESETS.map((preset) => {
                  const selected = config.animation.preset === preset.id;
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() =>
                        onUpdateConfig((p) => ({
                          ...p,
                          animation: { ...p.animation, preset: preset.id },
                        }))
                      }
                      className={`w-full text-left px-3 py-2.5 rounded-xl border transition-all ${
                        selected
                          ? 'border-brand-500 bg-brand-500/10 text-brand-700 dark:text-brand-300'
                          : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:border-slate-300 dark:hover:border-slate-700'
                      }`}
                    >
                      <div className="text-xs font-semibold">{preset.label}</div>
                      <div className="text-[10.5px] text-slate-500 dark:text-slate-400">
                        {preset.desc}
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="pt-2 border-t border-slate-200 dark:border-slate-800">
                <SliderField
                  label="Transition Duration"
                  value={config.animation.durationMs}
                  min={120}
                  max={900}
                  step={20}
                  unit="ms"
                  onChange={(durationMs) =>
                    onUpdateConfig((p) => ({ ...p, animation: { ...p.animation, durationMs } }))
                  }
                />
              </div>
            </div>
          )}

          {/* AI SUGGESTIONS TAB */}
          {activeTab === 'ai' && <AiSuggester onApply={onApplyAiSuggestion} />}

          {/* ACCESSIBILITY TAB */}
          {activeTab === 'a11y' && <AccessibilityPanel report={auditReport} onFix={onFixIssue} />}

          {/* SAVED PROJECTS TAB */}
          {activeTab === 'projects' && (
            <ProjectsPanel
              projects={savedProjects}
              currentConfig={config}
              onSave={onSaveProject}
              onLoad={onLoadProject}
              onDelete={onDeleteProject}
              onImport={onImportProject}
            />
          )}
        </div>
      </div>
    </aside>
  );
};
