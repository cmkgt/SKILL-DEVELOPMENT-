import { DesignConfig, TemplateId } from '../types/layout';
import { COLOR_PALETTES } from './defaults';
import { getTemplateById } from './templates';

export interface AiSuggestion {
  id: string;
  title: string;
  reason: string;
  templateId: TemplateId;
  paletteIndex: number;
  fontFamily: string;
  gradientEnabled: boolean;
  gradientStart: string;
  gradientEnd: string;
  animationPreset: DesignConfig['animation']['preset'];
}

export const QUICK_PROMPTS = [
  'Dark analytics dashboard for a startup',
  'Minimal personal portfolio for a developer',
  'Bright SaaS landing page with gradient hero',
  'Clean documentation site with sidebar',
  'Photography image gallery showcase',
  'Simple college blog article layout',
];

function buildSmartSuggestion(prompt: string): AiSuggestion[] {
  const q = prompt.toLowerCase();
  const isDark = /(dark|night|midnight|neon|cyber|obsidian|developer|coding|dashboard)/.test(q);
  const suggestions: AiSuggestion[] = [];

  if (/(dashboard|analytics|admin|kpi|metric|chart|tracker)/.test(q)) {
    suggestions.push({
      id: 'ai-dash',
      title: 'Executive Analytics Dashboard',
      reason: 'KPI summary row paired with weekly bar chart and activity feed on a crisp high-contrast dark canvas.',
      templateId: 'dashboard',
      paletteIndex: isDark ? 1 : 0,
      fontFamily: "'Inter', system-ui, -apple-system, sans-serif",
      gradientEnabled: false,
      gradientStart: '#6366f1',
      gradientEnd: '#22d3ee',
      animationPreset: 'glow-hover',
    });
  }

  if (/(portfolio|resume|personal|designer|freelance|showcase|developer)/.test(q)) {
    suggestions.push({
      id: 'ai-port',
      title: 'Creative Developer Portfolio',
      reason: 'Pairs a punchy intro hero with a responsive 2-column project grid and clear contact CTA.',
      templateId: 'portfolio',
      paletteIndex: isDark ? 5 : 0,
      fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
      gradientEnabled: true,
      gradientStart: isDark ? '#d97706' : '#7c3aed',
      gradientEnd: isDark ? '#9f1239' : '#2563eb',
      animationPreset: 'scale-hover',
    });
  }

  if (/(gallery|photo|image|art|museum|visual|masonry)/.test(q)) {
    suggestions.push({
      id: 'ai-gal',
      title: 'Editorial Image Gallery',
      reason: 'Captioned responsive CSS Grid with 5:3 framing and gentle hover zoom puts visual work front and center.',
      templateId: 'image-gallery',
      paletteIndex: isDark ? 1 : 4,
      fontFamily: "'DM Sans', system-ui, sans-serif",
      gradientEnabled: false,
      gradientStart: '#0284c7',
      gradientEnd: '#6366f1',
      animationPreset: 'scale-hover',
    });
  }

  if (/(doc|documentation|sidebar|wiki|manual|reference|guide)/.test(q)) {
    suggestions.push({
      id: 'ai-docs',
      title: 'Structured Docs Workspace',
      reason: 'Persistent left navigation sidebar keeps topics accessible beside a spacious main reading pane.',
      templateId: 'sidebar-content',
      paletteIndex: isDark ? 1 : 0,
      fontFamily: "'Inter', system-ui, -apple-system, sans-serif",
      gradientEnabled: false,
      gradientStart: '#4f46e5',
      gradientEnd: '#06b6d4',
      animationPreset: 'fade-in',
    });
  }

  if (/(blog|article|essay|news|reading|minimal|single|college|report)/.test(q)) {
    suggestions.push({
      id: 'ai-blog',
      title: 'Focused Single-Column Article',
      reason: 'Narrower 780px measure with serif typography optimizes reading comfort for long-form posts.',
      templateId: 'single-column',
      paletteIndex: 2,
      fontFamily: "Georgia, 'Times New Roman', serif",
      gradientEnabled: false,
      gradientStart: '#059669',
      gradientEnd: '#14b8a6',
      animationPreset: 'fade-in',
    });
  }

  if (/(landing|saas|startup|product|launch|marketing|hero|agency)/.test(q) || suggestions.length === 0) {
    suggestions.push({
      id: 'ai-land',
      title: 'Conversion-Focused Landing Page',
      reason: 'Combines an Aurora gradient hero, social-proof metrics, feature cards, and a closing CTA.',
      templateId: 'landing-page',
      paletteIndex: /(warm|orange|sunset|food|travel)/.test(q)
        ? 3
        : /(green|eco|nature|mint|health)/.test(q)
        ? 2
        : isDark
        ? 1
        : 0,
      fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
      gradientEnabled: true,
      gradientStart: /(warm|orange|sunset)/.test(q) ? '#ea580c' : /(green|eco)/.test(q) ? '#059669' : '#4f46e5',
      gradientEnd: /(warm|orange|sunset)/.test(q) ? '#e11d48' : /(green|eco)/.test(q) ? '#14b8a6' : '#06b6d4',
      animationPreset: 'scale-hover',
    });
  }

  // Always add a complementary alternative
  if (suggestions.length < 2) {
    suggestions.push({
      id: 'ai-cards',
      title: 'Navbar + Modern Card Grid',
      reason: 'Versatile catalog layout suited for courses, projects, products, or team directories.',
      templateId: 'navbar-cards',
      paletteIndex: isDark ? 1 : 4,
      fontFamily: "'Poppins', 'Segoe UI', sans-serif",
      gradientEnabled: false,
      gradientStart: '#0284c7',
      gradientEnd: '#6366f1',
      animationPreset: 'slide-up',
    });
  }

  return suggestions.slice(0, 3);
}

export function generateLayoutSuggestions(prompt: string): AiSuggestion[] {
  return buildSmartSuggestion(prompt);
}

export function applySuggestionToConfig(current: DesignConfig, suggestion: AiSuggestion): DesignConfig {
  const tpl = getTemplateById(suggestion.templateId);
  const palette = COLOR_PALETTES[suggestion.paletteIndex]?.colors ?? current.colors;

  return {
    ...current,
    templateId: tpl.id,
    colors: { ...palette },
    typography: {
      ...current.typography,
      fontFamily: suggestion.fontFamily,
    },
    spacing: {
      ...current.spacing,
      maxWidth: tpl.recommendedMaxWidth ?? current.spacing.maxWidth,
    },
    gradient: {
      ...current.gradient,
      enabled: suggestion.gradientEnabled,
      startColor: suggestion.gradientStart,
      endColor: suggestion.gradientEnd,
      target: 'hero',
    },
    animation: {
      ...current.animation,
      preset: suggestion.animationPreset,
    },
    sections: tpl.defaultSections.map((s) => ({ ...s })),
  };
}
