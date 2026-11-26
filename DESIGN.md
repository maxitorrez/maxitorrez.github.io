---
name: Maximiliano Torrez — Portfolio
description: "Lo que entra, no se pierde": a bilingual record hall lit by a single blue flame.
colors:
  obsidian: "#080808"
  ink: "#ffffff"
  hades-flame: "#2a9dff"
  wrath-red: "#ff1717"
  ink-soft: "rgb(255 255 255 / .72)"
  ink-faint: "rgb(255 255 255 / .56)"
  flame-rule: "rgb(42 157 255 / .22)"
  flame-rule-strong: "rgb(42 157 255 / .5)"
  flame-veil: "rgb(42 157 255 / .06)"
typography:
  display:
    fontFamily: "Archivo, Commissioner, system-ui, sans-serif"
    fontSize: "clamp(44px, 7.4vw, 96px)"
    fontWeight: 600
    lineHeight: 0.98
    letterSpacing: "-0.03em"
    fontVariation: "'wdth' 112"
  headline:
    fontFamily: "Archivo, Commissioner, system-ui, sans-serif"
    fontSize: "clamp(28px, 4vw, 44px)"
    fontWeight: 600
    lineHeight: 1.1
    letterSpacing: "-0.01em"
    fontVariation: "'wdth' 112"
  title:
    fontFamily: "Archivo, Commissioner, system-ui, sans-serif"
    fontSize: "clamp(24px, 3vw, 34px)"
    fontWeight: 600
    lineHeight: 1.1
    letterSpacing: "-0.01em"
    fontVariation: "'wdth' 112"
  title-sm:
    fontFamily: "Archivo, Commissioner, system-ui, sans-serif"
    fontSize: "18px"
    fontWeight: 600
    lineHeight: 1.25
    fontVariation: "'wdth' 112"
  lead:
    fontFamily: "Commissioner, system-ui, sans-serif"
    fontSize: "clamp(18px, 2vw, 21px)"
    fontWeight: 400
    lineHeight: 1.55
  body:
    fontFamily: "Commissioner, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Commissioner, system-ui, sans-serif"
    fontSize: "13.5px"
    fontWeight: 600
    lineHeight: 1.4
  data:
    fontFamily: "JetBrains Mono, ui-monospace, monospace"
    fontSize: "12px"
    fontWeight: 500
    lineHeight: 1.4
rounded:
  none: "0px"
  dot: "50%"
spacing:
  gutter: "clamp(16px, 5vw, 56px)"
  section: "clamp(72px, 10vw, 128px)"
  column-gap: "clamp(24px, 4vw, 56px)"
  record-top: "24px"
  hud-padding: "28px clamp(18px, 3vw, 32px)"
  chip-gap: "8px"
components:
  button-primary:
    backgroundColor: "{colors.hades-flame}"
    textColor: "{colors.obsidian}"
    rounded: "{rounded.none}"
    padding: "0 22px"
    height: "48px"
  button-primary-hover:
    backgroundColor: "{colors.wrath-red}"
    textColor: "{colors.obsidian}"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "0 22px"
    height: "48px"
  button-secondary-hover:
    backgroundColor: "{colors.flame-veil}"
  chip:
    backgroundColor: "transparent"
    textColor: "{colors.ink-soft}"
    rounded: "{rounded.none}"
    padding: "5px 11px"
  chip-soft:
    backgroundColor: "{colors.flame-veil}"
    textColor: "{colors.ink-soft}"
    rounded: "{rounded.none}"
    padding: "5px 11px"
  badge:
    backgroundColor: "transparent"
    textColor: "{colors.ink-soft}"
    typography: "{typography.data}"
    rounded: "{rounded.none}"
    padding: "5px 10px"
  nav-link:
    textColor: "{colors.ink-soft}"
    padding: "0 8px"
    height: "44px"
  nav-lang:
    textColor: "{colors.hades-flame}"
    typography: "{typography.data}"
    rounded: "{rounded.none}"
    padding: "0 12px"
    height: "44px"
    width: "44px"
  menu-toggle:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "0 14px"
    height: "44px"
  menu-toggle-open:
    textColor: "{colors.hades-flame}"
  menu-panel:
    rounded: "{rounded.none}"
    padding: "8px"
    width: "220px"
  hud-record:
    rounded: "{rounded.none}"
    padding: "{spacing.hud-padding}"
  figcaption:
    textColor: "{colors.ink-faint}"
    typography: "{typography.label}"
    padding: "8px 12px"
  core:
    width: "620px"
  live-dot:
    backgroundColor: "{colors.wrath-red}"
    rounded: "{rounded.dot}"
    size: "8px"
