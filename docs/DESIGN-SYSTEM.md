# Design System — Ahmed Abdulhakim — Portfolio

Detected implementation: **Next.js/React**.

Build from the existing identity toward a modern, premium, minimal, calm, product-specific system. Avoid generic templates, excessive cards/gradients/shadows/radii, oversized type, arbitrary decoration, and blind cloning.

## Tokens and foundations

Centralize semantic color (background/surface/foreground/muted/border/primary/info/success/warning/destructive), spacing (prefer 4/8/12/16/20/24/32/40/48/64), typography roles, radii, elevation, motion, breakpoints, containers, z-index, and component sizing. New values must reuse or enter the system; document justified exceptions.

Use professional Arabic typography where relevant and CSS logical properties for first-class RTL. Start at 320–375px, validate 390–430px, tablet, laptop, and large desktop. Preserve visible focus, contrast, keyboard use, practical 44px touch targets, reduced motion, and layout stability.

## Governance

Reuse before create. Search cross-page usage before any variant or shared change. Reference material informs hierarchy, density, spacing, and interaction; it is not a clone instruction.

## Brand mark and link previews

The site uses Ahmed's "H" mark (two bars with a crossbar) from his brand sheet. Brand colors: ink `#121212`, cream `#F5F1EA`, orange `#E4572E`; they appear only in the mark, icons, and the link-preview cover, not in page UI.

- `public/brand/mark.svg` (ink bars, for light backgrounds) and `public/brand/mark-light.svg` (cream bars, for dark backgrounds). The header in `Nav.tsx` draws the light version inline.
- Icons: `favicon.svg`, `favicon.ico`, `apple-touch-icon.png`, `icon-192.png`, `icon-512.png` (orange tile, ink bars, cream crossbar).
- Link preview: `public/og/cover.png` (1200×630) and `public/og/cover-square.png` (1200×1200). The lockup sits in the center 630px so a square crop still shows it. When the cover changes, bump `?v=` on `ogImage` in `Layout.astro`.
