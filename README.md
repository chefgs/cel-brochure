# CloudEngine Labs Brochure

Professional, business-focused digital brochure for CloudEngine Labs. **Now available in two versions:**

## 🎯 Two Versions Available

| Version | Type | Best For | Setup |
|---------|------|----------|-------|
| **HTML/CSS** | Static | PDF export, printing, simplicity | Just open `index.html` |
| **React/Next.js** | Interactive | Interactive exploration, mindmap nav, animations | `npm install && npm run dev` |

### Quick Start

**HTML Version:**
```bash
open index.html          # Open in browser
# Cmd+P → Save as PDF
```

**React Version:**
```bash
npm install
npm run dev
# Open http://localhost:3000
```

See [REACT_SETUP.md](./REACT_SETUP.md) for detailed React/Next.js instructions.

## Overview

Both versions tell the story of CloudEngine Labs' process-first DevSecOps and AI accelerators through an 8-page structure:

1. **Cover** — Process-first SDLC automation hook with "Friday deployments" angle
2. **Problem** — Signals and pain points your processes are facing
3. **Philosophy** — "Process over Tools" positioning + credentials
4. **Engagement Lanes** — Three ways to work (Consulting, AI MVP Delivery, Tailored Partnerships)
5. **Accelerators** — Productised assets (SDLC Platform, Blueprint, Playbook)
6. **Journey** — Four-step delivery model (Discover → Design → Build → Scale)
7. **Proof** — Client testimonials + typical outcomes
8. **CTA** — Contact options and quick assessment link

## Features

✅ **Print-Optimized** — Full HTML/CSS design with professional print styles  
✅ **Responsive** — Works on desktop, tablet, and mobile for web viewing  
✅ **Icon System** — Uses Heroicons (SVG inline, no external dependencies)  
✅ **Design System** — Consistent colors, typography, spacing, and components  
✅ **Business-Focused Copy** — Emphasizes outcomes, risk reduction, and velocity  
✅ **Easy to Customize** — CSS variables for quick color/font changes  
✅ **PDF Export Ready** — Browser print-to-PDF produces professional output  

## Files

```
cel-brochure/
├── index.html          # Full brochure (8 pages)
├── styles.css          # Design system and print styles
├── README.md           # This file
└── LICENSE
```

## How to Use

### 1. View in Browser

Open `index.html` in any modern browser:

```bash
open index.html
# or simply drag the file into your browser
```

The brochure will display as a scrollable page with each "page" taking up the full viewport.

### 2. Export to PDF

#### Option A: Browser Print (Recommended)

1. Open `index.html` in your browser
2. Press **Cmd+P** (Mac) or **Ctrl+P** (Windows/Linux)
3. In the print dialog:
   - **Destination:** Save as PDF
   - **Orientation:** Portrait (or Landscape for 16:9 feel)
   - **Margins:** None or Minimal
   - **More settings → Background graphics:** Enable (for color blocks)
4. Click **Save**

#### Option B: Print to Physical Paper

