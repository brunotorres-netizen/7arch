---
name: 7arch Arquitetura e Interiores
description: Projetos de interiores e arquitetura para apartamento novo em São Paulo, prontos para executar.
colors:
  bege: "#F5F0EB"
  areia: "#E8DFD5"
  greige: "#C4B5A5"
  verde: "#4A5240"
  verde-escuro: "#353B2E"
  musgo: "#5C6B4F"
  oliva-claro: "#DDE0D2"
  texto: "#3A3632"
  texto-suave: "#635B53"
  fundo: "#FAFAF8"
  branco: "#FFFFFF"
  linha: "#D9CFC4"
  acento: "#A14B2C"
  acento-escuro: "#84391F"
  acento-claro: "#F4E3DA"
  whatsapp: "#1F7A4D"
typography:
  display:
    fontFamily: "Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(2.1rem, 6.5vw, 4rem)"
    fontWeight: 700
    lineHeight: 1.12
    letterSpacing: "-0.01em"
  headline:
    fontFamily: "Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(1.7rem, 4.2vw, 2.7rem)"
    fontWeight: 700
    lineHeight: 1.12
    letterSpacing: "-0.01em"
  title:
    fontFamily: "Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(1.15rem, 2.2vw, 1.4rem)"
    fontWeight: 700
    lineHeight: 1.12
    letterSpacing: "-0.01em"
  price:
    fontFamily: "Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(1.7rem, 4vw, 2.1rem)"
    fontWeight: 700
    lineHeight: 1.1
    fontFeature: "tnum"
  lead:
    fontFamily: "Lato, Helvetica Neue, sans-serif"
    fontSize: "clamp(1.05rem, 2vw, 1.2rem)"
    fontWeight: 400
    lineHeight: 1.65
  body:
    fontFamily: "Lato, Helvetica Neue, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.65
  label:
    fontFamily: "Lato, Helvetica Neue, sans-serif"
    fontSize: "0.8rem"
    fontWeight: 700
    lineHeight: 1.3
    letterSpacing: "0.12em"
  section-number:
    fontFamily: "Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: "0.82rem"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "0.18em"
rounded:
  sm: "6px"
  lg: "14px"
  pill: "99px"
spacing:
  gutter: "clamp(1.25rem, 4vw, 2.5rem)"
  container: "1200px"
  narrow: "720px"
  prose: "72ch"
  section: "clamp(3.5rem, 9vw, 7rem)"
  header: "64px"
  touch: "48px"
components:
  button-primary:
    backgroundColor: "{colors.verde}"
    textColor: "{colors.branco}"
    rounded: "{rounded.sm}"
    padding: "0.8rem 1.4rem"
    height: "48px"
  button-cta:
    backgroundColor: "{colors.acento}"
    textColor: "{colors.branco}"
    rounded: "{rounded.sm}"
    padding: "0.8rem 1.4rem"
    height: "48px"
  button-cta-hover:
    backgroundColor: "{colors.acento-escuro}"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.verde}"
    rounded: "{rounded.sm}"
    padding: "0.8rem 1.4rem"
  button-ghost-hover:
    backgroundColor: "{colors.verde}"
    textColor: "{colors.branco}"
  button-light:
    backgroundColor: "{colors.bege}"
    textColor: "{colors.verde}"
    rounded: "{rounded.sm}"
    padding: "0.8rem 1.4rem"
  card-package:
    backgroundColor: "{colors.branco}"
    textColor: "{colors.texto}"
    rounded: "{rounded.lg}"
    padding: "1.75rem 1.5rem 1.5rem"
  badge:
    backgroundColor: "{colors.verde}"
    textColor: "{colors.branco}"
    rounded: "{rounded.pill}"
    padding: "0.3rem 0.7rem"
  input:
    backgroundColor: "{colors.branco}"
    textColor: "{colors.texto}"
    rounded: "{rounded.sm}"
    padding: "0.7rem 0.9rem"
    height: "48px"
  chip-seal:
    backgroundColor: "{colors.branco}"
    textColor: "{colors.texto}"
    rounded: "{rounded.pill}"
    padding: "0.35rem 0.8rem"
  band-schedule:
    backgroundColor: "{colors.verde}"
    textColor: "{colors.bege}"
    rounded: "{rounded.lg}"
    padding: "clamp(1.75rem, 5vw, 3rem)"
  footer:
    backgroundColor: "{colors.verde-escuro}"
    textColor: "{colors.areia}"
---

# Design System: 7arch Arquitetura e Interiores

<!-- Derived from the new site's code (assets/css/site.css, src/lib.mjs) in worktree 7arch-novo-site-586c0b, 2026-12-16. Re-run /impeccable document when that build changes materially. -->

## Overview

**Creative North Star: "A Prancheta do Apê"**