---

# Design System: Maximiliano Torrez — Portfolio

## Overview

**Creative North Star: "The Record Hall"**

The portfolio is Hades' hall of records: nothing that enters is lost, and everything is kept in the dark and lit by one cold blue flame. The ground is obsidian, the ink is white, and the only light in the room is HADES blue. It glows low behind the hero, rises from the platform under the neural core, and runs along the hairlines that mark each record. Depth comes from light falling off into darkness, never from raised surfaces.

The system is professional and modern, built for scanning. A wide, tight display face carries names and section heads. A plain humanist sans carries the reading. A monospace appears only where the content is data: dates, statuses, levels, step numbers, the language code. Most content sits in open records separated by blue hairlines and generous air. The pieces that hold evidence (the experience record and the project screenshots) are framed as holographic HUD panels: blue corner brackets and faint scanlines, like the panels of HADES itself. Red is rare on purpose. It marks what is live (the current job) and Hades' wrath when the cursor rests on the primary action.

The one living object is the HADES neural core in the hero: a particle sphere with a network, a white centre and orbital rings, drawn on a canvas, tilting toward the pointer and turning slowly. Everything else moves by emergence: things arrive out of fog into focus (opacity with an 8px blur resolving to sharp, a short rise, an exponential ease-out) and never bounce. Everything works without JavaScript and stands still under reduced motion. The previous warm "Ares" theme (bronze, crimson, Cinzel) is retired. Only the Ares hoplite survives, as a single-ink blue silhouette emblem.

**Key Characteristics:**
- Four colors only (obsidian, white, HADES blue, wrath red); every other tone is one of them at an alpha.
- One light source: blue glows, low and far, never a second hue.
- Hairline records instead of cards; square corners on every piece of UI.
- Holographic HUD frames (corner brackets and scanlines) for evidence: the experience record and project screenshots.
- One living object, the HADES neural core; emergence from blur for everything else; reduced motion fully respected.

## Colors

A near-monochrome night palette with one cold light and one hot warning.

### Primary
- **HADES Flame** (hades-flame): the only light. Primary action fill, links, focus ring, reading-progress bar, text selection, the role line under the name, project field labels, the flow step numbers, the period of a job, finished/in-use status badges, the checklist dash, line icons, the emblem, the HUD corner brackets, the `// ` prefix on section titles, the open menu toggle, and the core's particles and rings. Also the source of every glow and hairline tone below.

### Secondary
- **Wrath Red** (wrath-red): live state and wrath only. The 8px dot beside the current job's period, and the primary button's hover/focus fill. Nothing else.

### Neutral
- **Obsidian** (obsidian): page ground, the text color on blue and red fills, the background behind screenshots, and the menu panel (at 97%).
- **White Ink** (ink): headings, the about lead, flow steps, the menu toggle label, and the core's white centre and network nodes.
- **Soft Ink** (ink-soft, white at 72%): running text, list items, nav and menu links, chips.
- **Faint Ink** (ink-faint, white at 56%): metadata such as the positioning line, categories, figcaptions, statuses, footer.
- **Flame Rule** (flame-rule, blue at 22%): the default hairline: record tops, the experience HUD panel's border, the screenshot frame and caption divider, menu link separators, chip and badge borders, header bottom.
- **Strong Flame Rule** (flame-rule-strong, blue at 50%): emphatic hairlines such as section-title top rules, project tops, secondary-button borders, the language switch, the menu toggle and panel borders, and the CSS fallback core's ring.
- **Flame Veil** (flame-veil, blue at 6%): the faintest wash, used for secondary hover and soft chips.

### Named Rules
**The One Light Rule.** Blue is the only light source. Glows and washes are gradients of HADES blue fading to transparent, from the 3.5% scanlines to the 28% platform under the core; a darker or lighter tone is always one of the four colors at an alpha, never a new hue.

**The Live Red Rule.** Red marks only what is live (the current job) and the primary action's hover. It is never decorative, never a heading, never a second accent.

## Typography

**Display Font:** Archivo at width 112%, weights 500 and 600 (with Commissioner, system-ui)
**Body Font:** Commissioner 400/500/600 (with system-ui)
**Label/Mono Font:** JetBrains Mono 500 (with ui-monospace), for data only

**Character:** a wide, confident grotesque for the names of things against a quiet, legible humanist sans for reading. The mono is a clerk's hand, used to stamp dates and statuses onto the record.

