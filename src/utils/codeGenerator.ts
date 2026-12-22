import { DesignConfig, SectionBlock, GradientConfig } from '../types/layout';
import { GOOGLE_FONTS_PREVIEW_LINK } from '../data/fonts';

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function buildGradientCss(gradient: GradientConfig): string {
  if (gradient.type === 'radial') {
    return `radial-gradient(circle at top left, ${gradient.startColor}, ${gradient.endColor})`;
  }
  return `linear-gradient(${gradient.angle}deg, ${gradient.startColor}, ${gradient.endColor})`;
}

function getSvgArtDataUri(title: string, c1: string, c2: string, accent: string, variant: number): string {
  const safe = escapeHtml(title);
  const shapes = [
    `<circle cx="310" cy="70" r="65" fill="${accent}" fill-opacity="0.35"/><path d="M0 190 Q120 120 220 165 T400 130 L400 240 L0 240 Z" fill="rgba(255,255,255,0.18)"/>`,
    `<rect x="240" y="30" width="120" height="120" rx="28" transform="rotate(18 300 90)" fill="rgba(255,255,255,0.16)"/><circle cx="95" cy="145" r="55" fill="${accent}" fill-opacity="0.38"/>`,
    `<polygon points="200,28 330,195 70,195" fill="rgba(255,255,255,0.14)"/><circle cx="290" cy="60" r="36" fill="${accent}" fill-opacity="0.45"/>`,
    `<path d="M0 160 C90 90 170 210 260 120 C320 65 365 95 400 75 L400 240 L0 240 Z" fill="rgba(255,255,255,0.18)"/><circle cx="90" cy="68" r="28" fill="${accent}" fill-opacity="0.45"/>`,
    `<circle cx="110" cy="85" r="58" fill="rgba(255,255,255,0.14)"/><circle cx="285" cy="150" r="72" fill="${accent}" fill-opacity="0.28"/>`,
    `<rect x="42" y="42" width="110" height="110" rx="18" fill="rgba(255,255,255,0.15)"/><rect x="195" y="75" width="155" height="95" rx="18" fill="${accent}" fill-opacity="0.32"/>`,
  ];
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 240" width="400" height="240">
    <defs>
      <linearGradient id="g${variant}" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="${c1}"/>
        <stop offset="100%" stop-color="${c2}"/>
      </linearGradient>
    </defs>
    <rect width="400" height="240" fill="url(#g${variant})"/>
    ${shapes[variant % shapes.length]}
    <text x="24" y="212" font-family="system-ui,sans-serif" font-size="14" font-weight="600" fill="rgba(255,255,255,0.88)">${safe}</text>
  </svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

function renderSectionHtml(section: SectionBlock, config: DesignConfig): string {
  const brand = escapeHtml(config.siteTitle || 'LayoutForge');
  const p = config.colors.primary;
  const a = config.colors.accent;

  switch (section.type) {
    case 'navbar':
      return `  <header class="site-header">
    <div class="container navbar">
      <a href="#top" class="brand">
        <span class="brand-mark" aria-hidden="true"></span>
        <span>${brand}</span>
      </a>
      <nav aria-label="Primary navigation" class="nav-links">
        <a href="#features">Features</a>
        <a href="#work">Showcase</a>
        <a href="#about">About</a>
      </nav>
      <a href="#cta" class="btn btn-primary btn-sm">Get Started</a>
    </div>
  </header>`;

    case 'header':
      return `  <section class="page-header container">
    <span class="eyebrow">Curated Layout System</span>
    <h1>Design smarter with ${brand}</h1>
    <p class="lead">A clean, semantic foundation built with modern CSS Grid and Flexbox. Customize colors, typography, and spacing to match your brand in seconds.</p>
  </section>`;

    case 'hero':
      return `  <section class="hero-section container" id="top">
    <div class="hero-card">
      <span class="hero-badge">Modern Web Starter</span>
      <h1>Build beautiful, responsive layouts effortlessly</h1>
      <p>Clean HTML5 structure paired with reusable CSS custom properties. Ready for production websites, portfolios, dashboards, and classroom demos.</p>
      <div class="hero-actions">
        <a href="#features" class="btn btn-primary">Explore Features</a>
        <a href="#work" class="btn btn-ghost">View Showcase</a>
      </div>
    </div>
  </section>`;

    case 'stats':
      return `  <section class="container" aria-label="Key metrics">
    <div class="stats-grid">
      <article class="stat-card">
        <span class="stat-value">10+</span>
        <span class="stat-label">Ready Layouts</span>
      </article>
      <article class="stat-card">
        <span class="stat-value">99.9%</span>
        <span class="stat-label">Responsive Fit</span>
      </article>
      <article class="stat-card">
        <span class="stat-value">0ms</span>
        <span class="stat-label">Build Friction</span>
      </article>
      <article class="stat-card">
        <span class="stat-value">WCAG</span>
        <span class="stat-label">Contrast Checked</span>
      </article>
    </div>
  </section>`;

    case 'cards':
      return `  <section class="container" id="features">
    <div class="section-heading">
      <h2>Core Capabilities</h2>
      <p>Modular cards that reflow smoothly from desktop monitors to mobile screens.</p>
    </div>
    <div class="cards-grid">
      <article class="card">
        <div class="card-icon" aria-hidden="true">&#9635;</div>
        <h3>CSS Grid Architecture</h3>
        <p>Fluid multi-column grids using minmax and auto-fit so every breakpoint looks intentional.</p>
        <a href="#cta" class="card-link">Learn more &rarr;</a>
      </article>
      <article class="card">
        <div class="card-icon" aria-hidden="true">&#9673;</div>
        <h3>Design Token Driven</h3>
        <p>Every color, spacing unit, and radius is stored in CSS variables for effortless theming.</p>
        <a href="#cta" class="card-link">Learn more &rarr;</a>
      </article>
      <article class="card">
        <div class="card-icon" aria-hidden="true">&#10022;</div>
        <h3>Accessible by Default</h3>
        <p>Semantic landmarks, legible line lengths, focus outlines, and verified color contrast.</p>
        <a href="#cta" class="card-link">Learn more &rarr;</a>
      </article>
    </div>
  </section>`;

    case 'content':
      return `  <main class="container" id="about">
    <article class="article-card">
      <span class="eyebrow">Featured Guide</span>
      <h2>Crafting Maintainable Frontend Layouts</h2>
      <p>Modern CSS gives developers extraordinary layout power without bulky frameworks. By combining Flexbox for one-dimensional navigation bars and CSS Grid for two-dimensional content regions, you can build interfaces that stay resilient at every viewport width.</p>
      <p>Start with semantic HTML landmarks—header, nav, main, article, and footer—so screen readers and search engines understand your structure instantly. Then layer CSS custom properties on top to make light modes, brand updates, and spacing adjustments painless.</p>
      <blockquote class="callout">
        "Good layout systems disappear into the content, letting typography, rhythm, and clarity take center stage."
      </blockquote>
      <h3>Quick Checklist</h3>
      <ul class="clean-list">
        <li>Keep body line lengths between 60 and 75 characters for comfortable reading.</li>
        <li>Define reusable spacing tokens so padding and gaps stay visually consistent.</li>
        <li>Verify text-to-background contrast ratios against WCAG AA (4.5:1 minimum).</li>
      </ul>
    </article>
  </main>`;

    case 'two-column':
      return `  <section class="container" id="features">
    <div class="two-col-grid">
      <article class="card">
        <span class="eyebrow">For Designers</span>
        <h3>Visual Freedom</h3>
        <p>Experiment freely with palettes, gradients, font pairings, and border radii. Every tweak updates your preview instantaneously so creative decisions happen in context.</p>
        <a href="#cta" class="btn btn-primary btn-sm">Start Designing</a>
      </article>
      <article class="card">
        <span class="eyebrow">For Developers</span>
        <h3>Clean Exported Code</h3>
        <p>Copy tidy, properly indented HTML5 and CSS3 with zero vendor lock-in. Paste it straight into VS Code, CodePen, or deploy directly to GitHub Pages.</p>
        <a href="#cta" class="btn btn-outline btn-sm">View Documentation</a>
      </article>
    </div>
  </section>`;

    case 'three-column':
      return `  <section class="container" id="features">
    <div class="three-col-grid">
      <article class="card">
        <span class="pill">Starter</span>
        <h3>Free Plan</h3>
        <p class="price">$0 <span>/ forever</span></p>
        <p>Perfect for students, personal blogs, and quick prototypes.</p>
        <ul class="clean-list">
          <li>10 Responsive Templates</li>
          <li>Instant Live Preview</li>
          <li>HTML &amp; CSS Download</li>
        </ul>
        <a href="#cta" class="btn btn-outline btn-block">Choose Starter</a>
      </article>
      <article class="card card-featured">
        <span class="pill pill-accent">Popular</span>
        <h3>Creator Pro</h3>
        <p class="price">$12 <span>/ month</span></p>
        <p>Built for freelancers and teams shipping polished websites faster.</p>
        <ul class="clean-list">
          <li>Custom Gradient Generator</li>
          <li>ZIP Project Export</li>
          <li>Accessibility Audits</li>
        </ul>
        <a href="#cta" class="btn btn-primary btn-block">Choose Pro</a>
      </article>
      <article class="card">
        <span class="pill">Team</span>
        <h3>Studio</h3>
        <p class="price">$29 <span>/ month</span></p>
        <p>Shared design tokens and reusable sections for multi-page systems.</p>
        <ul class="clean-list">
          <li>Shared Theme Presets</li>
          <li>Versioned Exports</li>
          <li>Priority Support</li>
        </ul>
        <a href="#cta" class="btn btn-outline btn-block">Contact Sales</a>
      </article>
    </div>
  </section>`;

    case 'sidebar-content':
      return `  <div class="container sidebar-layout">
    <aside class="sidebar" aria-label="Section navigation">
      <h3 class="sidebar-title">Documentation</h3>
      <ul class="sidebar-nav">
        <li><a href="#intro" class="active">Overview</a></li>
        <li><a href="#grid">Grid System</a></li>
        <li><a href="#tokens">Color Tokens</a></li>
        <li><a href="#type">Typography</a></li>
        <li><a href="#a11y">Accessibility</a></li>
      </ul>
      <div class="sidebar-box">
        <strong>Tip</strong>
        <p>Resize the preview pane to inspect how the sidebar collapses smoothly on mobile.</p>
      </div>
    </aside>
    <main class="card main-pane" id="intro">
      <span class="eyebrow">Guide &middot; 5 min read</span>
      <h1>Responsive Sidebar Layout</h1>
      <p>This pattern pairs a sticky navigation sidebar with a generous content pane using CSS Grid (<code>grid-template-columns: 260px 1fr</code>). Below 768px, the layout automatically stacks into a single column.</p>
      <div class="inner-grid" id="grid">
        <div class="mini-card">
          <h4>Flexible Columns</h4>
          <p>The sidebar stays readable while main content stretches naturally up to the container width.</p>
        </div>
        <div class="mini-card">
          <h4>Semantic Landmarks</h4>
          <p>Uses <code>&lt;aside&gt;</code> and <code>&lt;main&gt;</code> elements for assistive technologies.</p>
        </div>
      </div>
      <div class="code-snippet">
        <pre><code>.sidebar-layout {
  display: grid;
  grid-template-columns: 260px 1fr;
  gap: var(--gap);
}</code></pre>
      </div>
    </main>
  </div>`;

    case 'gallery': {
      const items = [
        { title: 'Alpine Dusk', tag: 'Landscape', c1: p, c2: '#0f172a', ac: a },
        { title: 'Geometric Flow', tag: 'Abstract', c1: '#7c3aed', c2: '#06b6d4', ac: '#fde047' },
        { title: 'Amber Horizon', tag: 'Architecture', c1: '#ea580c', c2: '#be123c', ac: '#fcd34d' },
        { title: 'Forest Calm', tag: 'Nature', c1: '#059669', c2: '#0f766e', ac: '#67e8f9' },
        { title: 'Midnight Pulse', tag: 'Digital Art', c1: '#1e1b4b', c2: '#4338ca', ac: '#22d3ee' },
        { title: 'Pastel Wave', tag: 'Editorial', c1: '#2563eb', c2: '#db2777', ac: '#fef08a' },
      ];
      const figures = items
        .map(
          (item, i) => `      <figure class="gallery-item">
        <img src="${getSvgArtDataUri(item.title, item.c1, item.c2, item.ac, i)}" alt="${escapeHtml(item.title)} — ${escapeHtml(item.tag)} artwork" loading="lazy" />
        <figcaption>
          <strong>${escapeHtml(item.title)}</strong>
          <span>${escapeHtml(item.tag)}</span>
        </figcaption>
      </figure>`
        )
        .join('\n');
      return `  <section class="container" id="work">
    <div class="gallery-grid">
${figures}
    </div>
  </section>`;
    }

    case 'dashboard-grid':
      return `  <section class="container" aria-label="Analytics panels">
    <div class="dashboard-grid">
      <article class="card dashboard-wide">
        <div class="panel-head">
          <div>
            <h3>Weekly Active Users</h3>
            <p class="muted-sm">Traffic trend across the last 7 days</p>
          </div>
          <span class="pill pill-accent">+18.4%</span>
        </div>
        <div class="bar-chart" role="img" aria-label="Bar chart showing rising weekly active users">
          <div class="bar" style="--h: 42%"><span>Mon</span></div>
          <div class="bar" style="--h: 58%"><span>Tue</span></div>
          <div class="bar" style="--h: 50%"><span>Wed</span></div>
          <div class="bar" style="--h: 74%"><span>Thu</span></div>
          <div class="bar" style="--h: 68%"><span>Fri</span></div>
          <div class="bar" style="--h: 88%"><span>Sat</span></div>
          <div class="bar bar-peak" style="--h: 96%"><span>Sun</span></div>
        </div>
      </article>
      <article class="card">
        <div class="panel-head">
          <h3>Recent Activity</h3>
          <span class="muted-sm">Live</span>
        </div>
        <ul class="activity-list">
          <li><span class="dot"></span><div><strong>Landing page deployed</strong><span>2 min ago</span></div></li>
          <li><span class="dot dot-accent"></span><div><strong>New palette saved</strong><span>14 min ago</span></div></li>
          <li><span class="dot"></span><div><strong>A11y check passed (96%)</strong><span>1 hr ago</span></div></li>
          <li><span class="dot dot-accent"></span><div><strong>ZIP bundle exported</strong><span>3 hrs ago</span></div></li>
        </ul>
      </article>
    </div>
  </section>`;

    case 'portfolio-grid': {
      const projects = [
        { title: 'Orbit Finance', role: 'Web App & Design System', c1: p, c2: '#1e1b4b', ac: a },
        { title: 'Aura Architecture', role: 'Responsive Brand Site', c1: '#059669', c2: '#0f172a', ac: '#a7f3d0' },
        { title: 'Pulse Analytics', role: 'SaaS Dashboard UI', c1: '#7c3aed', c2: '#2563eb', ac: '#22d3ee' },
        { title: 'Solstice Journal', role: 'Editorial Reading Experience', c1: '#ea580c', c2: '#9f1239', ac: '#fde68a' },
      ];
      const cards = projects
        .map(
          (proj, i) => `      <article class="portfolio-card">
        <img src="${getSvgArtDataUri(proj.title, proj.c1, proj.c2, proj.ac, i + 1)}" alt="${escapeHtml(proj.title)} project preview" loading="lazy" />
        <div class="portfolio-meta">
          <div>
            <h3>${escapeHtml(proj.title)}</h3>
            <p>${escapeHtml(proj.role)}</p>
          </div>
          <a href="#cta" class="card-link">Case study &rarr;</a>
        </div>
      </article>`
        )
        .join('\n');
      return `  <section class="container" id="work">
    <div class="section-heading">
      <h2>Selected Work</h2>
      <p>A curated set of frontend interfaces, design systems, and web applications.</p>
    </div>
    <div class="portfolio-grid">
${cards}
    </div>
  </section>`;
    }

    case 'cta':
      return `  <section class="container" id="cta">
    <div class="cta-banner">
      <div>
        <h2>Ready to launch your next webpage?</h2>
        <p>Export clean, standards-compliant HTML and CSS and ship to GitHub Pages in minutes.</p>
      </div>
      <a href="#top" class="btn btn-primary">Download Code</a>
    </div>
  </section>`;

    case 'footer':
      return `  <footer class="site-footer">
    <div class="container footer-inner">
      <p>&copy; 2026 ${brand}. Built with semantic HTML5 &amp; CSS3.</p>
      <div class="footer-links">
        <a href="#top">Back to top</a>
        <a href="#features">Features</a>
        <a href="#cta">Contact</a>
      </div>
    </div>
  </footer>`;

    default:
      return '';
  }
}

export function generateHtml(config: DesignConfig): string {
  const title = escapeHtml(config.siteTitle || 'LayoutForge Layout');
  const visibleSections = config.sections.filter((s) => s.visible);
  const body = visibleSections.map((s) => renderSectionHtml(s, config)).join('\n\n');

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${title}</title>
  <link rel="stylesheet" href="styles.css" />
</head>
<body>
${body}
</body>
</html>`;
}

export function generateCss(config: DesignConfig): string {
  const { colors, typography, spacing, gradient, animation } = config;
  const gradientValue = buildGradientCss(gradient);
  const heroBg =
    gradient.enabled && gradient.target === 'hero' ? gradientValue : 'var(--surface)';
  const heroColor =
    gradient.enabled && gradient.target === 'hero' ? '#ffffff' : 'var(--text)';
  const heroSubColor =
    gradient.enabled && gradient.target === 'hero' ? 'rgba(255, 255, 255, 0.88)' : 'var(--muted)';
  const bodyBg =
    gradient.enabled && gradient.target === 'background' ? gradientValue : 'var(--bg)';
  const btnPrimaryBg =
    gradient.enabled && gradient.target === 'button' ? gradientValue : 'var(--primary)';

  const h1Size = Math.round(typography.fontSize * Math.pow(typography.headingScale, 3));
  const h2Size = Math.round(typography.fontSize * Math.pow(typography.headingScale, 2));
  const h3Size = Math.round(typography.fontSize * typography.headingScale);

  const animDuration = `${animation.durationMs}ms`;
  let animationCss = '';
  if (animation.preset === 'fade-in') {
    animationCss = `
/* Entrance Animation: Fade In */
@keyframes lfFadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}
section, main, .sidebar-layout {
  animation: lfFadeIn ${animDuration} ease both;
}`;
  } else if (animation.preset === 'slide-up') {
    animationCss = `
/* Entrance Animation: Slide Up */
@keyframes lfSlideUp {
  from { opacity: 0; transform: translateY(18px); }
  to { opacity: 1; transform: translateY(0); }
}
section, main, .sidebar-layout {
  animation: lfSlideUp ${animDuration} cubic-bezier(0.16, 1, 0.3, 1) both;
}`;
  } else if (animation.preset === 'scale-hover') {
    animationCss = `
/* Hover Effect: Scale & Lift */
.card:hover, .stat-card:hover, .gallery-item:hover, .portfolio-card:hover {
  transform: translateY(-4px) scale(1.015);
  box-shadow: 0 16px 32px -12px rgba(15, 23, 42, 0.18);
}`;
  } else if (animation.preset === 'glow-hover') {
    animationCss = `
/* Hover Effect: Accent Glow */
.card:hover, .stat-card:hover, .gallery-item:hover, .portfolio-card:hover {
  border-color: var(--primary);
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--primary) 24%, transparent), 0 12px 24px -10px color-mix(in srgb, var(--primary) 35%, transparent);
}`;
  }

  return `/* Generated by LayoutForge — Clean CSS3 with Grid, Flexbox & Variables */
