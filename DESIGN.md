# DESIGN.md: Jennifer L. Travisano's portfolio

> Warm paper and Japanese indigo (藍色). Quiet, confident, personal.
> Typography and whitespace carry the design; indigo marks everything you can click.

Based on studying: Allier Ho, Shelby Kay (warm canvas, serif display), Akash Tyagi (warm dark mode).
Patterns only; nothing copied.

## 1. Color

Every color has one job. All text pairs pass WCAG AA (body text 4.5:1 or better).

| Token | Light | Dark | Role |
|---|---|---|---|
| `paper` | `#FAF8F4` | `#191816` | Page background |
| `paper-alt` | `#F2EEE6` | `#211F1C` | Alternate section band (e.g. Skills) |
| `card` | `#FFFFFF` | `#262420` | Project cards, inputs |
| `ink` | `#1F1D1A` | `#EDE8DF` | Headings and body text (15.9:1 / 14.5:1) |
| `ink-muted` | `#5E5A53` | `#A8A196` | Captions, metadata, helper text (6.5:1 / 6.9:1) |
| `line` | `#D9D3C7` | `#34322D` | Hairline borders and dividers (decorative only) |
| `indigo` | `#2E4A7D` | `#9DB3DE` | **Primary.** Links, primary buttons, focus ring, active nav (8.3:1 / 8.4:1) |
| `indigo-hover` | `#22385F` | `#B8C9E8` | Hover/pressed state of indigo |
| `on-indigo` | `#FFFFFF` | `#191816` | Text on indigo buttons (8.8:1 / 8.4:1) |
| `success` | `#2F6B4F` | `#7FC4A0` | Form sent, "available for work" dot |
| `warning` | `#8A5A00` | `#E3B66A` | Warnings |
| `error` | `#B3261E` | `#F2918A` | Form errors |

Rules: no gradients, no glassmorphism, no gradient text. Indigo is the only brand color; if something isn't clickable, it isn't indigo.

## 2. Typography

| Use | English | Japanese | Weights |
|---|---|---|---|
| Headings (display) | Source Serif 4 | Noto Serif JP | 600 |
| Body and UI | IBM Plex Sans | IBM Plex Sans JP | 400, 500, 600 |
| Tech tags, code | IBM Plex Mono | (Latin only) | 400 |

All are free on Google Fonts and load through `next/font`. The serif/sans pairs are matched so EN and JA look like one family when the toggle switches.

| Token | Size (mobile → desktop) | Line height | Use |
|---|---|---|---|
| `display` | 40 → 64px | 1.1 | Hero name/headline |
| `h1` | 32 → 44px | 1.15 | Section titles |
| `h2` | 24 → 28px | 1.25 | Project titles |
| `h3` | 20px | 1.35 | Card subheads |
| `body-lg` | 18px | 1.65 | Intro paragraph |
| `body` | 16px | 1.7 | Default text |
| `small` | 14px | 1.5 | Captions, tags |
| `eyebrow` | 13px, uppercase, +0.08em tracking | 1.4 | Section labels (EN only; JA uses normal case) |

- Japanese text: line-height 1.8 for body, no negative letter-spacing, `word-break: auto-phrase` where supported.
- Line length: max 68ch (EN) / 38em (JA).

## 3. Spacing and layout

- 4px base. Scale: 4, 8, 12, 16, 24, 32, 48, 64, 96, 128.
- Section padding: 64px mobile, 128px desktop (top and bottom).
- Content width: 1120px max, 24px side padding on mobile, 48px on desktop.
- Grid: 4 cols mobile, 8 tablet, 12 desktop, 24px gutter.
- Layouts are mostly **left-aligned and asymmetric** (e.g. section label in a narrow left column, content on the right). Avoid centering every section.
- Figma frames: 375 (mobile), 768 (tablet), 1280 (desktop).

## 4. Shape and depth

- Radius: `sm` 4px (tags, inputs), `md` 8px (buttons), `lg` 12px (cards), `full` (pills, avatar).
- Shadows: none by default. One `card-hover` shadow only: `0 8px 24px rgba(31,29,26,0.08)`. In dark mode use a lighter border instead.
- Separation comes from the `line` hairline and the `paper-alt` band, not shadows.

## 5. Components

- **Header:** your name, "Jennifer L. Travisano" (serif, left), nav links (About, Projects, Skills, Contact), EN/日本語 toggle, theme toggle. Sticky, `paper` background with a `line` bottom border once scrolled. Mobile: menu button opens a full-width panel.
- **Language toggle:** segmented pill "EN | 日本語", active side filled `indigo`. Real `<button>`s with `aria-pressed`; updates `<html lang>`.
- **Theme toggle:** icon button (sun/moon), `aria-label` required. Defaults to system setting.
- **Buttons:**
  - Primary: `indigo` fill, `on-indigo` text, `md` radius, 12px × 20px padding, weight 500.
  - Secondary: transparent, 1px `ink` border, `ink` text.
  - Quiet: text only, `indigo`, underline on hover.
  - All: 2px `indigo` focus ring with 2px offset; disabled at 40% opacity; min 44px tap target.
