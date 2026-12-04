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
---

# Design System: itrium.id

## Overview

**Creative North Star: "The Rhodonite Specimen"**

The site is a polished slice of the mineral it takes its palette from: a graphite matrix with
pink veins running through it. Graphite is the body of the stone. It's the panels that open and
close every page, the dark theme, and the text in the light one. Pink is the vein, and a vein
runs through the stone for a reason: it marks what a visitor should find, such as a link, the
main action, focus, a name, or the arrow that says a row goes somewhere. Everything else stays in
the grays, because the gray is the message: very little in software is one size fits all, and
the honest answer usually starts with "it depends".

It reads like a specimen on a bench, and like a letter left on it. The home page opens with a
short signed note from the studio inside the panel, with real screenshots tucked behind
it like enclosures, and an index of what the studio does underneath: four rows, each a door with
a picture, a big title, one line and a drawn arrow. The real work does the persuading: client
sites, applications and a game, shown as screenshots in their own themes. Text is kept light:
one line where a paragraph used to be. The density is calm, with generous section spacing and a
content column of about 64rem; the panels are a little wider, so they feel like slabs the content
sits in. Components are soft and tactile: fully rounded buttons, cards with gently curved corners
that lift and take a pink edge when a pointer touches them. Nothing performs for its own sake.

The system refuses five things. It isn't a generic SaaS landing page: no gradient text, stock 3D
shapes, logo walls, "trusted by" strips, invented metrics, icon-card rows or values grids. It
isn't an agency showreel: no autoplaying full-bleed media, no scroll-jacking, no type sized to
show off. It's never pure black and white. Pink is never decoration. And no heading wears a small
label above it.

**Key Characteristics:**

- Panels (`.band`) open and close every page, a step off the page in either theme: graphite
  surface in dark, paper elevated in light.
- One accent, pastel pink, with a deep rose for text and a separate one for lines on light
  backgrounds.
- Light and dark follow the visitor's system. There's no toggle, because there's no script.
- Section headings are real headings in sentence case, never small uppercase labels.
- Real screenshots are the imagery. They're the only things that cast shadows.
- One drawn arrow, everywhere a link points onward.
- Motion is CSS only: page cross-fades, sections rising into place, 4 px moves on hover, and one
  authored loop on the site checker's wait screen. All of it is off when a visitor asks for
  reduced motion.
- No JavaScript, no inline styles, no `data:` URLs, nothing from another domain. Even the site
  checker runs without a script: its form posts, the result streams in as HTML, and CSS decides
  what shows.

## Colors

Rhodonite: graphite and grays, with one pink and its two light-background deepenings. The tokens
come from `@itrium/palettes` (`node_modules/@itrium/palettes/dist/palettes.css`, imported at the
top of `src/app.css`) as `--bg`, `--surface`, `--border`, `--text`, `--muted`, `--accent`,
`--on-accent`, `--accent-edge`, `--elevated` and `--focus`; `src/app.css` adds only
`--control-border`, `--accent-text` and the code colors. Each one swaps values between the dark
default and `prefers-color-scheme: light`. The binding rules come from the handbook's
`.handbook/itrium/brand.md`. This section describes how the site applies them.

### Primary

- **Pastel pink** (`pastel-pink`): the accent, as a fill in both themes. It's the primary
  button, the tile behind the studio mark, the selection highlight and the skip link, and the 25%
  tint behind the work card's screenshots in the light theme. On graphite it's also the text color
  for the studio's name in the greeting, links, arrows and bylines, and the focus outline.
- **Deep rose** (`deep-rose`): pink as a line on light backgrounds (`--accent-edge`). Hover
  borders on cards, link underlines, the outline of fact chips, and the short rule before the
  letter's signature. It reaches 3:1 on white where pastel pink is 1.5:1.
- **Rose text** (`rose-text`): pink as text on light backgrounds (`--accent-text`). A link's hover
  color, the client byline, "See more" and card action lines, and the arrows beside them. 4.8:1 on
  off-white, 5.2:1 on the light page and 5.4:1 on white cards: level AA, with little headroom, so
  never put it on a pink tint.

### Neutral

- **Graphite** (`graphite`): the dark theme's page, the light theme's text, and the text on pink,
  always.
- **Graphite surface** (`graphite-surface`) and **graphite border** (`graphite-border`): cards and
  their edges on graphite. Inside a panel in the dark theme, the panel steps up to graphite
  surface so it stays visible against the page. Its cards and rows, and an index row's hover
  fill, then step up to **graphite raised** (`graphite-raised`) with **graphite raised border**
  (`graphite-raised-border`).