The site reads like a clean project sheet laid on the table at the first meeting: warm paper, a fine-line floor plan drawn faintly in the margin, the price annotated where a dimension would be. Everything a visitor needs to decide (scope, deadline in business days, revisions, price) is written on the sheet, not hidden behind a call.

The palette is earth and olive on off-white paper. Olive green carries structure and trust (navigation, primary buttons, selected states, the schedule band, the footer). Terracotta is the single warm accent and is reserved for money and the act of buying. Surfaces stay flat; depth comes from stacked paper tones (fundo, bege, areia, verde) and hairline borders, not from shadows. Real project photography does the emotional work, framed in softly rounded rectangles.

Motion is quiet. The home hero is a full-bleed carousel of three finished 7arch rooms that crossfade every 6.5 seconds with a slow 1.06 → 1 settle; short white dashes at the bottom show which photo is on and fill as time passes, with a pause button beside them. The header sits transparent over the photo with the SEVEN ARCH wordmark alone; once the page scrolls it takes the paper background and the round logo slides in beside the wordmark. Inner pages: the floor plan draws itself. Hover is a 1–2px lift; with reduced motion the carousel does not advance on its own and nothing animates.

**Key Characteristics:**
- Warm off-white paper with bege/areia bands and one deep olive band per page.
- Terracotta appears only on prices, the buy CTA and errors.
- Fine-line floor-plan drawing (`planta`) as the recurring graphic, always decorative and low-contrast.
- Dimension lines (cotas) annotate real measures: the project timeline, where each step's width follows its business days.
- Flat cards with 1px hairline borders and 14px corners; shadow only on the few elements that hold a purchase decision.
- Mobile-first: fixed bottom CTA bar with the price, floating WhatsApp button, 48px touch targets.

## Colors

Earthy neutrals with an olive spine and one terracotta accent for money.