:root {
  --bg: ${colors.background};
  --surface: ${colors.surface};
  --text: ${colors.text};
  --muted: ${colors.mutedText};
  --primary: ${colors.primary};
  --primary-text: ${colors.primaryText};
  --accent: ${colors.accent};
  --border: ${colors.border};
  --font-family: ${typography.fontFamily};
  --font-size: ${typography.fontSize}px;
  --line-height: ${typography.lineHeight};
  --page-margin: ${spacing.pageMargin}px;
  --padding: ${spacing.padding}px;
  --gap: ${spacing.gap}px;
  --radius: ${spacing.borderRadius}px;
  --max-width: ${spacing.maxWidth}px;
  --transition: ${animDuration} ease;
}

*, *::before, *::after {
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
}

body {
  margin: 0;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  font-family: var(--font-family);
  font-size: var(--font-size);
  line-height: var(--line-height);
  color: var(--text);
  background: ${bodyBg};
  background-attachment: fixed;
}

img {
  display: block;
  max-width: 100%;
}

a {
  color: inherit;
  text-decoration: none;
}

h1, h2, h3, h4, p {
  margin-top: 0;
}

h1 {
  font-size: clamp(1.9rem, 4vw, ${h1Size}px);
  line-height: 1.12;
  letter-spacing: -0.025em;
  margin-bottom: 0.55em;
}

