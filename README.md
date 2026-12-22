# LayoutForge — HTML/CSS Layout Generator

**LayoutForge** is a modern, interactive frontend web application where users can pick a webpage layout, customize its visual design in real time, inspect a responsive sandboxed preview, and export clean, reusable **HTML5** and **CSS3** code.

Built with a sleek online code-editor workbench interface—combining customization controls, live preview, and Prism.js syntax-highlighted code side by side.

---

## Features

### Core Requirements
- **10 Predefined Responsive Layout Templates**:
  1. Single Column
  2. Two Column
  3. Three Column
  4. Navbar + Cards
  5. Sidebar + Content
  6. Header + Content + Footer
  7. Landing Page
  8. Image Gallery
  9. Dashboard
  10. Portfolio
- **Instant Live Preview**: Isolated in a sandboxed `<iframe>` (`sandbox=""`) for security.
- **Color Picker & Palettes**: Background, surface, text, muted text, button/primary, button text, accent, and border colors with hex validation plus 6 curated palettes.
- **Typography & Spacing Controls**: Font family selector, base font size, line height, heading scale, page margin, inner padding, grid/flex gap, border radius, and max container width.
- **Clean HTML5 & CSS3 Code Generation**: Semantic landmarks, CSS Grid & Flexbox, CSS custom properties (`:root`), and responsive `@media` breakpoints.
- **Prism.js Syntax Highlighting**: Adaptive light & dark themes with line numbers.
- **One-Click Copy & File Downloads**: Copy HTML, CSS, or combined single-file code; download `index.html`, `styles.css`, or export as a ZIP bundle.
- **Responsive Preview Switcher**: Desktop (100% fluid), Tablet (`768px`), and Mobile (`375px`).
- **Dark & Light Theme Toggle**: Persisted in `localStorage`.
- **Reset Button**: Restores default configuration anytime (undoable).

### Advanced Features
- **Drag-and-Drop Section Manager**: Reorder, add, hide/show, or remove page sections (with accessible move up/down buttons).
- **AI Layout Assistant**: Offline smart layout recommender that suggests templates, palettes, gradients, fonts, and motion presets from plain-English prompts.
- **Custom Gradient Generator**: Linear/radial toggle, angle slider, color stops, 6 gradient presets, and apply targets (hero, button, or background).
- **Undo & Redo History**: Up to 40 steps with `Ctrl/Cmd + Z` and `Ctrl/Cmd + Y` shortcuts.
- **Editable Code Editor**: Toggle Edit mode directly inside the HTML/CSS panel and watch your custom edits render live.
- **Save & Load Projects**: Store snapshots in browser `localStorage`, plus JSON export/import.
- **ZIP File Export**: Bundles `index.html`, `styles.css`, and a `README.txt` using `JSZip`.
- **WCAG 2.1 Accessibility Checker**: Live contrast ratio calculation for text, muted text, and buttons, plus typography & semantic HTML checks with one-click auto-fix buttons.
- **Full-Screen Preview Modal**: Inspect your generated site edge-to-edge across device breakpoints.
- **Custom Animations & Hover Effects**: None, Fade In, Slide Up, Scale Hover, and Glow Hover with adjustable transition duration.

---

## Tech Stack

- **React 18** + **TypeScript** + **Vite**
- **Tailwind CSS** (UI shell & dark mode)
- **CSS Grid & Flexbox** (Generated layout engine)
- **Prism.js** (Syntax highlighting)
- **JSZip** (Client-side ZIP export)
- **Lucide React** (Icons)
- **LocalStorage** (Persistence without a backend)

---

## Project Structure

```text
src/
├── components/
│   ├── TopNav.tsx              # Header bar, navigation, undo/redo, A11y badge, theme toggle
│   ├── LeftPanel.tsx           # Tabbed inspector (Layouts, Colors, Type, Sections, Motion, AI, A11y, Saved)
│   ├── PreviewPanel.tsx        # Sandboxed responsive live preview
│   ├── CodePanel.tsx           # Prism.js highlighted code viewer & editable mode
│   ├── BottomToolbar.tsx       # Copy, Download HTML/CSS, Export ZIP, Reset
│   ├── TemplatesModal.tsx      # Full template gallery with category filters & wireframes
│   ├── AboutModal.tsx          # Project overview, stack & keyboard shortcuts
│   ├── FullscreenModal.tsx     # Full-screen isolated preview modal
│   ├── Toast.tsx               # Toast notification stack
│   └── controls/               # ColorField, SliderField, GradientEditor, SectionsManager, AiSuggester, AccessibilityPanel, ProjectsPanel
├── data/
│   ├── templates.ts            # All 10 layout templates & addable sections
│   ├── defaults.ts             # Default config, palettes, gradients, animations
│   ├── fonts.ts                # Curated font pairings
│   └── aiSuggestions.ts        # Smart offline AI layout suggestion engine
├── hooks/
│   └── useHistory.ts           # Undo/Redo state stack
├── types/
│   └── layout.ts               # Shared TypeScript interfaces
└── utils/
    ├── codeGenerator.ts        # Semantic HTML5 & CSS3 code generator
    ├── accessibility.ts        # WCAG 2.1 contrast calculator & audit engine
    ├── exporter.ts             # Clipboard copy, file download & JSZip export
    └── storage.ts              # Safe LocalStorage helpers
```

---

## Getting Started

### Prerequisites
- Node.js 18+ and npm

### Local Setup

```bash
# 1. Install dependencies
npm install

# 2. (Optional) Copy environment example
cp .env.example .env

# 3. Start the development server
npm run dev
```

Open the local URL printed by Vite (typically `http://localhost:5173`).

### Build for Production

```bash
npm run build
npm run preview
```

---

## Environment Variables

All environment variables are **optional**. LayoutForge runs 100% client-side with zero required keys or backend. See [`.env.example`](.env.example):

| Variable | Description | Default |
| --- | --- | --- |
| `VITE_BASE_PATH` | Base URL path for deployment (e.g. `/SKILL-DEVELOPMENT-/` for GitHub Pages) | `./` |
| `VITE_AI_API_URL` | Optional external AI endpoint placeholder | *(empty)* |
| `VITE_AI_API_KEY` | Optional API key placeholder (never commit real keys!) | *(empty)* |
| `VITE_APP_NAME` | Optional display name metadata | `LayoutForge` |

---

## Deploying to GitHub Pages

1. Build with your repo base path (or keep default `./`):
   ```bash
   VITE_BASE_PATH=/SKILL-DEVELOPMENT-/ npm run build
   ```
2. Publish the generated `dist/` folder via GitHub Actions or `gh-pages`.

---

## License

Free and open source for educational and personal use.
