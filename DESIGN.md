---
name: itrium.id
description: Graphite, with pink running through it. The front page of an Indonesian software studio.
colors:
  graphite: '#2b2b2b'
  graphite-surface: '#343434'
  graphite-border: '#474747'
  graphite-raised: '#3d3d3d'
  graphite-raised-border: '#4f4f4f'
  off-white: '#f2f2f2'
  muted-gray-on-dark: '#aaaaaa'
  pastel-pink: '#febfca'
  paper: '#fafafa'
  paper-surface: '#ffffff'
  paper-elevated: '#f1f1f1'
  paper-border: '#e4e4e4'
  muted-gray-on-light: '#6b6b6b'
  control-edge-on-dark: '#8a8a8a'
  control-edge-on-light: '#767676'
  deep-rose: '#c46475'
  rose-text: '#a84d60'
  code-rose-on-dark: '#f58c9d'
  code-rose-on-light: '#b03a4f'
typography:
  display:
    fontFamily: "'Plus Jakarta Sans Variable', ui-sans-serif, system-ui, sans-serif"
    fontSize: '4.5rem'
    fontWeight: 700
    lineHeight: 1
    letterSpacing: '-0.025em'
  headline:
    fontFamily: "'Plus Jakarta Sans Variable', ui-sans-serif, system-ui, sans-serif"
    fontSize: '2.25rem'
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: '-0.025em'
  index-title:
    fontFamily: "'Plus Jakarta Sans Variable', ui-sans-serif, system-ui, sans-serif"
    fontSize: '2.25rem'
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: '-0.025em'
  tagline:
    fontFamily: "'Plus Jakarta Sans Variable', ui-sans-serif, system-ui, sans-serif"
    fontSize: '1.875rem'
    fontWeight: 500
    lineHeight: 1.375
  subheading:
    fontFamily: "'Plus Jakarta Sans Variable', ui-sans-serif, system-ui, sans-serif"
    fontSize: '1.5rem'
    fontWeight: 600
    lineHeight: 1.33
    letterSpacing: '-0.025em'
  title:
    fontFamily: "'Plus Jakarta Sans Variable', ui-sans-serif, system-ui, sans-serif"
    fontSize: '1.125rem'
    fontWeight: 600
    lineHeight: 1.55
  lead:
    fontFamily: "'Plus Jakarta Sans Variable', ui-sans-serif, system-ui, sans-serif"
    fontSize: '1.125rem'
    fontWeight: 400
    lineHeight: 1.625
  body:
    fontFamily: "'Plus Jakarta Sans Variable', ui-sans-serif, system-ui, sans-serif"
    fontSize: '1rem'
    fontWeight: 400
    lineHeight: 1.625
  button:
    fontFamily: "'Plus Jakarta Sans Variable', ui-sans-serif, system-ui, sans-serif"
    fontSize: '0.875rem'
    fontWeight: 600
    lineHeight: 1.43
  small:
    fontFamily: "'Plus Jakarta Sans Variable', ui-sans-serif, system-ui, sans-serif"
    fontSize: '0.875rem'
    fontWeight: 400
    lineHeight: 1.43
  verdict:
    fontFamily: "'Plus Jakarta Sans Variable', ui-sans-serif, system-ui, sans-serif"
    fontSize: '2.25rem'
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: '-0.025em'
  figure:
    fontFamily: "'Plus Jakarta Sans Variable', ui-sans-serif, system-ui, sans-serif"
    fontSize: '1rem'
    fontWeight: 700
    lineHeight: 1.625
    fontFeature: "'tnum'"
  figure-total:
    fontFamily: "'Plus Jakarta Sans Variable', ui-sans-serif, system-ui, sans-serif"
    fontSize: '1.5rem'
    fontWeight: 700
    lineHeight: 1.33
    fontFeature: "'tnum'"
rounded:
  focus: '4px'
  sm: '0.5rem'
  md: '0.75rem'
  lg: '1rem'
  xl: '1.5rem'
  full: '9999px'
spacing:
  gutter-panel: '0.75rem'
  gutter-phone: '1.25rem'
  gutter-wide: '2rem'
  card: '1.5rem'
  card-feature: '2.5rem'
  section: '5rem'
  touch-target: '2.75rem'
  content-width: '64rem'
  panel-width: '72rem'