h2 {
  font-size: clamp(1.4rem, 2.8vw, ${h2Size}px);
  line-height: 1.2;
  letter-spacing: -0.02em;
  margin-bottom: 0.45em;
}

h3 {
  font-size: ${h3Size}px;
  line-height: 1.3;
  margin-bottom: 0.4em;
}

.container {
  width: min(100% - (var(--page-margin) * 2), var(--max-width));
  margin-inline: auto;
  margin-block-end: calc(var(--gap) * 1.4);
}

/* Header & Navbar */
.site-header {
  position: sticky;
  top: 0;
  z-index: 20;
  background: color-mix(in srgb, var(--surface) 88%, transparent);
  backdrop-filter: blur(12px);
  border-bottom: 1px solid var(--border);
  margin-bottom: var(--gap);
}

.navbar {
  margin-block-end: 0;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  min-height: 68px;
}

.brand {
  display: inline-flex;
  align-items: center;
  gap: 0.6rem;
  font-weight: 700;
  font-size: 1.05rem;
}

.brand-mark {
  width: 24px;
  height: 24px;
  border-radius: calc(var(--radius) * 0.5);
  background: linear-gradient(135deg, var(--primary), var(--accent));
}

.nav-links {
  display: flex;
  align-items: center;
  gap: 1.4rem;
  color: var(--muted);
  font-weight: 500;
  font-size: 0.95rem;
}

