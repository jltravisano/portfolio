# Handoff 02: Header

Status: built 2026-12-14. Spec source: DESIGN.md §5 and §9, plus the Figma header.

## Files

| File | Kind | What it does |
|---|---|---|
| `components/Header.tsx` | server | Sticky bar: logo (hanko + name), nav, tools |
| `components/Hanko.tsx` | server | 48px round seal, トラビ \| サノ in two vertical columns read right to left, Zen Antique, 2.5px indigo ring, rotated -6deg, SVG ink texture. `role="img"`, `aria-label="Jennifer L. Travisano"` |
| `components/ThemeToggle.tsx` | client | 40px round button with a Lucide Moon/Sun icon. Switches `<html data-theme>` between light and dark and saves the choice in `localStorage`; the first visit follows the system setting. Circular View Transition reveal from the button; no animation when the API is missing or reduced motion is on. The `aria-label` names the theme it will switch to |
| `components/LangToggle.tsx` | client | EN / 日本語 pill, 44px tall, 3px padding, active side `bg-indigo text-on-indigo`, `aria-pressed`. Visual and local state only; real switching comes in the next portion |
| `components/MobileMenu.tsx` | client | Below 768px: 40px Menu button (`aria-expanded`) that opens a full-width panel of nav links. Escape or choosing a link closes it |

## Shared changes

- `app/layout.tsx`: loads Zen Antique (`--font-hanko-ja`, weight 400, `preload: false`). An inline `<head>` script sets `data-theme` from `localStorage` or `prefers-color-scheme` before the first paint, so there is no flash. `<html>` has `suppressHydrationWarning`. `<Header />` renders above `{children}`.
- `app/globals.css`: `--font-hanko` in `@theme inline`; a `dark` custom variant tied to `data-theme`; View Transition CSS for the theme reveal.
- `lucide-react` is pinned at 1.84.0, the newest release that was 14 or more days old when installed.

## Differences from the original brief

- The font variable is `--font-hanko-ja`, not `--font-hanko`, because a variable that points at itself is invalid (the same bug as the earlier `--font-mono`).
- The hanko's "stamp in" animation (DESIGN.md §9.1) is not built yet.

## Layout

Sticky at the top, `bg-paper`, bottom `border-line` (always on for now). Padding is 20px 80px on desktop and 12px 20px on mobile; items are centered with a 16px gap. The logo links to `#top`, with an 8px gap between the hanko and "Jennifer L. Travisano" (serif, about 20px, semibold). Nav links go to `#about`, `#projects`, `#skills` and `#contact`: sans 15px medium, 24px gap, right-aligned before the tools, indigo on hover, visible focus ring. Tools are LangToggle + ThemeToggle (+ Menu on mobile) with an 8px gap. On mobile, the name and the nav are hidden.

## Done when

The build and lint pass. The theme toggle works from the keyboard, and a reload doesn't flash. The mobile menu opens and closes, and Escape closes it.

## Next portion

Real EN/JA switching (routing and dictionaries) wired to LangToggle, then the hero.