components:
  button-primary:
    backgroundColor: '{colors.pastel-pink}'
    textColor: '{colors.graphite}'
    rounded: '{rounded.full}'
    padding: '0.75rem 1.5rem'
    typography: '{typography.button}'
  button-secondary:
    backgroundColor: 'transparent'
    textColor: '{colors.off-white}'
    rounded: '{rounded.full}'
    padding: '0.75rem 1.5rem'
  button-secondary-hover:
    backgroundColor: '{colors.graphite-surface}'
  card:
    backgroundColor: '{colors.paper-surface}'
    rounded: '{rounded.lg}'
    padding: '{spacing.card}'
  card-dark:
    backgroundColor: '{colors.graphite-surface}'
    rounded: '{rounded.lg}'
    padding: '{spacing.card}'
  work-card:
    backgroundColor: '{colors.paper-surface}'
    rounded: '{rounded.xl}'
    padding: '{spacing.card-feature}'
  graphite-panel:
    backgroundColor: '{colors.graphite-surface}'
    textColor: '{colors.off-white}'
    rounded: '{rounded.xl}'
    width: '{spacing.panel-width}'
  index-row:
    rounded: '{rounded.md}'
    padding: '1.5rem 0.75rem'
    typography: '{typography.index-title}'
  index-row-hover:
    backgroundColor: '{colors.graphite-raised}'
  chip-fact:
    textColor: '{colors.graphite}'
    rounded: '{rounded.full}'
    padding: '0.25rem 0.75rem'
  mark-tile:
    backgroundColor: '{colors.pastel-pink}'
    rounded: '{rounded.sm}'
    size: '3rem'
  skip-link:
    backgroundColor: '{colors.pastel-pink}'
    textColor: '{colors.graphite}'
    rounded: '{rounded.sm}'
    padding: '0.5rem 1rem'
  address-field:
    backgroundColor: '{colors.paper-surface}'
    rounded: '{rounded.full}'
    padding: '0 1.25rem'
    height: '3rem'
    typography: '{typography.body}'
  receipt-card:
    backgroundColor: '{colors.paper-surface}'
    rounded: '{rounded.lg}'
    padding: '1.75rem'
  receipt-line-figure:
    typography: '{typography.figure}'
  receipt-total:
    typography: '{typography.figure-total}'
  segmented-tab:
    rounded: '{rounded.full}'
    padding: '0 1rem'
    height: '2.25rem'
    typography: '{typography.button}'
  segmented-tab-selected:
    backgroundColor: '{colors.graphite}'
    textColor: '{colors.paper}'
  ledger-row:
    padding: '1rem 0'
    typography: '{typography.body}'
  ledger-price:
    typography: '{typography.figure}'
  ledger-row-link:
    textColor: '{colors.rose-text}'
    typography: '{typography.small}'
    height: '{spacing.touch-target}'
  work-column:
    backgroundColor: '{colors.paper-elevated}'
    textColor: '{colors.graphite}'
    rounded: '{rounded.xl}'
    padding: '{spacing.card-feature}'
  work-column-dark:
    backgroundColor: '{colors.graphite-surface}'
    textColor: '{colors.off-white}'
  screenshot-fanned:
    rounded: '{rounded.md}'
---

# Design System: itrium.id

<!-- impeccable:design-map -->

Name: itrium.id
Colors: primary: pastel-pink #febfca; neutral: graphite #2b2b2b; primary: deep-rose #c46475; primary: rose-text #a84d60; neutral: graphite-surface #343434; neutral: graphite-border #474747 (+13 more in the sidecar)
Fonts: Plus Jakarta Sans Variable (display, headline, index-title, tagline, subheading, title, lead, body, button, small, verdict, figure, figure-total)
Spacing: gutter-panel 0.75rem, gutter-phone 1.25rem, gutter-wide 2rem, card 1.5rem, card-feature 2.5rem, section 5rem, touch-target 2.75rem, content-width 64rem, panel-width 72rem
Radius: focus 4px, sm 0.5rem, md 0.75rem, lg 1rem, xl 1.5rem, full 9999px
North Star: "The Rhodonite Specimen"
Rules:

- The Vein Rule. Pink marks something: a link, the main action, focus, a name, or the way
- The Graphite Text Rule. Text on pink is graphite, never white.
- The Every-Surface Rule. Contrast is checked on every surface text sits on, raised cards and
- The Two Borders Rule. `--border` is for lines nothing depends on: card edges, dividers,
- The One Typeface Rule. Plus Jakarta Sans does everything.
- The No Kicker Rule. A heading is the first thing in its block.
- The Slab Rule. Every page closes with a panel, and every page but /services opens with one.
- The Ledger Rule. /services opens on its price list, not a panel: the ledger on the left from the 5xl edge, the work column's panel beside it to the 6xl edge.
- The Fanned Pair Rule. A work entry shows two screenshots fanned: the wider behind at top left, the narrower in front at bottom right.
- The One Line Rule. Text is as short as the job allows.
- The Only Screenshots Cast Shadows Rule. Cards, buttons, rows and panels never get a drop shadow.
- The Problem Rose Rule. Code rose colors only a count or score that marks a problem: a score
- The One Figure Rule. A headline emphasizes one figure at most, the one its sentence leans on,
- The Tabular Figures Rule. A number that lines up with others is bold, tabular and
- The Streamed Page Rule. A page that waits on work still runs no script. It answers with one
  Elevation:
- Screenshot: 0 25px 50px -12px (the only shadow; front of a fanned pair at 0.3, behind at 0.25)
  Don't:
- Don't use pink as decoration: no pink backgrounds or borders that don't mark something.
- Don't light pictures from behind with a glow or radial gradient; screenshots sit on the
- Don't put a small uppercase label, eyebrow or kicker above a heading.
- Don't type arrows or chevrons as characters.
- Don't use `#000000` or a pure black and white palette.
- Don't put white text on pink, or pastel pink text or lines on a light background.
- Don't add gradient text, stock 3D shapes, logo walls, "trusted by" strips, invented
- Don't write a paragraph where one line will do.
- Don't add autoplaying full-bleed media, scroll-jacking, or type sized to show off.
- Don't give cards, buttons, rows or panels drop shadows.
- Don't add a second typeface, inline styles, `data:` URLs, scripts, or anything loaded from
- Don't fill an emphasized figure with pink or set it in pink; underline it.
- Don't show scores as gauges or in traffic-light colors. Code rose marks a problem figure,
- Don't make a check's own button pink beside a result; the result's main action is.
  Map: node_modules/@itrium/palettes/dist/palettes.css
  Map: src/app.css
  Map: .handbook/itrium/brand.md
  Map: src/lib/styles.ts
  Map: src/lib/Arrow.svelte
  Map: src/lib/
  Map: src/lib/Downloads.svelte
  Map: src/lib/check/
  Map: src/routes/services/+page.svelte
  Full: .impeccable/design-full.md (read a section when you need its detail)
  Newer here: where design-full.md disagrees with this file or the sidecar, these win. As of 2026-12-08: /services opens on the ledger beside the work column, not a panel; the price list's "from" sits inline; the header has three links (Services, Free stuff, Contact), all shown on phones; /work redirects to /services#built.