.nav-links a:hover {
  color: var(--primary);
}

/* Buttons */
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.4rem;
  padding: 0.72rem 1.35rem;
  border-radius: calc(var(--radius) * 0.75);
  font-weight: 600;
  font-size: 0.95rem;
  border: 1px solid transparent;
  cursor: pointer;
  transition: transform var(--transition), opacity var(--transition), box-shadow var(--transition), background var(--transition);
}

.btn:hover {
  transform: translateY(-1px);
}

.btn:focus-visible {
  outline: 3px solid color-mix(in srgb, var(--primary) 45%, transparent);
  outline-offset: 2px;
}

.btn-sm {
  padding: 0.5rem 1rem;
  font-size: 0.875rem;
}

.btn-block {
  width: 100%;
}

.btn-primary {
  background: ${btnPrimaryBg};
  color: var(--primary-text);
}

.btn-outline {
  background: transparent;
  border-color: var(--border);
  color: var(--text);
}

.btn-outline:hover {
  border-color: var(--primary);
  color: var(--primary);
}

.btn-ghost {
  background: rgba(255, 255, 255, 0.16);
  border-color: rgba(255, 255, 255, 0.28);
  color: ${heroColor};
}

/* Hero & Page Header */
.eyebrow {
  display: inline-block;
  font-size: 0.78rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--primary);
  margin-bottom: 0.65rem;
}

