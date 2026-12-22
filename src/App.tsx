import { useCallback, useEffect, useMemo, useState } from 'react';
import { Sliders, Eye, Code2 } from 'lucide-react';
import {
  AuditIssue,
  CustomCodeOverride,
  DesignConfig,
  SavedProject,
  TemplateId,
  ToastItem,
  ViewportMode,
} from './types/layout';
import { DEFAULT_DESIGN_CONFIG } from './data/defaults';
import { getTemplateById } from './data/templates';
import { AiSuggestion, applySuggestionToConfig } from './data/aiSuggestions';
import {
  buildPreviewDocument,
  generateCombinedFile,
  generateCss,
  generateHtml,
} from './utils/codeGenerator';
import { isDarkColor, runAccessibilityAudit } from './utils/accessibility';
import {
  loadActiveConfig,
  loadSavedProjects,
  loadTheme,
  saveActiveConfig,
  saveProjectsList,
  saveTheme,
} from './utils/storage';
import { copyToClipboard, downloadProjectZip, downloadTextFile } from './utils/exporter';
import { useHistory } from './hooks/useHistory';
import { TopNav } from './components/TopNav';
import { LeftPanel, LeftTab } from './components/LeftPanel';
import { PreviewPanel } from './components/PreviewPanel';
import { CodePanel, CodeTab } from './components/CodePanel';
import { BottomToolbar } from './components/BottomToolbar';
import { TemplatesModal } from './components/TemplatesModal';
import { AboutModal } from './components/AboutModal';
import { FullscreenModal } from './components/FullscreenModal';
import { ToastStack } from './components/Toast';

type MobilePane = 'customize' | 'preview' | 'code';