- **Off-white** (`off-white`): text on graphite.
- **Muted gray on dark** (`muted-gray-on-dark`) and **muted gray on light** (`muted-gray-on-light`):
  secondary text: introductions, the letter's note and signature, index notes, card bodies,
  platform lines and the navigation. The lighter one is 4.6:1 on graphite raised, the darkest
  surface it sits on.
- **Control edge on dark** (`control-edge-on-dark`) and **control edge on light**
  (`control-edge-on-light`): the border of a secondary button (`--control-border`), which people
  have to see to find it. It reaches 3:1 against the page, a card and a panel, where the
  softer border colors are about 1.5:1.
- **Paper** (`paper`), **paper surface** (`paper-surface`) and **paper border** (`paper-border`):
  the light theme's page, cards and dividers.
- **Paper elevated** (`paper-elevated`, `--elevated`): the panels in the light theme, from
  `@itrium/palettes`. A step down from paper, where everything a panel holds still passes: text
  12.5:1, muted 4.7:1, rose text 4.8:1, the deep rose line 3.4:1, the control edge 4.0:1.

The code colors (`--code-*` in `src/app.css`) exist for the editor sample on `/rhodonite`. They
mirror `@itrium/palettes` and don't belong anywhere else, with one exception: **code rose**
(`code-rose-on-dark`, `code-rose-on-light`, `--code-rose`) is the site checker's problem color,
for a count or score that marks something wrong. It sits on the page, not on a panel or a pink
tint.

### Named Rules

**The Vein Rule.** Pink marks something: a link, the main action, focus, a name, or the way
onward. If you can't say what a pink element marks, it should be gray.

**The Graphite Text Rule.** Text on pink is graphite, never white. On light backgrounds, pink text
is rose text and pink lines are deep rose. Pastel pink is never text or a line there.

**The Every-Surface Rule.** Contrast is checked on every surface text sits on, raised cards and
rows inside a panel included, not only the page background. Body text needs 4.5:1, and focus
outlines and lines that show a state need 3:1.

**The Two Borders Rule.** `--border` is for lines nothing depends on: card edges, dividers,
hairlines around screenshots. A button someone has to find gets `--control-border`.

**The Problem Rose Rule.** Code rose colors only a count or score that marks a problem: a score
under 50, the number of places some people can't use. Everything else in a result stays in text
and muted gray, and the verdict says the problem in words too. No green, no amber, no gauges, no
traffic lights.

## Typography

**Display Font:** Plus Jakarta Sans Variable (with `ui-sans-serif, system-ui, sans-serif`)
**Body Font:** Plus Jakarta Sans Variable, the same file

**Character:** one variable typeface, from the Indonesian foundry Tokotype, carries every role.
Hierarchy comes from weight and size alone: bold, tightly tracked headings in sentence case and
regular body text with relaxed leading. Nothing is set in uppercase. It's served from the site
itself, and the Latin file is preloaded so the headings don't move when it arrives.

### Hierarchy

- **Display** (`display`): every page's title in its panel, the home page's greeting
  included, 3rem on phones and the token size from 640 px, balanced. In the greeting, the studio's
  name is pink.
- **Headline** (`headline`): section headings (`sectionHeading` in `src/lib/styles.ts`), the work
  card's tagline and closing-panel headings, 1.875rem on phones. The home page's contact heading
  steps up to 3rem on wide screens.
- **Index title** (`index-title`): an index row's title, 1.25rem on phones, 1.875rem from 640 px
  and the token size from 1024 px. The 404 page's destinations use the same bold, tight style at
  1.25rem.
- **Tagline** (`tagline`): the pink line under a page title and the closing promise on free-stuff
  pages, 1.5rem on phones, medium weight.
- **Subheading** (`subheading`): a highlight's heading beside its screenshot, and, in bold, a
  free-stuff card's name and a download row's system.
- **Title** (`title`): small card headings, semibold. Feature headings use the same weight at body
  size.
- **Lead** (`lead`): hero introductions and summaries, muted, at most about 42rem wide. The
  letter's note rises to 1.25rem from 640 px.
- **Body** (`body`): card bodies and feature descriptions, muted, with relaxed leading.
- **Button** (`button`): button labels, semibold. Navigation uses the same size at medium weight.
- **Small** (`small`): bylines (semibold, pink, after the heading), the letter's signature
  (medium, muted), platform lines, the first-launch step and footer text.
