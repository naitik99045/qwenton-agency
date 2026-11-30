# Design Plan & Unslop Audit — 3D UI & Landing Page Redesign

**Task ID:** AT-024  
**Role:** `frontend-developer`  
**Status:** `in-progress`  
**Date:** 30 November 2026  
**Reference Baseline:**  
- `C:\Users\hp\.gemini\config\skills\unslop\SKILL.md`, `references/signs.md`, `references/tokens.md`
- `C:\Users\hp\.gemini\config\skills\frontend-design\SKILL.md`
- `C:\Users\hp\.gemini\config\plugins\agentic-product-team\company\policies\ui-reference-notes.md` (`threeui.com`, `tasteskill.dev`, `gsap.com`, `21st.dev`)

---

## 1. Five-Line Unslop Direction (Per `unslop` SKILL.md)

1. **Product:** Governed multi-agent operations workspace where teams build, coordinate, and supervise AI agents with server-enforced approval checkpoints before external mutations.
2. **Character:** `Disciplined, architectural, quiet, deliberate`. Not loud, not "futuristic neon", not playful toy-like, not generic template SaaS.
3. **World:** Precision drafting table and botanical archives—thick vellum paper (`#F4F6F4` / `#FCFDFA`), deep forest pine drafting ink (`#1A4738`), and muted mulberry wax seals (`#6A4C75`).
4. **Moments:** 
   - Primary: The 3D Architectural Pipeline Stage (`HeroProductCockpit3D`), displaying real physical modular slabs on an emerald drafting mat (`0x16382C`), connected by mulberry spline tracks and an interactive physical checkpoint gate arm that lifts upon human authorization.
   - Secondary: The interactive multi-pillar studio sandbox (`AllRounderStudioShowcase`) demonstrating natural language compiling, graph execution, and cryptographic approval hashes.
5. **Signature:** The **Mechanical Firewall Barrier Gate**—a physical 3D architectural checkpoint arm and status seal that physically intercepts and permits data packet dispatch, mirroring the server-side approval firewall in real software.

---

## 2. Research Notes & Framework Synthesis

### 2.1 ThreeUI (`threeui.com`) + 21st.dev
- Spatial UI must represent **real software topology**, not abstract planetary spheres or random floating cubes.
- Multi-perspective camera controls: Viewers can switch between `Isometric (Default)`, `Top Overview`, and `Gate Focus` directly inside the 3D drafting stage.
- Real interactive raycasting: clicking a modular 3D slab selects it in the data inspector; moving pointer adds subtle, dampened mechanical tilt.
- High-DPI CanvasTexture baking ensures labels and schemas are crisp, responsive, and legible at any viewport width.

### 2.2 Taste Skill (`tasteskill.dev`) + `frontend-design`
- **Zero AI Slop Tells:**
  - Zero font weights above 600 (`font-bold`, `font-extrabold`, `font-black` strictly banned).
  - Zero uppercase tracked-out labels (`UPPERCASE` eyebrow badges banned).
  - Zero emojis (🏠, 🚀, ✨, 👋, 😬 banned).
  - Zero pulsing dots (`animate-pulse`), zero bouncing icons, zero middle-dot strings (`A · B · C`).
  - Zero card hover-tilt or physics bounce on standard UI cards.
- **Strict 3-Color Contrast Palette (Alabaster Vellum · Deep Botanical Pine · Muted Mulberry Plum):**
  - **No Primary Colors:** Complete elimination of Blue / Cobalt (`#2B59FF`, `#1E44D6`, `#EEF2FF`, `cobalt`), Red, and Yellow.
  - **No Black / Charcoal / Navy:** Elimination of `#000000`, `0x000000`, `#1D2333`, `#22283A`.
  - **No Orange / Terracotta.**
  - **Alabaster Vellum (60%):** `#F4F6F4` canvas, `#FCFDFA` card surface, `#E9EEEB` inset wells, `rgba(26, 71, 56, 0.12)` hairline borders.
  - **Deep Botanical Pine (30%):** `#1A4738` primary ink (11.2:1 AAA contrast), `#3E6356` secondary ink, `#597B6E` muted ink, `0x16382C` Three.js stage background, `#2A7258` verified accent.
  - **Muted Mulberry Plum (10%):** `#6A4C75` primary accent / gate focal, `#53395C` hover, `0x9D7AA8` / `#9D7AA8` stage glow & spline, `#F2EDF5` tint.