export function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>(() => loadTheme());
  const {
    state: config,
    set: setConfig,
    undo,
    redo,
    reset: resetHistory,
    canUndo,
    canRedo,
  } = useHistory<DesignConfig>(() => loadActiveConfig() ?? DEFAULT_DESIGN_CONFIG);

  const [leftTab, setLeftTab] = useState<LeftTab>('layouts');
  const [codeTab, setCodeTab] = useState<CodeTab>('html');
  const [viewport, setViewport] = useState<ViewportMode>('desktop');
  const [mobilePane, setMobilePane] = useState<MobilePane>('preview');
  const [isEditMode, setIsEditMode] = useState(false);
  const [customOverride, setCustomOverride] = useState<CustomCodeOverride>({
    enabled: false,
    html: '',
    css: '',
  });

  const [templatesOpen, setTemplatesOpen] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);
  const [fullscreenOpen, setFullscreenOpen] = useState(false);
  const [savedProjects, setSavedProjects] = useState<SavedProject[]>(() => loadSavedProjects());
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const pushToast = useCallback((message: string, type: ToastItem['type'] = 'success') => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setToasts((prev) => [...prev.slice(-3), { id, message, type }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 2800);
  }, []);

  // Sync theme class on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') root.classList.add('dark');
    else root.classList.remove('dark');
    saveTheme(theme);
  }, [theme]);

  // Persist active config
  useEffect(() => {
    saveActiveConfig(config);
  }, [config]);

  // Generate clean HTML & CSS
  const generatedHtml = useMemo(() => generateHtml(config), [config]);
  const generatedCss = useMemo(() => generateCss(config), [config]);

  const activeHtml = customOverride.enabled ? customOverride.html : generatedHtml;
  const activeCss = customOverride.enabled ? customOverride.css : generatedCss;
  const previewDoc = useMemo(
    () => buildPreviewDocument(activeHtml, activeCss),
    [activeHtml, activeCss]
  );

  // Real-time WCAG accessibility audit
  const auditReport = useMemo(
    () => runAccessibilityAudit(config, activeHtml),
    [config, activeHtml]
  );

  const currentTemplate = useMemo(() => getTemplateById(config.templateId), [config.templateId]);

  // Handlers
  const handleSelectTemplate = useCallback(
    (id: TemplateId) => {
      const tpl = getTemplateById(id);
      setCustomOverride({ enabled: false, html: '', css: '' });
      setIsEditMode(false);
      setConfig((prev) => ({
        ...prev,
        templateId: tpl.id,
        sections: tpl.defaultSections.map((s) => ({ ...s })),
        spacing: {
          ...prev.spacing,
          maxWidth: tpl.recommendedMaxWidth ?? prev.spacing.maxWidth,
        },
        colors: tpl.recommendedPalette ? { ...prev.colors, ...tpl.recommendedPalette } : prev.colors,
        gradient: tpl.recommendedGradient ? { ...prev.gradient, ...tpl.recommendedGradient } : prev.gradient,
      }));
      pushToast(`Switched to ${tpl.name} layout`, 'info');
    },
    [setConfig, pushToast]
  );

  const handleToggleEditMode = () => {
    if (!isEditMode && !customOverride.enabled) {
      setCustomOverride({ enabled: true, html: generatedHtml, css: generatedCss });
    }
    setIsEditMode((v) => !v);
  };

  const handleCustomCodeChange = (kind: 'html' | 'css', value: string) => {
    setCustomOverride((prev) => ({
      enabled: true,
      html: kind === 'html' ? value : prev.html || generatedHtml,
      css: kind === 'css' ? value : prev.css || generatedCss,
    }));
  };

  const handleResetCustomOverride = () => {
    setCustomOverride({ enabled: false, html: '', css: '' });
    setIsEditMode(false);
    pushToast('Synced code back to live visual controls', 'info');
  };

  const handleCopy = async (content: string, label: string) => {
    const ok = await copyToClipboard(content);
    if (ok) pushToast(`${label} code copied to clipboard`);
    else pushToast('Could not copy automatically — please copy manually', 'error');
  };

  const handleCopyAll = () => {
    const singleFile = generateCombinedFile(activeHtml, activeCss);
    void handleCopy(singleFile, 'Complete HTML + CSS');
  };

  const handleDownloadHtml = () => {
    downloadTextFile('index.html', activeHtml, 'text/html;charset=utf-8');
    pushToast('Downloaded index.html');
  };

  const handleDownloadCss = () => {
    downloadTextFile('styles.css', activeCss, 'text/css;charset=utf-8');
    pushToast('Downloaded styles.css');
  };

  const handleExportZip = async () => {
    try {
      await downloadProjectZip(config.siteTitle || 'layoutforge-site', activeHtml, activeCss);
      pushToast('Exported project ZIP bundle');
    } catch {
      pushToast('Failed to generate ZIP file', 'error');
    }
  };

  const handleReset = () => {
    setCustomOverride({ enabled: false, html: '', css: '' });
    setIsEditMode(false);
    resetHistory(DEFAULT_DESIGN_CONFIG);
    pushToast('Restored default layout & settings', 'warning');
  };

  const handleFixIssue = (fixKey: NonNullable<AuditIssue['fixKey']>) => {
    setConfig((prev) => {
      const darkSurface = isDarkColor(prev.colors.surface);
      const darkPrimary = isDarkColor(prev.colors.primary);
      switch (fixKey) {
        case 'text-contrast':
          return {
            ...prev,
            colors: { ...prev.colors, text: darkSurface ? '#f8fafc' : '#0f172a' },
          };
        case 'button-contrast':
          return {
            ...prev,
            colors: { ...prev.colors, primaryText: darkPrimary ? '#ffffff' : '#0f172a' },
          };
        case 'muted-contrast':
          return {
            ...prev,
            colors: { ...prev.colors, mutedText: darkSurface ? '#cbd5e1' : '#334155' },
          };
        case 'font-size':
          return { ...prev, typography: { ...prev.typography, fontSize: 16 } };
        case 'line-height':
          return { ...prev, typography: { ...prev.typography, lineHeight: 1.6 } };
      }
    });
    pushToast('Applied accessibility improvement');
  };

  const handleApplyAi = (suggestion: AiSuggestion) => {
    setCustomOverride({ enabled: false, html: '', css: '' });
    setIsEditMode(false);
    setConfig((prev) => applySuggestionToConfig(prev, suggestion));
    pushToast(`Applied "${suggestion.title}"`);
  };

  const handleSaveProject = useCallback(
    (name: string) => {
      const newProj: SavedProject = {
        id: `proj-${Date.now().toString(36)}`,
        name,
        updatedAt: new Date().toISOString(),
        config,
      };
      setSavedProjects((prev) => {
        const next = [newProj, ...prev].slice(0, 20);
        saveProjectsList(next);
        return next;
      });
      pushToast(`Saved "${name}" to browser storage`);
    },
    [config, pushToast]
  );

  const handleLoadProject = (project: SavedProject) => {
    setCustomOverride({ enabled: false, html: '', css: '' });
    setIsEditMode(false);
    setConfig(project.config);
    pushToast(`Loaded "${project.name}"`, 'info');
  };

  const handleDeleteProject = (id: string) => {
    setSavedProjects((prev) => {
      const next = prev.filter((p) => p.id !== id);
      saveProjectsList(next);
      return next;
    });
    pushToast('Deleted saved project', 'warning');
  };

  const handleImportProject = (cfg: DesignConfig, name: string) => {
    setCustomOverride({ enabled: false, html: '', css: '' });
    setIsEditMode(false);
    setConfig(cfg);
    pushToast(`Imported "${name}"`);
  };

  // Global keyboard shortcuts
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setTemplatesOpen(false);
        setAboutOpen(false);
        setFullscreenOpen(false);
        return;
      }

      const target = e.target as HTMLElement | null;
      const isInput =
        target &&
        (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable);

      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 's') {
        e.preventDefault();
        handleSaveProject(`${config.siteTitle || 'Layout'} Snapshot`);
        return;
      }

      if (isInput) return;

      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'z') {
        e.preventDefault();
        if (e.shiftKey) redo();
        else undo();
      } else if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'y') {
        e.preventDefault();
        redo();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [undo, redo, handleSaveProject, config.siteTitle]);

  return (
    <div className="h-screen w-screen overflow-hidden flex flex-col bg-slate-50 dark:bg-[#0b0f19] text-slate-900 dark:text-slate-100">
      <TopNav
        theme={theme}
        onToggleTheme={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
        onOpenTemplates={() => setTemplatesOpen(true)}
        onOpenAbout={() => setAboutOpen(true)}
        onGoHome={() => {
          setTemplatesOpen(false);
          setAboutOpen(false);
          setLeftTab('layouts');
          setMobilePane('preview');
        }}
        canUndo={canUndo}
        canRedo={canRedo}
        onUndo={undo}
        onRedo={redo}
        a11yScore={auditReport.score}
        onOpenA11y={() => {
          setLeftTab('a11y');
          setMobilePane('customize');
        }}
        templateName={currentTemplate.name}
      />

      {/* Mobile pane switcher */}
      <div className="lg:hidden shrink-0 grid grid-cols-3 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0e1422]">
        {(
          [
            { id: 'customize', label: 'Customize', icon: Sliders },
            { id: 'preview', label: 'Preview', icon: Eye },
            { id: 'code', label: 'Code', icon: Code2 },
          ] as const
        ).map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            type="button"
            onClick={() => setMobilePane(id)}
            className={`py-2.5 flex items-center justify-center gap-1.5 text-xs font-semibold border-b-2 transition-colors ${
              mobilePane === id
                ? 'border-brand-500 text-brand-600 dark:text-brand-300 bg-brand-500/5'
                : 'border-transparent text-slate-500 dark:text-slate-400'
            }`}
          >
            <Icon className="w-3.5 h-3.5" />
            {label}
          </button>
        ))}
      </div>

      {/* Main 3-Panel Studio Workbench */}
      <main className="flex-1 min-h-0 grid grid-cols-1 lg:grid-cols-[310px_minmax(0,1fr)_390px] xl:grid-cols-[330px_minmax(0,1fr)_440px]">
        {/* Left Customization Panel */}
        <div className={`${mobilePane === 'customize' ? 'block' : 'hidden'} lg:block min-h-0 h-full`}>
          <LeftPanel
            activeTab={leftTab}
            onTabChange={setLeftTab}
            config={config}
            onUpdateConfig={(updater) => {
              setConfig(updater);
              if (customOverride.enabled) {
                setCustomOverride({ enabled: false, html: '', css: '' });
                setIsEditMode(false);
              }
            }}
            onSelectTemplate={handleSelectTemplate}
            auditReport={auditReport}
            onFixIssue={handleFixIssue}
            onApplyAiSuggestion={handleApplyAi}
            savedProjects={savedProjects}
            onSaveProject={handleSaveProject}
            onLoadProject={handleLoadProject}
            onDeleteProject={handleDeleteProject}
            onImportProject={handleImportProject}
          />
        </div>

        {/* Center Live Preview */}
        <div className={`${mobilePane === 'preview' ? 'block' : 'hidden'} lg:block min-h-0 h-full`}>
          <PreviewPanel
            srcDoc={previewDoc}
            viewport={viewport}
            onViewportChange={setViewport}
            onOpenFullscreen={() => setFullscreenOpen(true)}
            isCustomCode={customOverride.enabled}
            siteTitle={config.siteTitle}
          />
        </div>

        {/* Right Code Output Panel */}
        <div className={`${mobilePane === 'code' ? 'block' : 'hidden'} lg:block min-h-0 h-full`}>
          <CodePanel
            html={activeHtml}
            css={activeCss}
            activeTab={codeTab}
            onTabChange={setCodeTab}
            isEditMode={isEditMode}
            onToggleEditMode={handleToggleEditMode}
            onCustomCodeChange={handleCustomCodeChange}
            isCustomOverride={customOverride.enabled}
            onResetCustomOverride={handleResetCustomOverride}
            onCopy={handleCopy}
          />
        </div>
      </main>

      <BottomToolbar
        onCopyAll={handleCopyAll}
        onDownloadHtml={handleDownloadHtml}
        onDownloadCss={handleDownloadCss}
        onExportZip={() => void handleExportZip()}
        onReset={handleReset}
        canUndo={canUndo}
        canRedo={canRedo}
        onUndo={undo}
        onRedo={redo}
        templateName={currentTemplate.name}
        sectionCount={config.sections.filter((s) => s.visible).length}
      />

      <TemplatesModal
        open={templatesOpen}
        selectedId={config.templateId}
        onClose={() => setTemplatesOpen(false)}
        onSelect={handleSelectTemplate}
      />

      <AboutModal open={aboutOpen} onClose={() => setAboutOpen(false)} />

      <FullscreenModal
        open={fullscreenOpen}
        srcDoc={previewDoc}
        title={config.siteTitle || currentTemplate.name}
        initialViewport={viewport}
        onClose={() => setFullscreenOpen(false)}
      />

      <ToastStack
        toasts={toasts}
        onDismiss={(id) => setToasts((prev) => prev.filter((t) => t.id !== id))}
      />
    </div>
  );
}

export default App;
