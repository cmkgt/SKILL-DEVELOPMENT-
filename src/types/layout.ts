export type TemplateId =
  | 'single-column'
  | 'two-column'
  | 'three-column'
  | 'navbar-cards'
  | 'sidebar-content'
  | 'header-content-footer'
  | 'landing-page'
  | 'image-gallery'
  | 'dashboard'
  | 'portfolio';

export type TemplateCategory = 'all' | 'basic' | 'marketing' | 'app' | 'creative';

export type ViewportMode = 'desktop' | 'tablet' | 'mobile';

export type AnimationPreset = 'none' | 'fade-in' | 'slide-up' | 'scale-hover' | 'glow-hover';

export type SectionType =
  | 'navbar'
  | 'header'
  | 'hero'
  | 'content'
  | 'two-column'
  | 'three-column'
  | 'cards'
  | 'sidebar-content'
  | 'gallery'
  | 'stats'
  | 'dashboard-grid'
  | 'portfolio-grid'
  | 'cta'
  | 'footer';

export interface SectionBlock {
  id: string;
  type: SectionType;
  label: string;
  visible: boolean;
  locked?: boolean;
}

export interface GradientConfig {
  enabled: boolean;
  type: 'linear' | 'radial';
  angle: number;
  startColor: string;
  endColor: string;
  target: 'hero' | 'button' | 'background';
}

export interface DesignConfig {
  templateId: TemplateId;
  siteTitle: string;
  colors: {
    background: string;
    surface: string;
    text: string;
    mutedText: string;
    primary: string;
    primaryText: string;
    accent: string;
    border: string;
  };
  typography: {
    fontFamily: string;
    fontSize: number; // base px
    lineHeight: number;
    headingScale: number;
  };
  spacing: {
    pageMargin: number; // outer container vertical/horizontal padding or margin px
    padding: number; // card/section inner padding px
    gap: number; // grid/flex gap px
    borderRadius: number; // px
    maxWidth: number; // container max-width px
  };
  gradient: GradientConfig;
  animation: {
    preset: AnimationPreset;
    durationMs: number;
  };
  sections: SectionBlock[];
}

export interface LayoutTemplate {
  id: TemplateId;
  name: string;
  shortDesc: string;
  category: Exclude<TemplateCategory, 'all'>;
  layoutTech: 'CSS Grid' | 'Flexbox' | 'Grid + Flexbox';
  tags: string[];
  defaultSections: SectionBlock[];
  recommendedPalette?: Partial<DesignConfig['colors']>;
  recommendedMaxWidth?: number;
  recommendedGradient?: Partial<GradientConfig>;
}

export interface SavedProject {
  id: string;
  name: string;
  updatedAt: string;
  config: DesignConfig;
}

export interface AuditIssue {
  id: string;
  level: 'pass' | 'warning' | 'fail';
  category: 'Contrast' | 'Semantics' | 'Typography' | 'Responsiveness';
  title: string;
  detail: string;
  ratio?: number;
  fixLabel?: string;
  fixKey?: 'text-contrast' | 'button-contrast' | 'muted-contrast' | 'font-size' | 'line-height';
}

export interface AuditReport {
  score: number;
  issues: AuditIssue[];
  textContrastRatio: number;
  buttonContrastRatio: number;
  mutedContrastRatio: number;
}

export interface CustomCodeOverride {
  enabled: boolean;
  html: string;
  css: string;
}

export interface ToastItem {
  id: string;
  message: string;
  type: 'success' | 'info' | 'warning' | 'error';
}