.page-header {
  text-align: center;
  padding-block: calc(var(--padding) * 1.4) calc(var(--padding) * 0.6);
}

.lead {
  max-width: 62ch;
  margin-inline: auto;
  color: var(--muted);
  font-size: 1.08rem;
}

.hero-card {
  padding: calc(var(--padding) * 2) var(--padding);
  border-radius: calc(var(--radius) * 1.35);
  background: ${heroBg};
  color: ${heroColor};
  border: 1px solid var(--border);
  text-align: center;
  box-shadow: 0 20px 45px -24px rgba(15, 23, 42, 0.28);
}

.hero-card p {
  max-width: 60ch;
  margin-inline: auto;
  color: ${heroSubColor};
  margin-bottom: 1.5rem;
}

.hero-badge {
  display: inline-block;
  padding: 0.3rem 0.85rem;
  border-radius: 999px;
  font-size: 0.78rem;
  font-weight: 600;
  background: rgba(255, 255, 255, 0.18);
  margin-bottom: 1rem;
  border: 1px solid rgba(255, 255, 255, 0.25);
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.75rem;
}

/* Section Heading */
.section-heading {
  margin-bottom: var(--gap);
}

.section-heading p {
  color: var(--muted);
  margin-bottom: 0;
}

/* Cards & Grids */
.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: var(--gap);
}