- **Verdict** (`verdict`): the site checker's result headline, a plain sentence, 1.875rem on
  phones, balanced, with one figure underlined. The wait screen's heading and a check's message
  use the same bold, tight style at 1.875rem, rising to 3rem from 640 px.
- **Figure** (`figure`, `figure-total`): numbers people compare, in a receipt line, a score or a
  price: bold, tabular, right-aligned against their label. The receipt's total is 1.5rem, with
  "/ 100" beside it at body size, semibold and muted.

### Named Rules

**The One Typeface Rule.** Plus Jakarta Sans does everything. Never add a second family for
headings, and never load a font from another domain.

**The No Kicker Rule.** A heading is the first thing in its block. Nothing small sits above it:
no eyebrow, no category label, no client name. Who or what it belongs to follows it as a byline.

**The One Figure Rule.** A headline emphasizes one figure at most, the one its sentence leans on,
with a 4 px `--accent-edge` underline. Never a pink fill, never pink text.

**The Tabular Figures Rule.** A number that lines up with others is bold, tabular and
right-aligned, so the figures compare at a glance.

## Layout

- **Width:** content sits in a centered column of 64rem (`content-width`). Graphite panels are
  wider, at 72rem (`panel-width`), and inset from the viewport by 0.75 to 1.25rem
  (`gutter-panel`), so they read as slabs rather than full-bleed bands. Header and footer share
  the content column.
- **Gutters:** 1.25rem on phones (`gutter-phone`) and 2rem from 640 px (`gutter-wide`). Inside
  panels, 1.5rem rising to 2.5rem.
- **Rhythm:** sections are 5rem tall top and bottom (`section`) and separated by a hairline
  border. Panels get 3.5rem to 6rem of internal padding. A section heading sits 2rem above its
  content.
- **Home:** the letter keeps to about 29rem on wide screens, and the enclosures take the right 55%
  of the panel behind it, held to the top. Below 1024 px the enclosures are gone and the index's
  pictures do their job. The index follows in the same panel, each row a three-column grid of
  picture (4.5rem, then 8rem from 640 px), text and arrow.
- **Lists over grids:** the index, the download rows and the 404 destinations are ruled lists,
  one item per row, divided by hairlines. Free-stuff cards are one column, then two at 640 px (and
  three on the home page at 1024 px). The work card splits 1 to 1.15 at 768 px. Highlights pair
  text and screenshot in two columns at 768 px, alternating sides. The site checker's reasons are
  a ruled list too: a text-colored rule on top, hairlines between, each reason's name in an 18rem
  column beside its explanation from 768 px.
- **Site checker:** the address bar sits in a panel at the top, inside the page's hero before a
  check and in its own short panel with the checked address after one. The result is a grid in
  the 64rem column from 1024 px: the verdict and its actions on the left, the receipt card at
  26rem on the right, spanning both. On phones the receipt comes between the verdict and the
  actions. The details under it are three columns from 1024 px (scores, companies, what can't be
  used) and one above another on phones.
- **Phones:** button pairs stack full width (`buttonStack`), because neither label fits half the
  width. Every link and disclosure is at least 2.75rem tall (`touch-target`). The navigation drops
  to its two most-needed links, "Free stuff" and "Contact".
- **Breakpoints:** Tailwind's defaults, 640, 768 and 1024 px.

**The Slab Rule.** Every page opens with a panel and closes with one. Between them, the
content sits on the page background in a narrower column.

**The One Line Rule.** Text is as short as the job allows. Where a paragraph would explain, one
line says it, and the picture or the next step does the rest.

## Elevation & Depth

Surfaces are flat. Depth comes from tonal steps (page, then surface, then raised, inside panels)
and from 1 px borders, not from shadows. The only shadows belong to screenshots that sit loose in
a stack: they're physical objects laid on the specimen, so they cast deep, soft shadows, deeper
the higher they sit. Screenshots that sit in a card or beside text lie flat, with a hairline edge.
Nothing lights them from behind: a hero's picture and the home page's enclosures sit on the
plain panel, and the work card's screenshots sit on the plain card in the dark theme, with no
tint. There is no glow anywhere, in either theme. The site checker's receipt is flat like any
card: a 1 px border on the surface color.

### Shadow Vocabulary

- **Screenshot** (`0 25px 50px -12px`, in black at 25 to 50%): every loose screenshot in a stack,
  the home page's enclosures and the work card's pair. Use the lower opacities on light cards and
  the higher ones on graphite and for the top of a stack.

