export interface FontOption {
  id: string;
  label: string;
  family: string;
  category: 'Sans-serif' | 'Serif' | 'Display' | 'Monospace';
  sample: string;
}

export const FONT_OPTIONS: FontOption[] = [
  {
    id: 'inter',
    label: 'Inter',
    family: "'Inter', system-ui, -apple-system, sans-serif",
    category: 'Sans-serif',
    sample: 'Clean modern UI sans',
  },
  {
    id: 'system',
    label: 'System UI',
    family: "system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif",
    category: 'Sans-serif',
    sample: 'Native OS typography',
  },
  {
    id: 'poppins',
    label: 'Poppins',
    family: "'Poppins', 'Segoe UI', sans-serif",
    category: 'Sans-serif',
    sample: 'Geometric & friendly',
  },
  {
    id: 'plus-jakarta',
    label: 'Plus Jakarta Sans',
    family: "'Plus Jakarta Sans', 'Inter', sans-serif",
    category: 'Display',
    sample: 'Bold startup headlines',
  },
  {
    id: 'dm-sans',
    label: 'DM Sans',
    family: "'DM Sans', system-ui, sans-serif",
    category: 'Sans-serif',
    sample: 'Crisp editorial sans',
  },
  {
    id: 'georgia',
    label: 'Georgia',
    family: "Georgia, 'Times New Roman', serif",
    category: 'Serif',
    sample: 'Classic reading serif',
  },
  {
    id: 'playfair',
    label: 'Playfair Display',
    family: "'Playfair Display', Georgia, serif",
    category: 'Serif',
    sample: 'High-contrast luxury serif',
  },
  {
    id: 'jetbrains',
    label: 'JetBrains Mono',
    family: "'JetBrains Mono', 'Fira Code', ui-monospace, monospace",
    category: 'Monospace',
    sample: 'Technical developer feel',
  },
];

export const GOOGLE_FONTS_PREVIEW_LINK =
  'https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;700&family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500;700&family=Playfair+Display:wght@500;700&family=Plus+Jakarta+Sans:wght@400;600;700;800&family=Poppins:wght@400;500;600;700&display=swap';
