# ALIE SURFBOARDS — DESIGN SYSTEM

## 1. Visual Identity & Color Palette
- **Deep Ocean Blue (`--color-ocean-*`):** `#041633` to `#1684e5` — hero split canvas, footer, dark high-contrast accents.
- **Surf Teal / Turquoise (`--color-surf-teal-*`):** `#5ce8dc`, `#2dd4c4`, `#14b8a8`, `#0d9488` — active card frames, section index (`01`, `02`), primary interactive accents, Our Story accents.
- **Crisp Surfaces:** `#ffffff` (`bg-background-full`), `#111827` / BoardUI `text-text-primary`, `border-border-button-default`.

## 2. Typography
- **Display Font (`font-display`):** `Fjalla One` — bold, high-contrast uppercase headings, navbar links, and surf model titles (`SURF SHOP`, `OUR STORY`).
- **Secondary / Body Font (`font-sans`):** `Karla` (regular 400 + 500/600/700) — clean, readable body copy, descriptions, and menu items.
- **Mono Font (`font-mono`):** `JetBrains Mono` (`--font-mono-source`) — board dimensions, SKU/specs, order IDs.

## 3. UI Component & Icon Stack
- **Components:** BoardUI (`@/components/base/*`) + custom storefront primitives in `src/components/ui/`.
- **Icons:** `@remixicon/react` for interface icons (BoardUI standard).
- **Brand Assets:** Company logos in `public/images/branding/` (`alie-logo.png`, `logo.svg`); interface/flag SVGs in `public/images/icons/interface/`.

## 4. Floating Storefront Navbar
- Fixed floating frosted-glass bar (`rounded-2xl`, `backdrop-blur-md`, `--shadow-floating-nav`) centered with generous top offset.
- Left: Alie Surfboards logo (`alie-logo.png`).
- Center: `Surfboards` (dropdown: `Foam`, `Wooden`, `All Surfboards`), `Accessories`, `About`, `Contact`.
- Right: Currency switcher (`INR ₹` / `USD $` with India/US flags), Account icon, Cart icon + counter.
