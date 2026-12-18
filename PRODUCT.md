# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary: people who just got the keys to a newly delivered apartment (apartamento recém-entregue pela construtora) in São Paulo, roughly 85–200 m² in the current portfolio, usually a couple or family. They arrive anxious and unsure where to start, and want a project that is ready for a contractor to price and build, without improvising.

Secondary, confirmed in the new-site brief:
- Buyers who own a São Paulo apartment but live elsewhere in Brazil or abroad and need a remote process (time zones, measurement done for them).
- Contractors (empreiteiras) who want to become execution partners.

## Product Purpose

7arch Arquitetura e Interiores is a São Paulo studio founded in 2017 and run by a couple, Christal and Rodrigo. It sells interior and/or architecture projects for new apartments, penthouses and houses, delivered complete and "pronto para executar", and can follow the construction if the client wants.

The site's jobs, in order:
1. Sell fixed-scope packages with published prices and online checkout (entry packages paid 100% upfront; full-apartment projects with a 30% deposit).
2. Capture qualified leads through a price calculator (project type + m²) and scheduled calls.
3. Rank in searches by building (empreendimento), neighborhood and "projeto de interiores apartamento novo".

Success: package purchases and booked calls from qualified visitors; checkout reachable in at most 3 clicks from home.

## Positioning

- Exclusive focus on newly delivered apartments: the studio knows developers' floor plans, memoriais and handover issues, and can talk about specific buildings and neighborhoods.
- Productized design: named packages with fixed scope, deliverables, deadlines in business days, and a set number of revisions, priced openly ("a partir de"), instead of a quote-only studio.
- No commission from contractors or suppliers; contractor referral is a service, not a kickback.
- A founding couple with international references from living abroad, serving SP in person and Brazil and abroad remotely.

## Operating Context

- Leads and conversations run largely through WhatsApp ((11) 93383-0735), plus Instagram (@7arch.arquitetura), email (contato@7arch.com.br) and a Formspree pre-briefing form.
- Process (new site): 5 stages with deadlines in business days; the page must separate what 7arch does from what the contractor does, and explain NBR 16280 (condominium renovation rules).
- After payment: a thank-you page with a briefing scheduling link and a form to send floor plan and photos.
- Before payment: a summary screen with scope, deadline, revisions, the 7-day cancellation policy (CDC) and acceptance of terms (Decreto 7.962/2013).

## Capabilities and Constraints

- Planned packages (slugs): diagnostico, ambiente, ape-completo-interiores, ape-completo-arquitetura, personalizacao, kit-condominio, ponte-execucao, acompanhamento-de-obra. All package data (m² bands, prices, deadlines, revisions) lives in one file, `data/pacotes.json`, that every page reads.
- **Prices are drafts, not confirmed.** The values in `data/pacotes.json` were drafted by the build session; do not present them as final until the founders approve them.
- **Never say whether 7arch executes the construction, either way.** Saying "we don't build" hurts the sale. Copy says the project is delivered "pronto para executar" (Christal's phrase) and that 7arch can follow the construction (Acompanhamento de obra) if the client wants. No "pronto para a empreiteira", no "passa para a empreiteira". The contract terms keep a neutral scope line (the contract covers the project; execution, when there is one, is contracted separately).
- **Positioning:** the main site is high-end and centered on "Solicitar orçamento" for custom projects, handled by the on-site assistant (`functions/api/orcamento.js` + `assets/js/orcamento.js`). The fixed-price packages (from R$ 590) stay reachable but discreet (footer, calculator, package pages) and will be pushed through landing pages.
- Checkout uses hosted payment links, no own backend; Pix with a 5% discount and card installments. **Gateway (Asaas, Mercado Pago or Stripe) and number of installments are undecided.**
- Static multi-page site hosted on GitHub Pages (https://brunotorres-netizen.github.io/7arch); domain 7arch.com.br referenced in the current site's metadata.
- Planned page map: home, /pacotes and one page per package, /calcular (3-step configurator), /como-funciona, /projetos and project pages, /empreendimentos/[slug], /de-fora (buyers living abroad), /empreiteiras, /sobre, /faq, /termos, /privacidade, /cancelamento, /obrigado. Neighborhood pages for Moema, Brooklin, Campo Belo, Jardins and Itaim.
- SEO and measurement: Schema.org ProfessionalService + Offer per package, FAQPage, BreadcrumbList; GA4 and Meta Pixel events view_pacote, calcular_inicio, calcular_fim, checkout_click, whatsapp_click, agendar_click.
- Acceptance: Lighthouse ≥ 95 for performance and accessibility on mobile; price and deadline legible on every card.
- Legal footer needs: razão social, CNPJ, address, responsible architect (Rodrigo) and his CAU number, the company's CAU PJ registration. **All values still to be supplied.**
- Terminology: "apto" (lowercase; never "apê" or "AP"), "apartamento recém-entregue", "pacote", "entregável", "empreiteira", "pré-briefing", "projeto executivo".

## Brand Commitments

- Name: 7arch / Seven Arch Arquitetura e Interiores. Logo at `images/logo.jpg`.
- Binding from the brief: keep the earthy palette with olive green; one warm accent (terracotta or soft plum) reserved for price and CTA. Fonts Kollektif (display) and Lato (text); Inter, Roboto and Arial are forbidden. Real project photography, fine-line floor-plan graphics, numbered sections (01, 02, 03). Mobile-first, discreet CSS animation.
- Voice: short texts in Brazilian Portuguese, second person, no jargon.
- Price always visible ("a partir de"); never show a counter at zero.

## Evidence on Hand

- Project photos: `images/projeto-1.png` to `projeto-8.png`, `apto-jm-3.png`, `apto-ns-2.png`, `apto-ns-3.png`, `hero.png`. Seven portfolio projects with neighborhood and m² (Moema 140, Jardins 120, Campo Belo 180, Jardim Europa 95, Vila Nova Conceição 110, Itaim Bibi 85, E+F 200).
- Before/after videos: `images/antes-depois-jm.mp4`, `images/antes-depois-ns.mp4`; room video `images/dorm-cesca.mp4`.
- One client video testimonial: `images/depoimento.mp4`. No written testimonials exist; do not invent any.
- Founders photos: `images/sobre.jpg`, `images/sobre-2.png`.
- Claims on the current site: founded 2017, 100+ projects delivered, 10,400+ m² renovated in São Paulo. The m² figure refers to the construction era.
- No press, awards or benchmark data on hand.

## Product Principles

1. Price and scope up front: a visitor should know what they get, how long it takes and what it costs before talking to anyone.
2. Honest boundaries: say clearly what 7arch does and what the contractor does; never imply 7arch builds.
3. Specific to the new apartment: speak to the moment of receiving the keys, the building and the neighborhood, not to generic decoration.
4. Real work as proof: show actual projects, before/after and the deliverable itself instead of claims.
5. Short paths to action: "Solicitar orçamento" (the on-site assistant) is always within reach, especially on mobile; WhatsApp and scheduling stay as secondary routes.

## Accessibility & Inclusion

WCAG AA contrast; Lighthouse accessibility ≥ 95 on mobile; respect reduced-motion preferences for reveals.