.stat-card {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: var(--padding);
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  transition: transform var(--transition), box-shadow var(--transition), border-color var(--transition);
}

.stat-value {
  font-size: 1.75rem;
  font-weight: 800;
  color: var(--primary);
  letter-spacing: -0.02em;
}

.stat-label {
  font-size: 0.88rem;
  color: var(--muted);
}

.cards-grid,
.three-col-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: var(--gap);
}

.two-col-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(290px, 1fr));
  gap: var(--gap);
}

.card,
.article-card {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: var(--padding);
  transition: transform var(--transition), box-shadow var(--transition), border-color var(--transition);
}

.card p,
.article-card p {
  color: var(--muted);
}

.card-featured {
  border-color: var(--primary);
  box-shadow: 0 12px 30px -16px color-mix(in srgb, var(--primary) 45%, transparent);
}

.card-icon {
  width: 42px;
  height: 42px;
  display: grid;
  place-items: center;
  border-radius: calc(var(--radius) * 0.7);
  background: color-mix(in srgb, var(--primary) 12%, transparent);
  color: var(--primary);
  font-size: 1.15rem;
  margin-bottom: 1rem;
}

.card-link {
  color: var(--primary);
  font-weight: 600;
  font-size: 0.92rem;
}

.pill {
  display: inline-block;
  padding: 0.2rem 0.65rem;
  border-radius: 999px;
  font-size: 0.75rem;
  font-weight: 600;
  background: color-mix(in srgb, var(--border) 60%, transparent);
  color: var(--muted);
  margin-bottom: 0.75rem;
}

