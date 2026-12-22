import { DesignConfig, SavedProject } from '../types/layout';

const KEYS = {
  theme: 'layoutforge_theme',
  config: 'layoutforge_active_config',
  projects: 'layoutforge_saved_projects',
};

export function loadTheme(): 'dark' | 'light' {
  try {
    const val = localStorage.getItem(KEYS.theme);
    return val === 'light' ? 'light' : 'dark';
  } catch {
    return 'dark';
  }
}

export function saveTheme(theme: 'dark' | 'light'): void {
  try {
    localStorage.setItem(KEYS.theme, theme);
  } catch {
    // ignore storage quota errors
  }
}

export function loadActiveConfig(): DesignConfig | null {
  try {
    const raw = localStorage.getItem(KEYS.config);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as DesignConfig;
    if (!parsed || typeof parsed !== 'object' || !parsed.templateId || !parsed.colors || !Array.isArray(parsed.sections)) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

export function saveActiveConfig(config: DesignConfig): void {
  try {
    localStorage.setItem(KEYS.config, JSON.stringify(config));
  } catch {
    // ignore
  }
}

export function loadSavedProjects(): SavedProject[] {
  try {
    const raw = localStorage.getItem(KEYS.projects);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveProjectsList(projects: SavedProject[]): void {
  try {
    localStorage.setItem(KEYS.projects, JSON.stringify(projects));
  } catch {
    // ignore
  }
}
