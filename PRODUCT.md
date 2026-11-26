# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Two audiences, served equally (confirmed by the owner, 2026-11-25):

- **Recruiters and companies** evaluating Maximiliano Torrez for functional analyst, QA or product roles. They scan quickly, then go deep on experience and one or two projects.
- **Freelance clients** (retailers, businesses) who might hire him to integrate systems or turn an idea into a product. They look for proof he can take a problem to a working product.

## Product Purpose

A professional portfolio that shows how he thinks and solves problems, which a résumé cannot. Success: a visitor understands within seconds who he is (Business Solution Specialist / IT Functional Analyst), sees real evidence (work cases, personal products with screenshots, education), and has an obvious way to get in touch.

Concept line, already in the content: "No solamente analizo sistemas y procesos: identifico problemas, diseño soluciones y acompaño su transformación en productos tecnológicos funcionales."

## Positioning

A functional analyst who also builds: each personal project is documented the way he works professionally (problem, goal, solution, his role, flow, result, stack), with AI-assisted development under TDD declared honestly. The bridge between business analysis and working software is the claim.

## Operating Context

- Shared via LinkedIn (a launch post links to it) and sent directly to recruiters and clients.
- Read on phones (LinkedIn traffic) and desktops (recruiters).
- Content sections, in order: inicio, sobre mí, experiencia, formación, skills, stack, proyectos (laborales), personales, contacto.

## Capabilities and Constraints

Confirmed by the owner (2026-11-25), carried over from the current site:

- Bilingual: Spanish at `/`, English at `/en/`, each with its own URL, hreflang, canonical and JSON-LD Person.
- Static site generated at build time from data (`src/contenido/`), published by GitHub Pages from `/docs` at https://maxitorrez.github.io. No bundler; the only runtime library is `motion` (UMD copied to `docs/vendor/`).
- Must work without JavaScript; motion is progressive enhancement and respects reduced motion.
- Never invent experience, dates, certifications or metrics. Technologies are shown only when confirmed, with the level he declared.
- Work cases (at Movistar SA) carry no clients, endpoints, internal data or figures.
- Personal projects declare "AI-assisted development (Claude Code) with TDD".
- Automated tests (`node:test`) guard structure, SEO, accessibility and content honesty; they must keep passing.

## Brand Commitments

- Name: Maximiliano Torrez. Monogram `<MT/>`.
- The Ares mascot (a hoplite, `public/assets/ares.svg`) stays as his **personal mark**, adapted to whatever new visual style is chosen (owner decision, 2026-11-25). The previous Ares *theme* (warm dark, bronze and crimson, Cinzel titles) is being replaced: it is evidence, not a constraint.

## Evidence on Hand

- Experience: Business Solution Specialist / Functional Analyst at Movistar SA, February 2025 – present (`src/contenido/trayectoria.js`).
- Education: Analista Superior en Sistemas, Universidad de Palermo, completed, GPA 8.52; Leadership course (Udemy).
- Four work cases and six personal projects (`src/contenido/proyectos.js`); real screenshots for HADES, Margen360 (demo data) and Afinados in `public/assets/capturas/`; SVG marks for Ares and StorScrap.
- Contact: email, LinkedIn, GitHub (`src/contenido/perfil.js`).
- No testimonials, client logos, photos of him or metrics exist; do not fabricate them.

## Product Principles

1. Evidence over adjectives: every claim points to a project, a case or a credential.
2. Two depths: scannable in seconds, detailed for whoever digs in.
3. Honest by construction: what is not confirmed does not appear.
4. Serious where it is professional record (experience, education), more expressive where it is product work (projects).

## Accessibility & Inclusion

WCAG 2.2 AA as the target: text contrast, 44 px touch targets, one h1, alt text on every image (bilingual for screenshots), skip link, reduced-motion support.