- **Links:** `indigo`, underline offset 3px; underline always visible inside body text.
- **Project card:** `card` bg, 1px `line` border, `lg` radius, screenshot (16:10) on top, title (h2 serif), one-line summary, tech tags in mono, "Live site" and "Code" quiet links. Hover: lift 2px + `card-hover` shadow (no motion if reduced-motion is on).
- **Tech tag / filter chip:** `full` radius, 1px `line` border, mono 13px. Selected chip: `indigo` fill, `on-indigo` text, `aria-pressed="true"`.
- **Inputs:** `card` bg, 1px `line` border, `sm` radius, 16px text, visible label above, error text below in `error`.
- **Footer:** `paper-alt`, small text, GitHub / LinkedIn / email, copyright.

## 6. Imagery and icons

- Icons: Lucide, 1.5px stroke, 20px, `currentColor`. No emoji as icons.
- One real photo of you (natural light, warm tone) in About; round or `lg` radius.
- Project images: real screenshots in a simple browser frame on `paper-alt`. No stock photos.
- Optional single decorative touch: a thin indigo hanko-style mark (your initials) used as the favicon and in the footer.

## 7. Motion

- 150–250ms, ease-out. Fade + 8px rise on scroll reveal, once per element.
- Everything disabled under `prefers-reduced-motion: reduce`.

## 8. Tailwind v4 tokens (`app/globals.css`)

```css
@import "tailwindcss";

@theme {
  --color-paper: #FAF8F4;
  --color-paper-alt: #F2EEE6;
  --color-card: #FFFFFF;
  --color-ink: #1F1D1A;
  --color-ink-muted: #5E5A53;
  --color-line: #D9D3C7;
  --color-indigo: #2E4A7D;
  --color-indigo-hover: #22385F;
  --color-on-indigo: #FFFFFF;
  --color-success: #2F6B4F;
  --color-warning: #8A5A00;
  --color-error: #B3261E;

  --radius-sm: 4px;
  --radius-md: 8px;
  --radius-lg: 12px;
  --shadow-card-hover: 0 8px 24px rgba(31, 29, 26, 0.08);
}

[data-theme="dark"] {
  --color-paper: #191816;
  --color-paper-alt: #211F1C;
  --color-card: #262420;
  --color-ink: #EDE8DF;
  --color-ink-muted: #A8A196;
  --color-line: #34322D;
  --color-indigo: #9DB3DE;
  --color-indigo-hover: #B8C9E8;
  --color-on-indigo: #191816;
  --color-success: #7FC4A0;
  --color-warning: #E3B66A;
  --color-error: #F2918A;
}
```

Font variables (`--font-serif`, `--font-sans`, `--font-mono`) are added in Step 2 when we set up `next/font`.

## 9. Signature elements (approved 2026-12-13)

These give the site its personality. Everything else stays quiet so they stand out.
Live reference: the "Portfolio design mockup" artifact.

1. **Hanko logo.** Round personal seal トラビサノ in Zen Antique (Google Fonts), two vertical columns read right to left (トラビ | サノ), 48px circle, 2.5px `indigo` ring, subtle ink texture (in code: an SVG turbulence filter or a texture PNG mask). Rotated -6deg; stamps in once on first load (scale 2.2 → 1, 500ms, slight overshoot). `aria-label="Jennifer L. Travisano"`. Favicon: a single ト in a 32px seal.
2. **名刺 hero visual (design ⇄ code card).** Right column of the hero. A business card (ratio 1.65:1, `card` bg, `lg` radius, 6px indigo bar on the left edge, hanko top right, "Jennifer L. Travisano" in serif, role and a mono footer line).
   - Two stacked layers: **spec** (paper bg, 12px indigo grid at 10%, dashed indigo outlines, small mono token labels) and **final** (the finished card). The final layer is clipped with `clip-path: inset(0 0 0 X%)`; a 2px indigo divider with a round ⇆ handle marks X.
   - Controls: drag on the card (pointer events) or an `<input type="range">` labelled "Design ⇄ Code" (keyboard accessible).
   - Flip button rotates the card 180deg (`rotateY`, 700ms) to the Japanese side. Button has an `aria-label` that says which side it will show.
   - Behind it: one soft blob in `indigo` at 8% opacity for depth.
3. **"Now in Tokyo" strip** under the card: green status dot, live Tokyo time (`Intl.DateTimeFormat`, `timeZone: "Asia/Tokyo"`), "Open to work".
4. **縦書き section labels.** Each section has a narrow left column with a vertical Japanese label (`writing-mode: vertical-rl`, serif 22 → 28px, indigo, letter-spacing 0.3em, 1px `line` rule on its left). Decorative only (`aria-hidden`), the real heading is the h2. Labels: 作品, 技術, 連絡.
5. **Numbered sections.** Small mono number (01, 02, 03) in `ink-muted` above each h2.
6. **Featured project layout.** Desktop: featured card at 1.6fr spanning two rows, two smaller cards stacked at 1fr. Mobile: single column, featured first.
7. **Bento skills grid.** 4 columns desktop, 2 mobile. Tiles vary: wide "Core" tags tile, a big-number tile (25 years of HTML/CSS), JLPT tile, "Currently learning" with progress bars, wide "Background" tile, "Tools" tile.
8. **View Transitions.** Theme toggle: circular reveal from the click point (500ms). Language toggle: default crossfade. Both skip the animation when the browser lacks the API or reduced motion is on.
9. **Optional:** 青海波 wave divider in indigo at 50% opacity under the hero; a large faded hanko behind the Contact heading.