### Hierarchy
- **Display** (600, clamp(44px, 7.4vw, 96px), 0.98, -0.03em, balanced wrap): the name in the hero only.
- **Headline** (600, clamp(28px, 4vw, 44px), 1.1, -0.01em, max 18ch): section titles, each standing on a strong blue hairline with 18px above, opened by an inline `// ` in blue mono at 0.45em.
- **Title** (600, clamp(24px, 3vw, 34px), 1.1): project names. Job roles use clamp(20px, 2.2vw, 26px); education, skill and stack groups use 18–20px; the contact line uses 500 at clamp(22px, 3vw, 32px).
- **Lead** (400, clamp(18px, 2vw, 21px), 1.55, max 34em): the hero concept line; the about lead uses the same size at 1.5 in white ink.
- **Body** (400, 16px, 1.6): reading text; long-form paragraphs and field bodies capped at 62ch, at 15.5–16px in soft ink.
- **Label** (600, 13.5px, sentence case): field labels in blue, sub-headings in faint ink, institution names at 14px, screenshot figcaptions at 13px in faint ink, the menu toggle at 14px.
- **Data** (JetBrains Mono 500, 12–13px): periods, statuses, levels, flow numbers, the language switch, the section-title prefix.

### Named Rules
**The Data-Only Mono Rule.** JetBrains Mono appears only on data: dates, statuses, levels, counters, the language code, and the `// ` section marker. Never on heading text, labels, captions or prose.

**The Wide Display Rule.** Every Archivo heading is set at width 112%, weight 500 or 600. No other display face; no uppercase tracking for labels.

## Layout

A single centered column at max 1200px, with a fluid side gutter of clamp(16px, 5vw, 56px). Sections open with clamp(72px, 10vw, 128px) of air above and are titled on a hairline. Grids use auto-fit with minmax(min(100%, 240–320px), 1fr) tracks, with row gaps around 32px and column gaps of clamp(24px, 4vw, 56px). Project field lists run in two columns, with the last three fields (flow, result, technologies) spanning the full width.

The hero fills the first viewport (min-height calc(100svh - 53px)) as two columns, 1.05fr and 1fr. Identity sits on the left (name, role, concept, two actions, positioning line) and the HADES neural core on the right: a square stage up to 620px wide, centred in its column. At 900px and below, the hero, job body and project fields collapse to one column, the core caps at 420px, and the header's section links give way to a Menu toggle that opens a panel of the same links; the language switch stays beside it. The sticky header is 44px-target links on a 90% obsidian bar with a blue hairline beneath. Every interactive target is at least 44px tall, and the language switch is at least 44×44px.

## Elevation & Depth

The system has no shadows. Depth is light. A large radial blue glow (900×520px at 78% 4%, 11%) sits behind the page top. The core carries its own light: a radial glow (16% at the centre, fading out at 1.6 times the sphere's radius) behind the particles, and an elliptical platform glow (28%) beneath it. HUD panels add a top wash (blue 5% to transparent at 60%) and scanlines (1px of blue at 3.5% every 3px). Surfaces are never raised; they are lit or left dark.

### Named Rules
**The No-Shadow Rule.** No box-shadow anywhere. If something needs to stand out, give it light (a blue glow or a stronger hairline), never lift.

## Shapes

Every piece of UI has square corners (0px). Borders are 1px hairlines in blue at 22% or 50%. The focus ring is a 2px blue outline at a 3px offset. Bullets are 7×1px blue dashes. The flow is a wrapping row of numbered steps (8px row gap, 28px column gap), each prefixed by its mono number in blue, with no connectors, so a wrapped row never starts or ends on a loose line. HUD corner brackets are 16px arms of 1px blue at the four corners, set 6px outside the frame. Round forms belong to two things only: the 8px live dot, and the core's own geometry (the sphere, its orbital rings and the elliptical platform). The emblem is the Ares hoplite in one ink of HADES blue.

## Components

### Buttons
Square, firm, and quiet until touched.
- **Shape:** square (0px), 48px tall, 22px side padding, weight 600.
- **Primary:** HADES blue fill and border, obsidian text. Used for the main action (projects in the hero, email in contact).
- **Hover / Focus:** the primary's fill and border turn wrath red over a slower 0.6s (Hades' wrath). Secondaries move their border to full blue and take the flame veil over 0.3s. The focus ring is the global 2px blue outline.
- **Secondary:** transparent, white text, strong flame rule border.

### Chips
- **Style:** square, 1px flame rule border, soft ink text at 14px, 5px 11px padding, 8px gap.
- **State:** a soft variant drops the border for the flame veil fill. Chips are static tags, not filters.