.pill-accent {
  background: color-mix(in srgb, var(--primary) 15%, transparent);
  color: var(--primary);
}

.price {
  font-size: 2rem;
  font-weight: 800;
  color: var(--text) !important;
  margin-bottom: 0.35rem;
}

.price span {
  font-size: 0.9rem;
  font-weight: 500;
  color: var(--muted);
}

.clean-list {
  padding-left: 1.2rem;
  color: var(--muted);
  margin-bottom: 1.25rem;
}

.clean-list li {
  margin-bottom: 0.45rem;
}

.callout {
  margin: 1.25rem 0;
  padding: 1rem 1.25rem;
  border-left: 4px solid var(--primary);
  background: color-mix(in srgb, var(--primary) 8%, transparent);
  border-radius: 0 calc(var(--radius) * 0.6) calc(var(--radius) * 0.6) 0;
  color: var(--text);
  font-style: italic;
}

/* Sidebar Layout */
.sidebar-layout {
  display: grid;
  grid-template-columns: 260px 1fr;
  gap: var(--gap);
  align-items: start;
}

.sidebar {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: var(--padding);
}

.sidebar-title {
  font-size: 0.85rem;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--muted);
  margin-bottom: 0.75rem;
}

.sidebar-nav {
  list-style: none;
  padding: 0;
  margin: 0 0 1.25rem;
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
}

.sidebar-nav a {
  display: block;
  padding: 0.5rem 0.75rem;
  border-radius: calc(var(--radius) * 0.55);
  color: var(--muted);
  font-size: 0.92rem;
  font-weight: 500;
}

.sidebar-nav a.active,
.sidebar-nav a:hover {
  background: color-mix(in srgb, var(--primary) 12%, transparent);
  color: var(--primary);
}

.sidebar-box {
  padding: 0.9rem;
  border-radius: calc(var(--radius) * 0.65);
  background: color-mix(in srgb, var(--accent) 10%, transparent);
  border: 1px solid color-mix(in srgb, var(--accent) 25%, transparent);
  font-size: 0.85rem;
}

.sidebar-box p {
  margin: 0.3rem 0 0;
  color: var(--muted);
}

.inner-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: calc(var(--gap) * 0.75);
  margin-block: 1.25rem;
}

.mini-card {
  padding: 1rem;
  border-radius: calc(var(--radius) * 0.75);
  border: 1px solid var(--border);
  background: var(--bg);
}

.mini-card p {
  margin-bottom: 0;
  font-size: 0.9rem;
}

.code-snippet pre {
  margin: 0;
  padding: 1rem;
  border-radius: calc(var(--radius) * 0.75);
  background: #0f172a;
  color: #e2e8f0;
  overflow-x: auto;
  font-size: 0.85rem;
}

/* Gallery & Portfolio */
.gallery-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: var(--gap);
}

.gallery-item {
  margin: 0;
  overflow: hidden;
  border-radius: var(--radius);
  border: 1px solid var(--border);
  background: var(--surface);
  transition: transform var(--transition), box-shadow var(--transition), border-color var(--transition);
}

.gallery-item img {
  width: 100%;
  aspect-ratio: 5 / 3;
  object-fit: cover;
}

.gallery-item figcaption {
  padding: 0.85rem 1rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
}

