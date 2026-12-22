import { AnimationPreset, DesignConfig, GradientConfig } from '../types/layout';

export interface ColorPalettePreset {
  id: string;
  name: string;
  colors: DesignConfig['colors'];
}

export const COLOR_PALETTES: ColorPalettePreset[] = [
  {
    id: 'indigo-light',
    name: 'Indigo Studio',
    colors: {
      background: '#f8fafc',
      surface: '#ffffff',
      text: '#0f172a',
      mutedText: '#475569',
      primary: '#4f46e5',
      primaryText: '#ffffff',
      accent: '#06b6d4',
      border: '#e2e8f0',
    },
  },
  {
    id: 'midnight',
    name: 'Midnight Pro',
    colors: {
      background: '#0b1120',
      surface: '#111a2e',
      text: '#f1f5f9',
      mutedText: '#94a3b8',
      primary: '#6366f1',
      primaryText: '#ffffff',
      accent: '#22d3ee',
      border: '#1e293b',
    },
  },
  {
    id: 'emerald',
    name: 'Forest Mint',
    colors: {
      background: '#f4faf7',
      surface: '#ffffff',
      text: '#062c22',
      mutedText: '#3b6456',
      primary: '#059669',
      primaryText: '#ffffff',
      accent: '#0ea5e9',
      border: '#d1fae5',
    },
  },
  {
    id: 'sunset',
    name: 'Warm Sunset',
    colors: {
      background: '#fffaf5',
      surface: '#ffffff',
      text: '#1c1917',
      mutedText: '#57534e',
      primary: '#ea580c',
      primaryText: '#ffffff',
      accent: '#e11d48',
      border: '#fed7aa',
    },
  },
  {
    id: 'ocean',
    name: 'Nordic Ocean',
    colors: {
      background: '#f0f7ff',
      surface: '#ffffff',
      text: '#0c1f38',
      mutedText: '#476582',
      primary: '#0284c7',
      primaryText: '#ffffff',
      accent: '#6366f1',
      border: '#bae6fd',
    },
  },
  {
    id: 'obsidian-gold',
    name: 'Obsidian Gold',
    colors: {
      background: '#111113',
      surface: '#1b1b1f',
      text: '#f5f5f4',
      mutedText: '#a8a29e',
      primary: '#d97706',
      primaryText: '#ffffff',
      accent: '#facc15',
      border: '#2e2e34',
    },
  },
];

export const GRADIENT_PRESETS: Array<{ name: string; gradient: Omit<GradientConfig, 'enabled' | 'target'> }> = [
  { name: 'Aurora', gradient: { type: 'linear', angle: 135, startColor: '#4f46e5', endColor: '#06b6d4' } },
  { name: 'Sunset', gradient: { type: 'linear', angle: 120, startColor: '#f97316', endColor: '#ec4899' } },
  { name: 'Emerald', gradient: { type: 'linear', angle: 135, startColor: '#059669', endColor: '#14b8a6' } },
  { name: 'Royal', gradient: { type: 'linear', angle: 135, startColor: '#7c3aed', endColor: '#2563eb' } },
  { name: 'Midnight', gradient: { type: 'radial', angle: 135, startColor: '#312e81', endColor: '#0f172a' } },
  { name: 'Rose', gradient: { type: 'linear', angle: 135, startColor: '#e11d48', endColor: '#f59e0b' } },
];

export const ANIMATION_PRESETS: Array<{
  id: AnimationPreset;
  label: string;
  desc: string;
}> = [
  { id: 'none', label: 'None', desc: 'Static instant render' },
  { id: 'fade-in', label: 'Fade In', desc: 'Smooth opacity entrance' },
  { id: 'slide-up', label: 'Slide Up', desc: 'Gentle vertical reveal' },
  { id: 'scale-hover', label: 'Scale Hover', desc: 'Lift & scale on cards/buttons' },
  { id: 'glow-hover', label: 'Glow Hover', desc: 'Soft accent ring on hover' },
];

export const DEFAULT_DESIGN_CONFIG: DesignConfig = {
  templateId: 'landing-page',
  siteTitle: 'NovaCraft Studio',
  colors: { ...COLOR_PALETTES[0].colors },
  typography: {
    fontFamily: "'Inter', system-ui, -apple-system, sans-serif",
    fontSize: 16,
    lineHeight: 1.6,
    headingScale: 1.25,
  },
  spacing: {
    pageMargin: 24,
    padding: 24,
    gap: 20,
    borderRadius: 12,
    maxWidth: 1160,
  },
  gradient: {
    enabled: true,
    type: 'linear',
    angle: 135,
    startColor: '#4f46e5',
    endColor: '#06b6d4',
    target: 'hero',
  },
  animation: {
    preset: 'scale-hover',
    durationMs: 260,
  },
  sections: [
    { id: 'nav-1', type: 'navbar', label: 'Navigation Bar', visible: true, locked: true },
    { id: 'hero-1', type: 'hero', label: 'Hero Banner', visible: true },
    { id: 'stats-1', type: 'stats', label: 'Key Metrics', visible: true },
    { id: 'cards-1', type: 'cards', label: 'Feature Cards', visible: true },
    { id: 'cta-1', type: 'cta', label: 'Call to Action', visible: true },
    { id: 'foot-1', type: 'footer', label: 'Footer', visible: true, locked: true },
  ],
};