### Cards / Containers (records)
- **Corner Style:** none.
- **Background:** the page ground; open records have no fill.
- **Shadow Strategy:** none (see Elevation & Depth).
- **Border:** a 1px flame rule along the top only; projects use the strong rule.
- **Internal Padding:** 24px above the content, none at the sides.

### HUD panel (holographic frame)
The frame for evidence. Blue corner brackets sit 6px outside the element and faint scanlines run across it; both ignore the pointer.
- **Experience record:** a full 1px flame rule border, the top wash, and 28px by clamp(18px, 3vw, 32px) of padding.
- **Project screenshot:** a 1px flame rule frame on obsidian. The image fills the frame. A figcaption sits beneath on a flame rule divider, in Commissioner 600 at 13px in faint ink with 8px 12px padding.

### Status badges
Mono at 12px, square, 1px flame rule, 5px 10px padding. Finished and in-use read in blue on the strong rule. Prototype and in-development read in white on a white 30% border. Badges for work cases set their label in Commissioner 600 at 12.5px.

### Navigation
The brand is the blue emblem (22×26px) plus the `<MT/>` monogram in Archivo 600 at 18px, with the angle brackets in blue at 500. Nav links are Commissioner 500 at 16px in soft ink, turning white on hover over 0.25s. The language switch is a mono code (12.5px) in blue inside a strong-rule box at least 44×44px, with the border going full blue on hover. A 2px blue reading-progress bar runs along the very top, driven by scroll.

**Mobile (900px and below):** a native disclosure that works without JS. The toggle is a square, 44px-tall "Menú / Menu" label in Commissioner 600 at 14px, white, on a strong-rule border. When open, its border and text turn blue. The panel opens 8px below, right-aligned, at least 220px wide, with 8px padding, 97% obsidian and a strong-rule border. It holds the section links as 44px rows separated by flame rules. Choosing a link closes the panel.

### The HADES Neural Core (signature)
The hero's right column: a square stage (max 620px, 420px at 900px and below) holding a 2D canvas.
- **Form:** a shell of blue particles (2600, or 1400 on small screens), network nodes in white, links in blue, a flickering white centre, and four orbital rings (three dashed, one solid). Particles nearer the viewer read brighter and larger.
- **Motion:** it tilts toward the pointer with damped follow (6% of the gap per frame), spins at 0.12 rad/s, and each ring turns at its own speed. It pauses while off-screen.
- **Light:** the canvas draws its own radial glow, and the elliptical platform glow sits beneath the stage.
- **Fallbacks:** without JS, a CSS core stands in: a strong-rule circle with a white-to-blue radial heart and three tilted rings, two dashed. Under reduced motion, the canvas draws one still frame and redraws it on resize.
- **Pointer:** the cursor over the core is a crosshair.

### Experience period
A mono period in blue. The current job is prefixed by the 8px wrath-red live dot, one of only two places red appears.

## Do's and Don'ts

### Do:
- **Do** derive every tone from the four colors at an alpha (white 72%/56% for ink, blue 22%/50%/6% for rules and veils).
- **Do** separate content with 1px blue hairlines and air; let records stand open on the obsidian ground.
- **Do** frame evidence (the experience record, project screenshots) as a HUD panel: 16px blue corner brackets and 3.5% scanlines, never a fill.
- **Do** set every display heading in Archivo at width 112%, weight 500 or 600.
- **Do** keep JetBrains Mono for data: dates, statuses, levels, counters, the language code, the `// ` marker.
- **Do** bring content in by emergence: opacity 0 to 1, blur 8px to 0, a 12px rise, 0.7s on cubic-bezier(.16, 1, .3, 1), staggered 0.07s in reading order. Under reduced motion, nothing moves.
- **Do** pause continuous motion off-screen and give it a still frame under reduced motion and a CSS stand-in without JS, as the core does.
- **Do** keep every touch target at 44px or taller and the 2px blue focus ring visible.

### Don't:
- **Don't** introduce a new hue, a gradient between hues, or a warm tone; the bronze-and-crimson Ares theme is retired.
- **Don't** use red for anything but the live state and the primary action's hover.
- **Don't** box content in filled, rounded or shadowed cards; the HUD panel is a lit frame, not a filled card.
- **Don't** add box-shadows or rounded corners to UI; round forms belong only to the live dot and the core's geometry.
- **Don't** use mono for heading text, labels or captions, or a second display face.
- **Don't** add uppercase tracked kickers above headings; section titles stand alone on their hairline, opened only by the inline `// `.