### Named Rules

**The Only Screenshots Cast Shadows Rule.** Cards, buttons, rows and panels never get a drop
shadow. When a card needs to respond, it lifts 4 px and takes a pink edge; a row fills with the
surface color.

## Shapes

Soft and rounded everywhere, with the radius growing with the size of the object. Buttons and
chips are pills (`full`). Index pictures, the mark tile and code blocks get 0.5rem (`sm`).
Screenshots and index rows get 0.75rem (`md`), cards get 1rem (`lg`), and panels and the work card
get 1.5rem (`xl`). The focus outline gets 4 px (`focus`), 3 px away from the element. Edges are
1 px hairlines in the border color. The site checker's receipt gets 1rem (`lg`) like any card,
and its address field and Phone or Computer switch are pills (`full`). Pictures in cards and rows are cropped to 4:3 from the top.
The work card's picture area clips its screenshots, so they run off the card's edge as if the card
were cut from a bigger sheet, and the home page's enclosures sit a few degrees off straight.

The arrow is drawn, not typed: one SVG (`src/lib/Arrow.svelte`), a 2-unit round-capped stroke in
the current color, sized to the text beside it.

## Components

### Buttons

Pressable pills. There are only two kinds, and pink is the main action.

- **Shape:** fully rounded (`full`), with 0.75rem by 1.5rem of padding.
- **Primary:** pastel pink with graphite text, and a 1 px `--accent-edge` border: deep rose in the
  light theme, where pastel pink alone is 1.4:1 on a panel, and the fill itself in the dark theme,
  where it doesn't show. One per view, for the main action. Wherever contact
  appears, the primary is "Message us on Threads" and email is the secondary. The one exception is
  the download section, where each system's row has its own primary, since a visitor picks one.
- **Secondary:** transparent with a 1 px control-edge border (`--control-border`) and medium
  weight. Every other action beside the
  primary one. Leaving for a client's site is secondary.
- **Hover:** the primary fades to 85% opacity. The secondary fills with the surface color.
- **Focus:** a 2 px outline 3 px away, pastel pink on graphite and graphite on light backgrounds.
- **Pairs:** side by side from 640 px; stacked full width and centered on phones (`buttonStack`).

### Cards

- **Corner style:** 1rem (`lg`), or 1.5rem (`xl`) for the work card.
- **Background:** the surface color, with a 1 px border.
- **Hover:** the whole card lifts 4 px and its border turns pink (deep rose on light
  backgrounds). The arrow inside moves 4 px right. The lift and every hover move are gated on
  `motion-safe`.
- **Internal padding:** 1.5rem (`card`), and 2 to 2.5rem (`card-feature`) on the work card.
- **Free-stuff cards** lead with a screenshot cropped to 4:3, then the name, a one-line summary, a
  platform line and a pink action line with the arrow ("Download and details", "Open Amber"). The
  whole card is the link. On `/free-stuff`, a muted "Source code" link sits under the card, outside
  it.

### Panel

The signature component. `PageHero` and `ClosingPanel` in `src/lib/`, the home page and the 404
page all use it. A `.band` is a step off the page in either theme, rounded, inset and wider than
the content: graphite surface in dark mode, paper elevated in light. It was graphite in both
themes until that made the light theme a dark site with a light middle, every page's darkest
shape its title. The pink primary button carries a deep rose edge, which is what gives it a shape
on a light panel. A hero holds the title, an optional pink tagline, the introduction,
buttons, and optionally the page's main picture on the plain panel, or a list of destinations
(404). It
never holds a label above the title. A closing panel ends the page with the next step.

### The letter (home)

The home panel opens with a greeting in display type, the studio's name in pink, then one muted
note and a signature line: a short deep-rose rule and "The Itrium team" in small muted type. The
contact pair follows. On wide screens three real screenshots, a client's site, the game and an
application, sit behind the letter's right edge, tilted and shadowed, on the plain panel.

### Index

Four rows in the home panel under the letter, one per thing the studio does. Each row is a link: a
4:3 picture (the studio mark on pink for advice), a large title, one muted line, and the arrow in
pink. Rows are divided by hairlines. On hover the row fills with the surface color and the arrow
moves 4 px right. The 404 page uses the same ruled-list form without pictures.

### Work card

