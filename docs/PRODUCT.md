# Product Foundation — Ahmed Abdulhakim — Portfolio

## Evidence

Repository inspection identifies **Next.js/React** and a **content/marketing product**. Treat unverified users, roles, permissions, revenue model, metrics, and domain rules as questions—not facts.

## KEEP

- Working primary journeys, integrations, data contracts, permissions, and recognizable product identity.
- Reusable patterns that are consistent, responsive, accessible, and actively used.

## IMPROVE

- Information hierarchy, task clarity, state coverage, accessibility, responsive behavior, RTL/LTR quality, token consistency, and performance evidence.

## REPLACE

- Duplicated, inaccessible, or inconsistent patterns only after a shared replacement is proven on representative screens.

## REMOVE

- Dead UI, duplicate actions, decorative clutter, unexplained one-off styles, and dependencies proven unused. Never remove capability on visual preference alone.

## MISSING FOUNDATION

- Validated role/permission matrix, journey map, success metrics, state inventory, visual baseline, component inventory, and durable decision log.

## Staged plan

Foundation → Shared primitives → Shared patterns → Representative screens → Remaining screens → Responsive/RTL QA → Regression review

Keep every stage reviewable and reversible. This foundation does not authorize business-logic changes or mass redesign.

## Decision (Dec 2026): home page speaks to clients first

The home page is written for a business owner deciding whether to hire Ahmed: value headline and WhatsApp CTA, services, client stories (problem / what I built / result, from `story` in `projects.ts`), process, FAQ, contact, and a sticky mobile CTA. The career map, live GitHub, impact, and stack map moved to `/work` for hiring teams. Stories never include numbers or testimonials that Ahmed has not confirmed.

## Decision (Dec 2026): bilingual home, lead form, site-wide motion

- `/` (English) and `/ar/` (Arabic, Gulf-friendly tone, RTL) render the same `HomePage.astro` from `src/data/home.ts`. Career, projects, and case-study pages stay English for now.
- The contact form collects name, phone or email, company, need, and message, then opens WhatsApp (`wa.me?text=`) or a mailto draft with the message prefilled. Nothing is posted to a server.
- Motion: `[data-reveal]` fades sections and cards in on scroll, the hero animates in, and cards lift on hover. All of it is off under `prefers-reduced-motion`, and content stays visible without JS.
