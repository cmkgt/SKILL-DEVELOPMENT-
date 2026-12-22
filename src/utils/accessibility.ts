import { AuditIssue, AuditReport, DesignConfig } from '../types/layout';

function hexToRgb(hex: string): [number, number, number] | null {
  const cleaned = hex.trim().replace(/^#/, '');
  if (!/^[0-9a-fA-F]{3}$|^[0-9a-fA-F]{6}$/.test(cleaned)) return null;
  const full =
    cleaned.length === 3
      ? cleaned
          .split('')
          .map((c) => c + c)
          .join('')
      : cleaned;
  const num = parseInt(full, 16);
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
}

function relativeLuminance(hex: string): number {
  const rgb = hexToRgb(hex);
  if (!rgb) return 0;
  const [r, g, b] = rgb.map((v) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function getContrastRatio(fg: string, bg: string): number {
  const l1 = relativeLuminance(fg);
  const l2 = relativeLuminance(bg);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return Math.round(((lighter + 0.05) / (darker + 0.05)) * 100) / 100;
}

export function isDarkColor(hex: string): boolean {
  return relativeLuminance(hex) < 0.35;
}

export function runAccessibilityAudit(config: DesignConfig, html: string): AuditReport {
  const issues: AuditIssue[] = [];
  const textRatio = getContrastRatio(config.colors.text, config.colors.surface);
  const btnRatio = getContrastRatio(config.colors.primaryText, config.colors.primary);
  const mutedRatio = getContrastRatio(config.colors.mutedText, config.colors.surface);

  // 1. Body text contrast
  if (textRatio >= 7) {
    issues.push({
      id: 'text-contrast',
      level: 'pass',
      category: 'Contrast',
      title: 'Body text contrast (AAA)',
      detail: `Excellent readability ratio of ${textRatio}:1 on card surfaces.`,
      ratio: textRatio,
    });
  } else if (textRatio >= 4.5) {
    issues.push({
      id: 'text-contrast',
      level: 'pass',
      category: 'Contrast',
      title: 'Body text contrast (AA)',
      detail: `Meets WCAG AA standard (${textRatio}:1).`,
      ratio: textRatio,
    });
  } else {
    issues.push({
      id: 'text-contrast',
      level: 'fail',
      category: 'Contrast',
      title: 'Low body text contrast',
      detail: `Ratio is ${textRatio}:1 (minimum recommended is 4.5:1).`,
      ratio: textRatio,
      fixLabel: 'Auto-fix text color',
      fixKey: 'text-contrast',
    });
  }

  // 2. Button contrast
  if (btnRatio >= 4.5) {
    issues.push({
      id: 'button-contrast',
      level: 'pass',
      category: 'Contrast',
      title: 'Primary button contrast (AA)',
      detail: `Button text reads clearly at ${btnRatio}:1.`,
      ratio: btnRatio,
    });
  } else {
    issues.push({
      id: 'button-contrast',
      level: btnRatio >= 3 ? 'warning' : 'fail',
      category: 'Contrast',
      title: 'Weak button label contrast',
      detail: `Ratio is ${btnRatio}:1 against button fill (target 4.5:1).`,
      ratio: btnRatio,
      fixLabel: 'Auto-fix button text',
      fixKey: 'button-contrast',
    });
  }

  // 3. Muted text contrast
  if (mutedRatio >= 4.5) {
    issues.push({
      id: 'muted-contrast',
      level: 'pass',
      category: 'Contrast',
      title: 'Secondary text contrast',
      detail: `Muted captions pass WCAG AA at ${mutedRatio}:1.`,
      ratio: mutedRatio,
    });
  } else {
    issues.push({
      id: 'muted-contrast',
      level: mutedRatio >= 3 ? 'warning' : 'fail',
      category: 'Contrast',
      title: 'Muted text may be hard to read',
      detail: `Ratio is ${mutedRatio}:1 (recommend 4.5:1 for small captions).`,
      ratio: mutedRatio,
      fixLabel: 'Boost contrast',
      fixKey: 'muted-contrast',
    });
  }

  // 4. Typography size
  if (config.typography.fontSize >= 15) {
    issues.push({
      id: 'font-size',
      level: 'pass',
      category: 'Typography',
      title: 'Readable base font size',
      detail: `Base font size is ${config.typography.fontSize}px (comfortably legible).`,
    });
  } else {
    issues.push({
      id: 'font-size',
      level: 'warning',
      category: 'Typography',
      title: 'Small base font size',
      detail: `${config.typography.fontSize}px is below the recommended 15–16px floor.`,
      fixLabel: 'Set to 16px',
      fixKey: 'font-size',
    });
  }

  // 5. Line height
  if (config.typography.lineHeight >= 1.45) {
    issues.push({
      id: 'line-height',
      level: 'pass',
      category: 'Typography',
      title: 'Comfortable line height',
      detail: `Line height ${config.typography.lineHeight} keeps multi-line text airy.`,
    });
  } else {
    issues.push({
      id: 'line-height',
      level: 'warning',
      category: 'Typography',
      title: 'Tight line spacing',
      detail: `Line height ${config.typography.lineHeight} is cramped (target 1.5+).`,
      fixLabel: 'Set to 1.6',
      fixKey: 'line-height',
    });
  }

  // 6. Semantic HTML check
  const hasViewport = /name=["']viewport["']/i.test(html);
  const hasHeading = /<h1[\s>]/i.test(html);
  const hasLandmarks = /<(header|main|footer|nav|section)[\s>]/i.test(html);

  issues.push({
    id: 'viewport',
    level: hasViewport ? 'pass' : 'fail',
    category: 'Responsiveness',
    title: hasViewport ? 'Responsive viewport meta present' : 'Missing viewport meta tag',
    detail: hasViewport
      ? 'Scales properly on mobile and tablet devices.'
      : 'Add <meta name="viewport" content="width=device-width, initial-scale=1.0">.',
  });

  issues.push({
    id: 'semantics',
    level: hasLandmarks && hasHeading ? 'pass' : 'warning',
    category: 'Semantics',
    title: hasLandmarks && hasHeading ? 'Semantic HTML5 landmarks valid' : 'Improve landmark structure',
    detail:
      hasLandmarks && hasHeading
        ? 'Contains semantic regions and a primary <h1> heading for screen readers.'
        : 'Include a clear <h1> heading and semantic landmarks (<header>, <main>, <footer>).',
  });

  // Compute weighted score
  let score = 100;
  for (const issue of issues) {
    if (issue.level === 'fail') score -= 18;
    else if (issue.level === 'warning') score -= 8;
  }
  score = Math.max(0, Math.min(100, score));

  return {
    score,
    issues,
    textContrastRatio: textRatio,
    buttonContrastRatio: btnRatio,
    mutedContrastRatio: mutedRatio,
  };
}