### Primary
- **Verde Oliva** (#4A5240): primary buttons, links, nav underline, selected options, slider accent, schedule band and section backgrounds marked `section--verde`, focus border on inputs.
- **Verde Escuro** (#353B2E): footer background; strong text inside notice boxes.
- **Musgo** (#5C6B4F): section-number labels, card type labels, step numbers and deadlines, check-mark glyphs, completed calculator steps.

### Tertiary (accent)
- **Terracota** (#A14B2C): prices, price totals, the buy CTA (`btn--cta`), focus outlines, the "not for you" dash, invalid input borders.
- **Terracota Escura** (#84391F): hover on the CTA.
- **Terracota Clara** (#F4E3DA): highlight behind pending legal placeholders.

### Neutral
- **Fundo** (#FAFAF8): page background, the paper.
- **Branco** (#FFFFFF): cards, inputs, tables, buy box, mobile CTA bar.
- **Bege** (#F5F0EB): hero, page heroes, table headers, alternating sections, terms-acceptance box.
- **Areia** (#E8DFD5): alternating sections, image placeholders, text on olive backgrounds.
- **Greige** (#C4B5A5): input borders, floor-plan stroke, breadcrumb separators.
- **Linha** (#D9CFC4): every hairline: card borders, dividers, table rules.
- **Oliva Claro** (#DDE0D2): notice boxes (`aviso`), form success, section numbers on olive.
- **Texto** (#3A3632): body text. **Texto Suave** (#635B53): secondary text, captions, notes.
- **WhatsApp** (#1F7A4D): the floating WhatsApp button only.

### Named Rules
**The Terracotta Is Money Rule.** Terracotta marks prices and the act of paying (plus focus and errors, where it signals "act here"). Never use it for decoration, headings or illustrations; if an element isn't a price, a buy action, a focus ring or an error, it isn't terracotta.

**The Paper Stack Rule.** Separate content with background tone (fundo → bege → areia → verde) and 1px `linha` borders before reaching for anything else.

## Typography

**Display Font:** Archivo (Google Fonts, fallback Helvetica Neue, Arial). A neutral grotesk close to how the old site rendered; used bold for all headings, prices, numbers and the SEVEN ARCH wordmark. The family is set in one place, `FONTE_TITULO` in `src/lib.mjs`. Chosen by the studio in December 2026 after comparing Helvetica/Arial, Montserrat, Jost, Lato and Cormorant Garamond on the real home.
**Body Font:** Lato (fallback Helvetica Neue, sans-serif), 400 and 700, loaded non-blocking from Google Fonts.

Kollektif (the brand font) was never loaded on either site. If the studio supplies the files, add them to `assets/fonts/` and set `FONTE_TITULO` to Kollektif.

### Hierarchy
- **Display** (700, clamp 2.1–4rem, line-height 1.12, -0.01em, balanced wrapping): page H1 only. An `<em>` inside the H1 turns olive, not italic.
- **Headline** (700, clamp 1.7–2.7rem): section H2.
- **Title** (700, clamp 1.15–1.4rem): card and block H3.
- **Price** (display face 700, clamp 1.7–2.1rem, tabular numerals, terracotta): price on cards; 1.7rem in summary totals; 1.05rem in the mobile bar.
- **Lead** (400, clamp 1.05–1.2rem, texto-suave): intro paragraph under section heads, max 60ch.
- **Body** (400, 1.0625rem, line-height 1.65, pretty wrapping): running text; prose blocks max 72ch.
- **Label** (700, 0.76–0.82rem, uppercase, 0.08–0.18em tracking, musgo): card type, section number, fact labels, footer headings.

### Named Rules
**The Tabular Price Rule.** Every price, m² readout and total uses the display face with `font-variant-numeric: tabular-nums`, so values don't jitter when the m² slider moves.

## Layout

- Container: `min(100% - 2 × gutter, 1200px)`, gutter `clamp(1.25rem, 4vw, 2.5rem)`. Narrow text blocks max 720px; prose 72ch.
- Section rhythm: vertical padding `clamp(3.5rem, 9vw, 7rem)`; section heads sit `clamp(2rem, 5vw, 3.25rem)` above content.
- Mobile-first, single column; grids open at content breakpoints: 560px (hero doors), 700–760px (2-column cards, forms, portfolio), 860–960px (hero split, about, package top, calculator, checkout), 1000px (desktop nav, deliverable gallery as 4 columns), 1080px (3-column cards and portfolio).
- Sticky header 64px; sticky buy box and calculator summary at `header + 1rem`.
- On mobile, body reserves 76px at the bottom for the fixed CTA bar; the bar disappears at 900px.
- Horizontal overflow is deliberate only in two places: the comparison table (min 720px, scrolls inside its frame) and the deliverable gallery on mobile (scroll-snap carousel).

## Elevation & Depth

Flat with layered color. Depth comes from the paper stack (fundo, bege, areia, verde-escuro), white cards on tinted bands, and 1px `linha` borders. Shadow is an exception reserved for elements that carry a decision or float above the page.

**Shadow Vocabulary:**
- `sombra` (`0 6px 28px rgb(58 54 50 / .09)`): highlighted package card, hero photo, sticky buy box, calculator summary, consent banner, door hover, before/after handle.
- Mobile CTA bar (`0 -4px 20px rgb(58 54 50 / .08)`): upward shadow separating the fixed bar from content.
- WhatsApp button (`0 6px 20px rgb(0 0 0 / .2)`): the only strong shadow, for the floating action button.
- The header uses a 94% opaque background with an 8px backdrop blur instead of a shadow.

**The Hairline First Rule.** A new surface gets a 1px `linha` border on a contrasting tone. Add `sombra` only if it holds a purchase decision or floats.

## Shapes

- Two radii: 6px (`sm`) for buttons, inputs, notices, FAQ items, small tags; 14px (`lg`) for cards, photos, tables, the buy box, bands.
- Pills (99px) for the "mais escolhido" badge, seals, before/after labels and photo counters.
- Circles: section-number ring (2.4rem, 1px border), logo (36px), before/after handle (44px), WhatsApp button (56px).
- Photography uses `object-fit: cover` with fixed aspect ratios: hero full-bleed (no corners), home portfolio 6px corners at 4:3 with the lead project at 16:9 (21:9 on desktop), other photos 14px corners (project cards 4:3, before/after 16:10, vertical videos 9:16).
- The floor-plan SVG is drawn with a 1px stroke in `currentColor`, colored greige (on light) or musgo (on olive), at 55–60% opacity, bleeding off a corner of the hero, page hero or schedule band.

## Components

**Buttons.** Solid, confident, never pill-shaped. 48px minimum height, 6px radius, 1.5px border in the fill color, bold label, optional arrow. Variants: primary olive; CTA terracotta (buying and pricing only) darkening on hover; ghost (olive outline, fills on hover); light (bege on olive bands); block (full width). Hover lifts 1px. Disabled is 45% opacity, no pointer events. Focus: 3px terracotta outline, 3px offset.

**Package card.** The core selling unit. White, 1px hairline, 14px radius, padding 1.75/1.5rem. Anatomy top to bottom: uppercase musgo type label, H3 title (whole card clickable via stretched link), short description, price block ("a partir de" note, terracotta tabular price, deposit/Pix note), facts grid (deadline and revisions as label/value pairs between hairlines), check list, actions pinned to the bottom. Highlighted variant: 2px olive border, `sombra`, olive pill badge "Mais escolhido" overlapping the top edge.

**Entry doors (portas).** Two side-by-side choice cards near the end of the home, under "Duas formas de contratar" ("package" vs. "custom"): white, 1px border, display-face title, short text, price or deadline line, arrow. Hover lifts 2px with `sombra`. Prices stay off the home hero; the home sells through the work, the package pages sell through price.

**m² selector.** White panel with a range input (olive accent, 44px hit area) and a large olive display-face readout of the m², updating prices live.

**Comparison table.** Framed in a white 14px box that scrolls horizontally; bege header row in the display face; check cells in musgo, absent cells in texto-suave, price row in terracotta; extra rows hidden behind "ver todos os itens".

**Before/after slider.** 16:10 frame, after-image clipped by `--pos`, a 2px white divider, a 44px white round handle with an olive arrow icon, a full-size invisible range input for drag and keyboard, dark pill labels "Antes"/"Depois".

**Inputs.** 48px fields, 1.5px greige border, 6px radius, white fill; focus turns border and a 2px outline olive; `:user-invalid` turns the border terracotta. Labels bold above the field; hints in small texto-suave.

**Calculator options.** Radio/checkbox cards: white, 1.5px border, 14px radius, three columns (control, text, price). Checked: olive border plus 1px olive ring. Step indicator is a row of 3px top rules, olive for current, musgo for done.

**Section head.** H2 and an optional lead, nothing above the heading. Centered variant for single-column sections.

**Schedule band (faixa).** Olive rounded block with a floor plan bleeding off the corner, white H2, areia text, and a light or CTA button; two columns on desktop.

**Navigation.** Wordmark "SEVEN ARCH" in the display face, uppercase, 0.2em tracking, with the round logo beside it. On the home the header is fixed and transparent over the hero (white wordmark, larger, no logo) and turns solid on scroll or when the menu opens. Links: Projetos, Como funciona, Pacotes e preços, Sob medida, Mora fora?, Sobre, with a 1px underline on hover and current page; terracotta header CTA from 1000px (outlined white over the hero). Mobile: 44px hamburger opening a full-height sheet of large display-face links.

**Orçamento and assistant.** No floating buttons: a high-end site keeps contact in the header. "Solicitar orçamento" sits in the header as an uppercase, letter-spaced label inside a 1px dark-green outline (2px radius), shortened to "Orçamento" on mobile next to the menu icon. It opens the assistant as a right-side drawer (`<dialog>`, full screen on mobile) with a light uppercase "Fechar ×". The assistant first asks for name and WhatsApp in a small form (masked phone), sends that contact straight to Christal, then starts the conversation. Assistant messages sit on a thin greige rule, the visitor's on beige bubbles. WhatsApp stays a secondary link (inside the assistant, /orcamento/, footer). The fixed price bar appears only on package pages; landing pages may use a fixed CTA.

**Chips and notices.** Seals: white pills with hairline. Notice (`aviso`): oliva-claro box, 6px radius. Pending legal fields: terracotta-claro highlight.

**FAQ.** `details`/`summary` items: white, hairline, 6px radius, bold question, olive chevron that rotates on open.

**Footer.** Verde-escuro block, areia text, bege links, uppercase oliva-claro column heads in Lato, legal lines in greige under a faint divider.

## Do's and Don'ts

### Do:
- **Do** keep terracotta (#A14B2C) for prices, the buy CTA, focus rings and errors only.
- **Do** separate sections with the paper stack (fundo #FAFAF8, bege #F5F0EB, areia #E8DFD5, verde #4A5240) and 1px linha (#D9CFC4) borders.
- **Don't** put eyebrows or section numbers above headings. The `sec-num` block is only for real sequences, like the steps on the thank-you page.
- **Do** open the home with real project photos and a portfolio grid that links every photo to its project page.
- **Do** use the fine-line floor-plan SVG as the only decorative graphic, low opacity, bleeding off an edge.
- **Do** show price, deadline (business days) and revisions on every package card, prices in the display face with tabular numerals.
- **Do** keep touch targets at least 44–48px and the focus outline at 3px terracotta.
- **Do** use real project photography in 14px rounded frames with fixed aspect ratios.
- **Do** gate the arrival animation behind `prefers-reduced-motion: no-preference`, and never hide text or the LCP image behind an animation.

### Don't:
- **Don't** use Inter, Roboto or Arial anywhere.
- **Don't** add a second accent color or use terracotta for headings, icons or decoration.
- **Don't** add shadows to ordinary cards, sections or images; shadow is for the highlighted card, buy box, summary, hero photo and floating elements.
- **Don't** introduce radii other than 6px, 14px and pills.
- **Don't** use stock or AI-generated interiors in place of real 7arch projects.
- **Don't** use pill-shaped buttons; pills are for badges, seals and labels.
- **Don't** show a counter or number animating up from zero.