.gallery-item figcaption span {
  font-size: 0.82rem;
  color: var(--muted);
}

.portfolio-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(290px, 1fr));
  gap: var(--gap);
}

.portfolio-card {
  overflow: hidden;
  border-radius: var(--radius);
  border: 1px solid var(--border);
  background: var(--surface);
  transition: transform var(--transition), box-shadow var(--transition), border-color var(--transition);
}

.portfolio-card img {
  width: 100%;
  aspect-ratio: 5 / 3;
  object-fit: cover;
}

.portfolio-meta {
  padding: 1.15rem;
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 1rem;
}

.portfolio-meta h3 {
  margin-bottom: 0.2rem;
}

.portfolio-meta p {
  margin-bottom: 0;
  color: var(--muted);
  font-size: 0.9rem;
}

/* Dashboard */
.dashboard-grid {
  display: grid;
  grid-template-columns: 1.65fr 1fr;
  gap: var(--gap);
}

.panel-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 1rem;
  margin-bottom: 1.25rem;
}

.muted-sm {
  color: var(--muted);
  font-size: 0.84rem;
  margin-bottom: 0;
}

.bar-chart {
  height: 190px;
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 0.7rem;
  align-items: end;
  padding-top: 1rem;
}

.bar {
  position: relative;
  height: var(--h);
  border-radius: calc(var(--radius) * 0.5) calc(var(--radius) * 0.5) 4px 4px;
  background: color-mix(in srgb, var(--primary) 35%, transparent);
  display: flex;
  align-items: flex-end;
  justify-content: center;
  transition: opacity var(--transition);
}

.bar:hover {
  opacity: 0.85;
}

.bar-peak {
  background: linear-gradient(180deg, var(--accent), var(--primary));
}

.bar span {
  position: absolute;
  bottom: -24px;
  font-size: 0.74rem;
  color: var(--muted);
}

.activity-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.activity-list li {
  display: flex;
  align-items: flex-start;
  gap: 0.75rem;
}

.activity-list strong {
  display: block;
  font-size: 0.92rem;
}

.activity-list span {
  font-size: 0.8rem;
  color: var(--muted);
}

.dot {
  width: 9px;
  height: 9px;
  border-radius: 999px;
  margin-top: 6px;
  background: var(--primary);
  flex-shrink: 0;
}

.dot-accent {
  background: var(--accent);
}

/* Call to Action */
.cta-banner {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 1.5rem;
  padding: calc(var(--padding) * 1.4);
  border-radius: calc(var(--radius) * 1.2);
  background: var(--surface);
  border: 1px solid var(--border);
}

.cta-banner p {
  margin-bottom: 0;
  color: var(--muted);
}

/* Footer */
.site-footer {
  margin-top: auto;
  border-top: 1px solid var(--border);
  background: var(--surface);
  padding-block: 1.4rem;
}

.footer-inner {
  margin-block-end: 0;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  font-size: 0.9rem;
  color: var(--muted);
}

.footer-inner p {
  margin: 0;
}

.footer-links {
  display: flex;
  gap: 1.25rem;
}

.footer-links a:hover {
  color: var(--primary);
}
${animationCss}

/* Responsive Breakpoints */
@media (max-width: 900px) {
  .sidebar-layout,
  .dashboard-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 640px) {
  .nav-links {
    display: none;
  }

  .hero-card {
    padding: calc(var(--padding) * 1.4) var(--padding);
  }

  .cta-banner {
    flex-direction: column;
    align-items: flex-start;
  }
}`;
}

export function buildPreviewDocument(html: string, css: string): string {
  const styleBlock = `<link rel="preconnect" href="https://fonts.googleapis.com" />\n<link rel="stylesheet" href="${GOOGLE_FONTS_PREVIEW_LINK}" />\n<style>\n${css}\n</style>`;
  if (/<\/head>/i.test(html)) {
    return html.replace(/<link[^>]*href=["']styles\.css["'][^>]*>/i, '').replace(/<\/head>/i, `${styleBlock}\n</head>`);
  }
  return `<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8" /><meta name="viewport" content="width=device-width, initial-scale=1.0" />${styleBlock}</head><body>${html}</body></html>`;
}

export function generateCombinedFile(html: string, css: string): string {
  return html.replace(
    /<link[^>]*href=["']styles\.css["'][^>]*>/i,
    `<style>\n${css}\n  </style>`
  );
}