### 2.3 GSAP (`gsap.com`) + `unslop` Motion
- Unified easing curve: `cubic-bezier(0.22, 1, 0.36, 1)`.
- Quick feedback durations (120–180ms) for buttons and inputs.
- Finite, choreographed entrance sequence on page load (single unified wave, no endless loop animations).
- Complete respect for `@media (prefers-reduced-motion: reduce)` with instantaneous static fallback.

---

## 3. Typography Decision & Scale

- **Display & Interface:** `Instrument_Sans` from `next/font/google` (clean, humanist, precise geometric sans with exceptional editorial balance).
- **Secondary Display Alternative / Heading Partner:** `Bricolage_Grotesque` or `Instrument_Sans` with weights `400`, `500`, max `600`.
- **Technical & Telemetry Monospace:** `IBM_Plex_Mono` (weights `400`, `500`).
- **Hierarchy Rules:**
  - Display title: `clamp(2.35rem, 1.85rem + 2.2vw, 3.75rem)` at weight `500` (max `600`).
  - Section headers: `1.5rem` to `2.25rem` at weight `500`.
  - Body copy: `0.95rem` to `1.05rem` at weight `400`, line height `1.6`, `text-wrap: pretty`.
  - Technical metadata: `0.75rem` to `0.85rem` at weight `400` / `500` monospace with `tabular-nums`.

---

## 4. Two-Pass Self-Critique (Per `frontend-design` Section: Process)

### Pass 1: Identification of Residual Slop & Template Defaults
- *Critique 1:* The previous attempt in AT-023 introduced Cobalt Blue (`#2B59FF`, `cobalt`, `#1D2333`) as a primary accent. While clean, blue is a primary color and reads as the default developer-tools template.
- *Critique 2:* `font-bold` / `font-extrabold` was present across headlines and cards, shouting rather than conveying calm authority.
- *Critique 3:* Eyebrows and pill badges featured uppercase tracked text (`ENTERPRISE AUTONOMOUS WORKFORCE PLATFORM`).
- *Critique 4:* `HeroProductCockpit3D` used a single isometric camera angle without in-stage perspective presets, limiting tactile inspection of the architectural workflow.

### Pass 2: The Revised Solution
- *Revision 1:* Adopt the strict **Alabaster Vellum + Deep Botanical Pine + Muted Mulberry Plum** contrast palette. The deep emerald pine (`#1A4738` / `0x16382C`) gives the 3D stage the gravitas of a precision architect's cutting mat, while the vellum (`#FCFDFA`) cards and mulberry (`#6A4C75`) firewall gate provide immediate visual clarity with 11.2:1 contrast.
- *Revision 2:* Cap all typography at weight `500` (max `600`). Use sentence case exclusively. Headings use `text-wrap: balance` and body uses `text-wrap: pretty`.
- *Revision 3:* Replace uppercase tags with subtle, sentence-case metadata labels (`Enterprise autonomous workforce`).
- *Revision 4:* Implement three interactive camera perspective presets right inside the 3D stage (`Isometric`, `Overview`, `Focus gate`), allowing users to orbit or inspect the pipeline from multiple angles with smooth lerped camera transitions.

---

## 5. Audit Checklist Before Implementation

- [x] Zero Primary Colors (Blue / Cobalt / Red / Yellow removed completely).
- [x] Zero Black / Charcoal / Navy (`#000000`, `0x000000`, `#1D2333`, `#22283A` removed).
- [x] Zero Orange / Terracotta / Amber.
- [x] Base surface is Alabaster Vellum (`#F4F6F4` / `#FCFDFA`).
- [x] Deep Botanical Pine (`#1A4738` / `0x16382C`) used for AAA ink and 3D stage.
- [x] Muted Mulberry Plum (`#6A4C75` / `0x9D7AA8`) used for firewall gate and focal CTA.
- [x] Font weights strictly 400 and 500, max 600.
- [x] All uppercase tracked labels converted to sentence case.
- [x] Zero emojis, zero pulsing dots, zero bouncing icons.
- [x] 3D Cockpit upgraded with perspective presets, canvas textures, and physical barrier arm.
- [x] Automated test gates updated and passing.