A client's site, opened up. Text is on the left: the tagline as the heading, the client's name as
a pink byline after it, a summary, fact chips, and "See more" with the arrow. The right side has
two screenshots fanned out and running off the edge, on a 25% pink tint in the light theme and on
the plain card in the dark one, where a tint turns a muddy mauve.
Client sites always appear in their light theme. The card never repeats a screenshot the hero
above it already shows.

### Download section

`src/lib/Downloads.svelte`. A section heading, one bold line saying what the system will ask the
first time, then one ruled row per system: the system's name and a muted note, its primary button,
and directly under the button the first-launch step for that system. Extra formats and install
commands wait behind a native `<details>` disclosure, "Other versions", in pink with the arrow
turning down when open. On phones a bordered note says the files are for computers. A muted line
of links to all releases, full steps and the source closes it.

### Chips

- **Fact chips:** pills with a pink outline (deep rose on light backgrounds), 0.875rem text,
  0.25rem by 0.75rem of padding. They're facts, not filters, so they have no states.

### Navigation

Four text links in the header, muted, turning to the text color on hover. There's no active
state. On phones only "Free stuff" and "Contact" stay. A pink skip link sits off screen and drops
in from the top on focus.

### Inline links

Text links are underlined 2 px thick and 4 px below the text, in pink (deep rose on light
backgrounds), and turn rose text on hover. Action lines ("See more", a card's action) are rose
text with the arrow, which moves 4 px right on hover.

### Address bar (site checker)

`src/lib/check/AddressBar.svelte`: the checker's one control, the same before a check and after
one. A plain form that posts, with no script.

- **Label:** small and semibold, above the field.
- **Field:** a pill (`address-field`), 3rem tall with 1.25rem of side padding, a 1 px control-edge
  border (`--control-border`) on the surface color, body-size text and a muted placeholder.
- **Button:** beside the field from 640 px and under it on phones, 3rem tall with 2rem of side
  padding. It's pink (`primary`) only where checking is the page's main action: on `/check`, and
  beside a message saying why there's no result. Beside a result it's secondary ("Check again"),
  because the result's main action is asking us.
- **Under it:** one muted small line: what's kept, before a check; when Google measured it, after.

### Verdict headline

A result's `<h1>`, a plain sentence (`verdict`). Exactly one figure in it is emphasized, the one
the verdict leans on: underlined 4 px thick in `--accent-edge` (pastel pink on graphite, deep
rose on light), 0.2em below the text, with skip-ink off so the line runs unbroken. A muted lead
follows, at most 36rem wide. Under it on wide screens come the actions (one primary, one
secondary), muted notes on what each does, and an inline link to check another site.

### Receipt

The checker's signature: one visit, itemized like a bill.

- **Card:** the surface color (white in the light theme) on a 1 px `--border`, 1rem corners,
  1.5rem of padding rising to 1.75rem from 640 px, and no shadow.
- **Head:** a bold heading at title size and the Phone or Computer switch on one row, wrapping on
  a narrow card, with one muted small note under it.
- **Lines:** the label on the left, the figure on the right (`figure`), 0.75rem above and below,
  divided by dashed rules in the control edge at 60%. The last line has none.
- **Unknown values:** where Google's answer leaves a value out, the line says "Couldn't tell" in
  muted regular weight. Never a made-up or zero figure.
- **Total:** a 2 px solid rule in the text color above it, a semibold label, and the score at
  1.5rem (`figure-total`).
- **Comparison:** itrium.id's own bill as one muted small line under the total, then an inline
  link to why the numbers matter.

### Segmented switch

Phone or Computer, in the receipt's head: a pill with a 1 px control-edge border and 0.25rem
inside it, holding two radio buttons as labels, 2.25rem tall with 1rem of side padding, small and
semibold. The checked one is inverted, filled with the text color and lettered in the page color;
the other is plain. Focus draws the 2 px focus outline around the label, 2 px away. The radios are
visually hidden but real, and `:has` in CSS hides every part marked `data-strategy` that isn't
the checked one, in the receipt and the details below alike. On paper both print.

### Wait screen

`src/lib/check/CheckWait.svelte`, in a panel: a drawn phone (left from 1024 px, above on phones),
a bold heading naming the address being measured, a muted note, the newest status line, and a few
true facts about the web.

- **Phone:** a 2 px control-edge outline with 1.6rem corners on the surface color, holding a bar,
  a picture block in the border color, three text lines and a button outline. It's hidden from
  assistive technology.
- **Motion:** the site's one authored loop. The phone's pieces assemble one after another,
  staggered from 0 to 1.5 s: each rises 0.75rem out of a 4 px blur and fades in on
  `cubic-bezier(0.16, 1, 0.3, 1)`, holds, fades, and starts again every 4.8 s. The facts sit
  stacked in one grid cell and cross-fade, rising 0.5rem in and 0.5rem out, seven seconds each on
  a 56 s cycle of eight. With reduced motion nothing moves: the phone stands complete and every
  fact is listed, 1rem apart.
- **Status:** each line the check sends lands after the last, and CSS shows only the newest. When
  the result or a message arrives, the wait screen and its panel step aside.

### Folding lists

A long list shows its first ten items and folds the rest behind a native `<details>`: a hairline
above it, the summary as a semibold inline link ("Show 4 more") at least 2.75rem tall, and the
remaining rows under it. On paper it prints open.

### Printing a result

On paper a result keeps everything to read and nothing to press. The header, footer, forms, the
switch and the actions go; both measurements print one after the other under their own headings;
folded lists print open; the panel loses its fill. A line naming the address and when it was
measured, hidden on screen, stands in for the address bar.

**The Streamed Page Rule.** A page that waits on work still runs no script. It answers with one
HTML response that arrives in pieces: the wait first, then a line each time the work moves on,
then the result, each landing as the last child of the waiting container, where CSS (`:has`) shows
only the newest and lets the result replace the wait. Views switch with real radio buttons and
`:has`, and lists fold with `<details>`. Never add client JavaScript to show progress or switch a
view.

## Do's and Don'ts

### Do:

- **Do** open and close every page with a panel, and keep the content between them in
  the 64rem column.
- **Do** set section headings with `sectionHeading`: a real heading in sentence case, a clear size
  step above the text under it.
- **Do** put a byline after its heading, never above it.
- **Do** make Threads the primary action wherever contact appears, with email beside it.
- **Do** use the drawn arrow (`Arrow.svelte`) wherever a link points onward.
- **Do** use real screenshots as the imagery, each in the theme that matches the visitor (or
  light, for client sites), with its width and height set so the page doesn't jump.
- **Do** check every new color pairing against every surface it sits on, including raised cards
  inside a panel in the dark theme.
- **Do** keep motion in CSS and gated on reduced motion (`prefers-reduced-motion: no-preference`
  or `motion-safe`), and movement only. A revealed section rises 2rem but never fades, so text
  below the fold keeps full contrast. The site checker's wait screen is the one exception: its
  facts and phone pieces fade as they cycle, and with reduced motion they all stand still and
  visible.
- **Do** use Tailwind classes with the theme tokens (`bg-surface`, `text-accent-text`,
  `border-accent-edge`), never raw hex values in markup.
- **Do** build without a script even when a page waits on work: forms post, a slow answer streams
  in as HTML pieces, and CSS (`:has`) decides which piece shows.
- **Do** emphasize at most one figure in a headline, with the 4 px `--accent-edge` underline.
- **Do** set numbers that compare in bold tabular figures, right-aligned, and say "Couldn't tell"
  in muted gray where a value is unknown.
- **Do** fold a list longer than ten items behind a native `<details>`.
- **Do** give a result someone might print a print style: what was checked and when, every view,
  nothing to press.

### Don't:

- **Don't** use pink as decoration: no pink backgrounds or borders that don't mark something.
- **Don't** light pictures from behind with a glow or radial gradient; screenshots sit on the
  plain panel.
- **Don't** put a small uppercase label, eyebrow or kicker above a heading.
- **Don't** type arrows or chevrons as characters.
- **Don't** use `#000000` or a pure black and white palette. Graphite is `#2b2b2b`.
- **Don't** put white text on pink, or pastel pink text or lines on a light background.
- **Don't** add gradient text, stock 3D shapes, logo walls, "trusted by" strips, invented
  metrics, rows of icon cards or a values grid.
- **Don't** write a paragraph where one line will do.
- **Don't** add autoplaying full-bleed media, scroll-jacking, or type sized to show off.
- **Don't** give cards, buttons, rows or panels drop shadows. Only screenshots cast them.
- **Don't** add a second typeface, inline styles, `data:` URLs, scripts, or anything loaded from
  another domain.
- **Don't** fill an emphasized figure with pink or set it in pink; underline it.
- **Don't** show scores as gauges or in traffic-light colors. Code rose marks a problem figure,
  nothing else.
- **Don't** make a check's own button pink beside a result; the result's main action is.