1. Open `index.html`
2. Press **Cmd+P** / **Ctrl+P**
3. Select your printer
4. Print settings:
   - **Orientation:** Portrait
   - **Margin:** Minimal (0.25")
   - **Paper size:** A4 or Letter
   - **Background:** Enable color printing
5. Click **Print**

#### Option C: Headless (CLI) Export

Using a tool like Puppeteer or `wkhtmltopdf`:

```bash
# Example with wkhtmltopdf (install first)
wkhtmltopdf --enable-local-file-access index.html cel-brochure.pdf

# Or with Puppeteer (Node.js)
npx @playwright/test index.html cel-brochure.pdf
```

### 3. Create Variants

You can easily create variants by editing `index.html`:

- **One-pager:** Keep only pages 1, 3, 4, 8 (cover, philosophy, engagement lanes, CTA)
- **Short brochure:** Pages 1, 3, 4, 5, 8 (omit problem + journey + proof)
- **LinkedIn carousel:** Export individual pages as images and crop to 1200x1500px
- **Slide deck:** Split pages into individual slides in PowerPoint/Keynote

## Customization

### Change Colors

Edit CSS variables in `styles.css`:

```css
:root {
    --primary: #0066cc;              /* Main blue */
    --accent: #00d4aa;               /* Teal accent */
    --consulting: #0066cc;           /* Consulting lane */
    --delivery: #00d4aa;             /* Delivery lane */
    --tailored: #9333ea;             /* Tailored lane */
}
```

### Change Fonts

Update font family:

```css
:root {
    --font-serif: 'Inter', -apple-system, sans-serif;  /* Body */
}

h1, h2, h3 {
    font-family: 'Poppins', sans-serif;  /* Display */
}
```

### Update Copy

Edit text directly in `index.html`. All content is marked clearly by page:

```html
<!-- PAGE 1: COVER / HOOK -->
<div class="page page-cover">
    <h1 class="cover-headline">Your Headline Here</h1>
    ...
</div>
```

### Add/Remove Pages

Each page is a `<div class="page">`. To add a new page, duplicate a page block and modify as needed. To remove, delete the entire page block.

## Design System

### Colors

- **Primary:** `#0066cc` (Blue) — Main CTAs, headers
- **Accent:** `#00d4aa` (Teal) — Highlights, outcomes
- **Consulting:** `#0066cc` (Blue)
- **Delivery:** `#00d4aa` (Teal)
- **Tailored:** `#9333ea` (Purple)
- **Neutrals:** Gray scale from `#0f1419` (dark) to `#f7fafc` (light)

### Typography

- **Headings (h1–h3):** System sans-serif (SF Pro Display, Segoe UI, Helvetica Neue)
- **Body text:** System sans-serif, 16px, line-height 1.6
- **Font weights:** 300 (light), 500 (medium), 600 (semi-bold), 700 (bold)

### Spacing Scale

```
--spacing-xs: 0.5rem
--spacing-sm: 1rem
--spacing-md: 1.5rem
--spacing-lg: 2rem
--spacing-xl: 3rem
--spacing-2xl: 4rem
```

### Component Patterns

- **Cards:** White background, shadow, rounded corners (12px)
- **Buttons/CTAs:** Full-width or inline, primary color, white text
- **Icons:** Heroicons (stroke-based, sized 40px–120px)
- **Lists:** Checkmarks (✓) or arrows (→) instead of bullets
- **Testimonials:** Italicized quote + attribution, light background

## Icons

All icons are inline SVG from Heroicons (2.0). They're fully customizable:

```html
<svg class="icon-lg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
    <path d="..."></path>
</svg>
```

To change icon colors, modify the `stroke` attribute or the CSS class (e.g., `.icon-lg { color: var(--primary); }`).

## Accessibility

- ✅ Semantic HTML (h1–h6, p, ul, a)
- ✅ High contrast ratios (WCAG AA compliant)
- ✅ Readable font sizes (16px+ for body)
- ✅ Clear link styling (underline on hover)
- ✅ No auto-playing media
- ✅ Print-friendly with good readability

## Browser Support

- ✅ Chrome/Edge 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

## Tips for Best Results

1. **PDF Export Quality:**
   - Use Chrome/Edge for best print output
   - Enable "Background graphics" in print dialog
   - Use A4 or Letter paper size

2. **Sharing:**
   - PDF is recommended for email/sharing (consistent across devices)
   - HTML file can be hosted on a simple web server for interactive viewing
   - Individual pages can be exported as PNG via screenshots

3. **Event/Presentation Use:**
   - Full-page slideshow: F11 in browser (fullscreen) + scroll or arrow keys
   - iPad/tablet: Opens beautifully in Safari with responsive layout
   - Print copies: Use high-quality color printer for best results

4. **SEO (if hosting on web):**
   - Add meta tags to `<head>` for title, description, og:image
   - Use semantic HTML (already in place)
   - Add structured data (Schema.org) if needed

## Future Enhancements

- [ ] Add interactive elements (click to expand sections)
- [ ] Create Figma file for designer collaboration
- [ ] Generate LinkedIn carousel version automatically
- [ ] Add video/animation sections for web-only version
- [ ] Create dark mode variant
- [ ] Build one-pager variant automatically

## Questions or Issues?

If you need to customize further:
1. Check the CSS variables section (easy color changes)
2. Look for inline comments in HTML for content areas
3. Duplicate pages to create new sections
4. Test print output in Chrome or Firefox (best print support)

---

**CloudEngine Labs®** — Process-First DevSecOps & AI Accelerators
