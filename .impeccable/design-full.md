---
name: itrium.id
description: Graphite, with pink running through it. The front page of an Indonesian software studio.
colors:
  graphite: '#2b2b2b'
  graphite-surface: '#352e31'
  graphite-border: '#574a4f'
  graphite-raised: '#41383c'
  graphite-raised-border: '#574a4f'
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
  display-long:
    fontFamily: "'Plus Jakarta Sans Variable', ui-sans-serif, system-ui, sans-serif"
    fontSize: '4.25rem'
    fontWeight: 700
    lineHeight: 1
    letterSpacing: '-0.025em'
  code:
    fontFamily: 'ui-monospace, monospace'
    fontSize: '0.9375rem'
    fontWeight: 400
    lineHeight: 1.6
  headline:
    fontFamily: "'Plus Jakarta Sans Variable', ui-sans-serif, system-ui, sans-serif"
    fontSize: '2.25rem'
    fontWeight: 700
    lineHeight: 1.1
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
  logo-tile: '1.4rem'
  sticker: '1.6rem'
  letter: '1.75rem'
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
  letter-width: '40rem'
  desk-width: '80rem'
  desk-dots: '22px'
  frame-strip: '15rem'
  sticker-rim: '5px'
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
  chip-fact:
    textColor: '{colors.graphite}'
    rounded: '{rounded.full}'
    padding: '0.25rem 0.75rem'
  letter:
    backgroundColor: '{colors.paper-surface}'
    textColor: '{colors.graphite}'
    rounded: '{rounded.letter}'
    padding: '4rem 3rem 2.25rem'
    width: '{spacing.letter-width}'
  letter-dark:
    backgroundColor: '{colors.graphite-surface}'
    textColor: '{colors.off-white}'
  photo-frame:
    backgroundColor: '{colors.graphite}'
    textColor: '{colors.off-white}'
    rounded: '{rounded.lg}'
    padding: '0.5rem 0.5rem 0.75rem'
    width: '{spacing.frame-strip}'
  photo-frame-dark:
    backgroundColor: '{colors.off-white}'
    textColor: '{colors.graphite}'
  sticker:
    backgroundColor: '{colors.paper-surface}'
    textColor: '{colors.graphite}'
    rounded: '{rounded.sticker}'
    padding: '0.875rem 1.25rem'
  sticker-dark:
    backgroundColor: '{colors.graphite}'
    textColor: '{colors.off-white}'
  logo-tile:
    backgroundColor: '{colors.graphite}'
    rounded: '{rounded.logo-tile}'
    size: '5rem'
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
  window:
    backgroundColor: '{colors.paper-surface}'
    rounded: '{rounded.md}'
  window-dark:
    backgroundColor: '{colors.graphite-surface}'
  window-title-bar:
    backgroundColor: '{colors.graphite}'
    textColor: '{colors.paper}'
    height: '2rem'
  window-title-bar-dark:
    backgroundColor: '{colors.graphite}'
    textColor: '{colors.off-white}'
  pixel-field:
    backgroundColor: '{colors.graphite}'
    rounded: '{rounded.md}'
  pixel-field-dark:
    backgroundColor: '{colors.graphite-raised}'
  life-line:
    backgroundColor: '{colors.control-edge-on-light}'
    height: '3px'
  life-line-dark:
    backgroundColor: '{colors.control-edge-on-dark}'
  life-line-stop-gleaner:
    backgroundColor: '{colors.pastel-pink}'
    textColor: '{colors.graphite}'
    rounded: '{rounded.sticker}'
    padding: '1.25rem 1.5rem'
  step-number:
    rounded: '{rounded.full}'
    size: '2.5rem'
  step-number-gleaner:
    backgroundColor: '{colors.pastel-pink}'
    textColor: '{colors.graphite}'
  mod-list-row:
    rounded: '{rounded.md}'
    padding: '0.75rem 1rem'
  mod-list-tick:
    backgroundColor: '{colors.pastel-pink}'
    textColor: '{colors.graphite}'
    size: '1.375rem'
  roadmap-lane-label-now:
    textColor: '{colors.rose-text}'
  paint-chip:
    backgroundColor: '{colors.paper-surface}'
    rounded: '{rounded.lg}'
    padding: '0.625rem'
  paint-chip-dark:
    backgroundColor: '{colors.graphite-surface}'
---

# Design System: itrium.id

## Overview

**Creative North Star: "The Rhodonite Specimen"**

The site is a polished slice of the mineral it takes its palette from: a graphite matrix with
pink veins running through it. Graphite is the body of the stone: the dark theme, the panels, and
the text in the light theme. Pink is the vein, and a vein runs through the stone for a reason: it
marks what a visitor should find, such as a link, the main action, focus, a name, or the arrow that
says a row goes somewhere. Everything else stays in the grays, because the gray is the message:
very little in software is one size fits all, and the honest answer usually starts with "it
depends".

The home page lays the specimen on a desk. A dotted desk surface holds a signed letter from the
studio, a step off the desk and tilted a degree, with the studio's mark stuck on its corner.
What the studio has made, for clients and for everyone, sits around the letter in photo frames;
what it holds to is on die-cut stickers under it. The frames and stickers take the other theme's
colors, which is what makes the page colorful without a second accent. The other pages keep the
specimen's slabs: /services opens on its price list with
the work it has bought beside it, and /free-stuff opens on a plain header and shows each free
thing where it lives: a browser tool in a browser window, an application in an application
window, the game as its own pixel field. Real work does the persuading everywhere: client sites,
applications and a game, shown as screenshots in their own themes. Text is kept light: one line
where a paragraph used to be. Components are soft and tactile: fully rounded buttons, gently
curved cards, and on the desk, objects with soft shadows that straighten up when a pointer
touches them. Nothing performs for its own sake.

Every page about one thing we made is that desk with the thing itself opened on it: Hindsight's
timeline, Rhodonite's editor, Tall Order's fight, Tompel on a window, a mod's alert. The slabs are
left to the pages that hold many things or none: /services, /free-stuff, the site checker and the
legal pages.

The system refuses five things. It isn't a generic SaaS landing page: no gradient text, stock 3D
shapes, logo walls, "trusted by" strips, invented metrics, icon-card rows or values grids. It
isn't an agency showreel: no autoplaying full-bleed media, no scroll-jacking, no type sized to
show off. It's never pure black and white. Pink is never decoration. And no heading wears a small
label above it.

**Key Characteristics:**

- The home page is a desk: a dotted surface with the letter, photo frames and stickers laid on it.
  A page about one thing (each free application, the game, /mods, a mod, a client) is the same
  desk with that thing opened on it, and the error page is the desk with an empty spot.
- Every page off the desk closes with a panel (`.band`), a step off the page in either theme:
  graphite surface in dark, paper elevated in light. Every one but /services and /free-stuff
  opens with one too.
- One accent, pastel pink, with a deep rose for text and a separate one for lines on light
  backgrounds.
- On the desk, frames and stickers take the other theme's surface, so the page gets color without
  a second accent.
- Light and dark follow the visitor's system. There's no toggle, because there's no script.
- Section headings are real headings in sentence case, never small uppercase labels.
- Real screenshots are the imagery. Only things laid loose on a surface cast shadows, and every
  shadow is soft.
- One drawn arrow, everywhere a link points onward.
- Motion is CSS only: page cross-fades, sections rising into place, small hover moves, and one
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

- **Pastel pink** (`pastel-pink`): the accent, as a fill in both themes. It's the primary button,
  the highlighter stroke under the studio's name, the selection highlight and the skip link, and
  the 25% tint behind the work card's screenshots in the light theme. On graphite it's also the
  sticker dots, link underlines, the studio's name in the greeting, links, arrows and bylines, and
  the focus outline.
- **Deep rose** (`deep-rose`): pink as a line on light backgrounds (`--accent-edge`): hover
  borders on cards, link underlines, the outline of fact chips, the sticker dots and the Freebies
  sticker's underline in the light theme, and every pink line inside a photo frame in both
  themes. It reaches 3:1 on white where pastel pink is 1.5:1.
- **Rose text** (`rose-text`): pink as text on light backgrounds (`--accent-text`). A link's hover
  color, the client byline, "See more" and card action lines, and the arrows beside them. 4.8:1 on
  off-white, 5.2:1 on the light page and 5.4:1 on white: level AA, with little headroom, so never
  put it on a pink tint.

### Neutral

- **Graphite** (`graphite`): the dark theme's page and desk, the light theme's text, the text on
  pink, always, and the rim of a sticker and the logo tile in the light theme.
- **Graphite surface** (`graphite-surface`) and **graphite border** (`graphite-border`): cards and
  their edges on graphite. In the dark theme a panel and the desk's letter step up to graphite
  surface so they stay visible against the page. Their cards and rows, and the secondary
  button's hover inside them, then step up to **graphite raised** (`graphite-raised`) with
  **graphite raised border** (`graphite-raised-border`). All three come from `@itrium/palettes`
  (0.4.0): a panel or letter takes the package's `--surface` as its background, and what sits
  inside it takes `--elevated`, edged in the package's `--border`. Nothing in `src/app.css`
  hard-codes them.
- **Off-white** (`off-white`): text on graphite, the photo frames on the dark desk, and the rim of a
  sticker and the logo tile in the dark theme.
- **Muted gray on dark** (`muted-gray-on-dark`) and **muted gray on light** (`muted-gray-on-light`):
  secondary text: introductions, the letter's note, card and sticker bodies, frame labels, platform
  lines and the navigation. The lighter one is 4.6:1 on graphite raised, the darkest surface it
  sits on. The darker one is 4.9:1 on an off-white frame and 5.3:1 on white.
- **Control edge on dark** (`control-edge-on-dark`) and **control edge on light**
  (`control-edge-on-light`): the border of a secondary button (`--control-border`), which people
  have to see to find it. It reaches 3:1 against the page, a card and a panel, where the
  softer border colors are about 1.5:1.
- **Paper** (`paper`), **paper surface** (`paper-surface`) and **paper border** (`paper-border`):
  the light theme's page and desk, its cards, letter, stickers and frames, and its dividers. The
  border color also draws the desk's dots in each theme.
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
onward. A pink element that marks nothing should be gray. Pink is the one accent; the desk gets
its color from the other theme's surfaces, never from a second hue.

**The Graphite Text Rule.** Text on pink is graphite, never white. On light backgrounds, pink text
is rose text and pink lines are deep rose. Pastel pink is never text or a line there: on the light
desk the highlighted name stays graphite over a pastel stroke.

**The Flipped Frame Rule.** A photo frame takes the other theme: graphite on the light desk,
off-white on the dark one. Inside it every token flips with it, so it reads like that theme's own
page: on the graphite frame, off-white text, muted #aaaaaa, pastel pink lines and links; on the
off-white frame, graphite text, muted #6b6b6b, deep rose lines and rose text. It shows the other
theme's screenshot too. Focus inside a frame takes the frame's text color, since the page's focus
color is the frame's own color turned around.

**The Every-Surface Rule.** Contrast is checked on every surface text sits on, raised cards and
rows inside a panel, frames and stickers included, not only the page background. Body text needs
4.5:1, and focus outlines and lines that show a state need 3:1.

**The Two Borders Rule.** `--border` is for lines nothing depends on: card edges, dividers,
hairlines around screenshots, the desk's dots. A button someone has to find gets
`--control-border`.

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
itself, and the Latin file is preloaded so the headings don't move when it arrives. Until it does,
Arial stands in, resized per weight to take the same room (`Plus Jakarta Sans Fallback`).

### Hierarchy

- **Display** (`display`): every page's title, 3rem on phones and the token size from 640 px,
  balanced. On the home page it's the letter's greeting, "Hi, we're Itrium.", with the studio's
  name under the highlighter stroke; the name takes its own line on screens narrower than 422 px.
- **Headline** (`headline`): section headings (`sectionHeading` in `src/lib/styles.ts`), the work
  card's tagline and closing-panel headings, 1.875rem on phones. The home page's contact letter
  steps its heading up to 3rem from 640 px.
- **On an opened page** (`src/lib/styles.ts`): the letter's title is 6rem for a name under six
  letters and 4.25rem for a longer one or two words, from 1280 px, with the name under the
  highlighter; a sheet's heading (`sheetHeading`) is 3rem, what a thing is called on the desk
  (`deskHeading`) 1.875rem, and the words under it (`deskBody`) 1.125rem, muted, 1rem on phones. A
  second part of a name sits under it at 1.25rem in muted, inside the same heading.
- **Code** is the system's monospace at 0.9375rem, in the theme's own code colors, only where code
  is the subject (Rhodonite's editor) or something to copy.
- **Tagline** (`tagline`): the pink line under a page title and the closing promise on free-stuff
  pages, 1.5rem on phones, medium weight.
- **Subheading** (`subheading`): the "How we work" heading on its frame, and, in bold, a caption's
  heading in a frame, a /free-stuff group's heading and a system's name on the download sheet.
- **Title** (`title`): small card headings, semibold. Feature headings use the same weight at body
  size.
- **Lead** (`lead`): hero introductions and summaries, muted, at most about 42rem wide. The
  letter's two notes rise to 1.25rem from 640 px. The letter's signature, "The Itrium team", is
  set at lead size in medium italic, the one italic on the site.
- **Body** (`body`): card bodies and feature descriptions, muted, with relaxed leading. A frame's
  name and a sticker's title are body size, semibold and bold.
- **Button** (`button`): button labels, semibold. Navigation uses the same size at medium weight.
- **Small** (`small`): bylines (semibold, pink, after the heading), a frame's label and a
  sticker's line (muted), platform lines, the first-launch step, the quiet direct-message line
  under the contact button, and footer text.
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

- **Width:** content sits in a centered column of 64rem (`content-width`). Panels are wider, at
  72rem (`panel-width`), and inset from the viewport by 0.75 to 1.25rem (`gutter-panel`), so they
  read as slabs rather than full-bleed bands. Header and footer share the content column. The
  home page's desk runs full width; what's on it sits in 80rem (`desk-width`).
- **Gutters:** 1.25rem on phones (`gutter-phone`) and 2rem from 640 px (`gutter-wide`). Inside
  panels, 1.5rem rising to 2.5rem.
- **Rhythm:** sections are 5rem tall top and bottom (`section`). Panels get 3.5rem to 6rem of
  internal padding. A section heading sits 2rem above its content.
- **Home, the desk:** the whole page sits on the dotted desk (dots on a 22 px grid,
  `desk-dots`).
  - **Phones (below 768 px):** the letter comes first, then the stickers stacked (side by side and
    wrapping, centered, 15rem each from 640 px), then "What we've made" and the frames in a row
    that scrolls sideways and snaps each frame to the start, running to the screen's edges, each
    15rem wide (`frame-strip`), tilted 2 degrees either way.
  - **768 to 1279 px:** the letter tilts 1 degree back. The frames wrap in rows of three, each a
    third of the width less the 1.5rem gaps, and the last row is centered.
  - **From 1280 px (xl):** a three-column grid: the letter in the middle at up to 40rem
    (`letter-width`) over three rows, the stickers under it in one row sharing its width, and the
    five frames spread on both sides at their own offsets and 4 to 6 degree tilts: a client's
    site and our game on the left, Amber, Flint and a narrower Honk on the right. The "What we've
    made" heading is visually hidden here; the frames speak for themselves.
  - **Lower half:** still on the desk, "How we work" in a frame beside the contact letter,
    stacked on phones and 5 to 7 from 1024 px, the frame tilted 1 degree, the letter 1 degree
    back.
- **/services:** the price list opens the page instead of a panel (see the Ledger Rule).
- **/free-stuff:** a plain header opens the page instead of a panel: the title at display size,
  with the introduction beside it, aligned right, from 1024 px. Under it, from 1024 px, two
  columns that each run on at their own pace: in your browser, then games, on the left; on your
  computer, then for programmers, on the right. Below 1024 px the columns dissolve (`contents`)
  and the four groups come one after another in that order (`order`). Inside a group, windows
  sit two side by side from 640 px and one above another on phones. Under the games group, a
  hairline and a "Game mods" line lead to /mods, the way Deskmate's line sits under the windows.
- **An opened page:** the letter and the thing it's about, then one object per section on the
  72rem column (`panel-width`), alternating sides, with 4 to 7rem between; straight sheets for
  what is used. Text beside an object is centered on it from 1024 px and under it on narrower
  screens.
- **Lists over grids:** the price list, a mod's roadmap and the error page's destinations are ruled
  lists, one item per row, divided by hairlines. The work card splits 1 to 1.15 at 768 px. The site checker's reasons are a ruled list too: a
  text-colored rule on top, hairlines between, each reason's name in an 18rem column beside its
  explanation from 768 px.
- **Site checker:** the address bar sits in a panel at the top, inside the page's hero before a
  check and in its own short panel with the checked address after one. The result is a grid in
  the 64rem column from 1024 px: the verdict and its actions on the left, the receipt card at
  26rem on the right, spanning both. On phones the receipt comes between the verdict and the
  actions. The details under it are three columns from 1024 px (scores, companies, what can't be
  used) and one above another on phones.
- **Phones:** button pairs wrap one above the other, each its own width. Every link and disclosure is at least 2.75rem tall (`touch-target`). The navigation's
  three links take their own row under the logo.
- **Breakpoints:** Tailwind's defaults, 640, 768, 1024 and 1280 px; the desk is the one layout that
  changes at 1280.

**The Desk Rule.** The home page is a desk, not a slab: the letter, frames and stickers are
objects laid on a dotted surface, each a little off straight, and the page closes on the desk
with the contact letter rather than a panel. A page about one thing we made or one client is the
same desk with that thing opened on it: /honk, /hindsight, /rhodonite, /tall-order, /deskmate,
/mods, a page per mod and /work/lintech-shipping. It has no panels either, and it ends the way its
subject asks: a client's page on the contact letter, our own on three more photos. The error page
is the desk with a dashed empty spot.

**The Opened Photo Rule.** Each page opened on the desk is built around its own subject's
objects, never a shared set of feature cards: Honk's is its board, pads and keys; Hindsight's its
timeline; Rhodonite's code in its own colors; Tall Order's its pictures and cards; Deskmate's
Tompel on windows; Gleaner's its alert; a client's is their site and photos. Our own things can lie
further off straight than a client's, which stays within about a degree and carries one sticker.

**The Slab Rule.** /services, /free-stuff, the site checker and the legal pages keep to slabs:
the site checker and the legal pages open with a panel, /services and /free-stuff close with one.
Between them, the content sits on the page background in a narrower column. /free-stuff opens on a
plain header because its composition was locked by the owner on its decision page ("Each where it
lives").

**The Ledger Rule.** /services opens on its price list, not a panel: from 1024 px, the ledger
column starts on the 5xl edge (the header's text edge) and the work column's panel runs beside it
to the 6xl edge. Below 1024 px the ledger comes first, then the work. The ledger is not sticky;
the steps of a project sit under the work panel to balance the columns.

**The One Line Rule.** Text is as short as the job allows. Where a paragraph would explain, one
line says it, and the picture or the next step does the rest.

## Elevation & Depth

Off the desk, surfaces are flat. Depth comes from tonal steps (page, then surface, then raised,
inside panels) and from 1 px borders. The only shadows there belong to screenshots that sit loose
in a stack, deeper the higher they sit; screenshots that sit in a card or beside text lie flat,
with a hairline edge. On the desk, everything is a loose object, so everything casts a soft,
blurred drop shadow in black: the letter deepest, the frames and the logo tile next, the stickers
lightest. Nothing lights anything from behind, and there is no glow, in either theme. The site
checker's receipt is flat like any card: a 1 px border on the surface color. The windows and the
pixel field on /free-stuff are flat too: a hairline or a frame, never a shadow.

### Shadow Vocabulary

- **Letter** (Tailwind `shadow-2xl` in black at 30%: `0 25px 50px -12px`): the desk's letter and
  the contact letter.
- **Frame** (`shadow-xl` in black at 30%: `0 20px 25px -5px, 0 8px 10px -6px`): every photo frame,
  "How we work" included; the logo tile takes it at 40%.
- **Sticker** (`shadow-lg` in black at 25%: `0 10px 15px -3px, 0 4px 6px -4px`): the stickers.
- **Screenshot** (`0 25px 50px -12px`, in black at 25 to 50%): every loose screenshot in a stack,
  the work card's pair and the fanned pairs in the /services work column. Use the lower
  opacities on light cards and the higher ones on graphite and for the top of a stack.

### Named Rules

**The Soft Shadow Rule.** Shadows are soft and blurred, cast by objects laid loose on a surface:
the desk's letter, sheets, frames, stickers, paint chips and logo tile, and loose screenshots.
Never a hard offset shadow. Off the desk, cards, buttons, rows and panels get no shadow at all; when a card needs to
respond, it lifts 4 px and takes a pink edge, and a row fills with the surface color.

**The Fanned Pair Rule.** A work entry's pictures are two real screenshots fanned: the wider at
top left behind, the narrower at bottom right in front, each with a hairline border and the
screenshot shadow. Client sites show in their light theme; our own tools follow the visitor's.

## Shapes

Soft and rounded everywhere, with the radius growing with the size of the object. Buttons and
chips are pills (`full`). Code blocks get 0.5rem (`sm`). Screenshots, inside a frame or not, get
0.75rem (`md`), cards and photo frames get 1rem (`lg`), and panels and the work card get 1.5rem
(`xl`). On the desk the objects are rounder: the logo tile 1.4rem (`logo-tile`), the stickers
1.6rem (`sticker`), the letters 1.75rem (`letter`). The focus outline gets 4 px (`focus`), 3 px
away from the element. Edges are 1 px hairlines in the border color; the thick edges are a
sticker's 5 px rim (`sticker-rim`), which the logo tile shares as a ring, and the 4 px graphite
frame around the pixel field on /free-stuff. The site checker's
receipt gets 1rem (`lg`) like any card, and its address field and Phone or Computer switch are
pills (`full`). Pictures in cards and rows are cropped to 4:3 from the top, pictures in frames
to 8:5 from the top. The work card's picture area clips its screenshots, so they run off the
card's edge as if the card were cut from a bigger sheet.

Things on the desk sit a little off straight: the letters 1 degree, the stickers 1 to 2, the
frames 2 on phones and tablets and 4 to 6 on wide screens, the logo tile 6.

The arrow is drawn, not typed: one SVG (`src/lib/Arrow.svelte`), a 2-unit round-capped stroke in
the current color, sized to the text beside it. Where a link opens something on another site in
place of a page of ours, the same arrow turns 45 degrees up.

Windows on /free-stuff take 0.75rem (`md`) corners, like the screenshots they hold, and crop
their screenshot to 8:5. The pixel field takes 0.75rem corners inside its 4 px frame, and its
plate 0.5rem (`sm`).

**The Whole Pixel Rule.** Pixel art is drawn with `image-rendering: pixelated`, so its pixels stay
square instead of blurring. A sprite is shown at a whole multiple of its file's size (Tompel at
1x on a title bar, 2x to 4x on /deskmate, 2x and 3x on the error page), and is a transparent PNG on no
ground of its own, so it suits both themes. A game screenshot filling a field keeps its pixels
square the same way.

## Components

### Buttons

Pressable pills. There are only two kinds, and pink is the main action.

- **Shape:** fully rounded (`full`), with 0.75rem by 1.5rem of padding.
- **Primary:** pastel pink with graphite text, and a 1 px `--accent-edge` border: deep rose in the
  light theme, where pastel pink alone is 1.4:1 on a panel, and the fill itself in the dark theme,
  where it doesn't show. One per view, for the main action. Two exceptions: the download
  sheet, where each system has its own primary, since a visitor picks one, and /mods, where each
  mod has its own. Where two ways lead to one thing, as the Steam Workshop and
  the zip do on a mod's page, the preferred way is primary and the other secondary.
- **Secondary:** transparent with a 1 px control-edge border (`--control-border`) and medium
  weight. Every other action beside the primary one. Leaving for a client's site is secondary.
- **Hover:** the primary fades to 85% opacity. The secondary fills with the surface color.
- **Focus:** a 2 px outline 3 px away, pastel pink on graphite and graphite on light backgrounds.
- **Pairs:** side by side where they fit, and one above the other where they don't.

### Contact

`src/lib/ContactActions.svelte`, the same wherever contact appears: the letter, the contact
letter and every closing panel. Email leads: a primary "Email us" button, the address beside it
as plain medium-weight text that selects whole with one click, and under them one small muted
line offering a direct message on Instagram or Threads, the two names as inline links with a
1 px `--accent-edge` underline.

### The desk (home)

The signature surface of the home page: the page background with dots in the border color on a
22 px grid, graphite in the dark theme and paper in the light one. Everything on it is a loose
object with a soft shadow and a slight tilt.

### An opened photo (every page about one thing)

`src/lib/DeskOpening.svelte`. The letter, and beside it the page's main object. Where the page was
opened by a photo that travels there, it's the same photo grown large, on the side it had. From 1280 px the photo runs
under the letter's edge and past the column (2.5 to 3.5rem, then 5.5 to 6rem from 1440 px);
narrower, the letter comes first, then the photo. The letter holds the title (sizes under
Typography), the tagline in pink at 1.5rem, the introduction and the buttons.

- **On the way there** (Honk and Lintech from home, Gleaner from /mods): the photo and the letter
  travel between the two pages (a view transition
  named on both, 550 ms, `cubic-bezier(0.16, 1, 0.3, 1)`), the letter on top. Only without reduced
  motion; browsers without cross-document transitions simply change page.
- **Captions in frames:** a frame can carry a feature: its picture, then a 1.5rem bold heading and
  a muted line, 1rem on phones and 1.125rem above.
- **Sheet:** the letter's surface, straight, because it's there to be used: the downloads, or a
  client's list of features. Headings and columns, hairlines only under group headings.
- **End:** a free thing's page ends on what free means and three more photos
  (`src/lib/MoreFreebies.svelte`), a swiped strip on phones; a client's on how it measures, in a
  frame, beside the contact letter. Without scores the letter stands alone.

### Hindsight's timeline (/hindsight)

`src/lib/hindsight/`. A frame that runs off the screen's right edge: what's being recorded beside a
pink dot, then 154 bars on `--surface`, the oldest fading out. The part to be saved is drawn over
the same bars in `--accent-edge` on the palette's tint, between two lines with a handle each. Four
radio buttons drawn as bordered buttons under it (chosen: pink with graphite text) set how much is
chosen, and `:has` moves the start in 500 ms with motion allowed. The bars are fixed data, one SVG
path each way, so nothing pretends to listen.

- **One sound, three ways:** fading bars, scrambled blocks and a saved clip with a play button, in
  the sheet on what happens to it. The clip's button is a picture and can't be pressed.
- **Drawn menu bar** (`src/lib/MenuBar.svelte`): four gray dots, the application's icon on pink and
  the time, above a real capture of its menu. Honk's page uses it too.

### Rhodonite's editor and chips (/rhodonite)

`src/lib/rhodonite/`. An editor window set in real type: a tab bar with the active tab under a
2 px pink line, then a short file in the code colors. The one in front is a frame, in the other
theme; behind its corner is the same file in the page's own. `.frame` flips the `--code-*` colors
with the rest, and `src/palettes.test.ts` holds both sets equal to the palette's. On phones the code
scrolls sideways.

- **Gray window:** an application drawn in border-gray bars where only the tab line, the focus
  ring, the cursor and the button are pink.
- **Paint chips:** the letter's surface with 1rem corners and the sticker's shadow, a 5:4 field of
  the color (split when it differs between the themes), its name, its use and its values in
  monospace. Five a row from 768 px, tilted up to 2 degrees; two on narrower screens.

### Tall Order's pictures (/tall-order)

`src/lib/tall-order/Crop.svelte` shows one part of a capture of the game, pixelated, placed by
percentages, so one file serves several pictures. The opening's is a fight, with three of the
game's level-up cards laid across its bottom edge at 1.5 to 4 degrees, one over another on phones. The
map and the village are frames with their caption inside, on alternating sides. The elder's line
sits in the game's dialogue box: graphite in both themes, square, a 3 px border, the portrait and
the name in pink.

### Honk's board and pads (/honk)

`src/lib/honk/`. A pad is a square on `--surface` with a 1 px `--border` and 1rem corners: its
hotkey and a favorite's star at the top in muted, its name at the bottom in medium weight. A
playing pad takes an `--accent-edge` border and fills from the left in the palette's tint, with
the hotkey in the text color, since muted can't be read on the tint. The board is a photo frame
of thirteen pads, five a row; on phones two rows that swipe. Its categories are radio buttons
drawn as 2.75rem pills, the chosen one filled pink with graphite text, and CSS filters the pads.
The board keeps its height, so nothing moves. Its note, that the pads are silent, fills the last
row's empty places where they're tall enough, from 800 px, and sits under the pads otherwise.

- **Keys:** three keycaps, a raised cap with a surface face, and the pad they play. Pointing at
  them presses them in turn and fills the pad, with motion allowed.
- **Palette stickers:** four pads in each palette's own dark colors, copied from @itrium/palettes
  and kept equal by `src/palettes.test.ts`. The one place another palette appears on this site.

### The letter (home)

A card a step off the desk: the surface color (white on the light desk, graphite surface on the
dark one, with its raised steps inside), 1.75rem corners, the letter shadow, tilted 1 degree from
768 px. It holds the greeting in display type, two muted notes, the signature in medium italic,
and the contact actions. The contact letter at the foot of the desk is the same object, with a
headline instead of the greeting.

- **Logo tile:** the studio's mark (graphite with a pink monogram), stuck on the letter's top
  corner like a sticker: 5rem, rising to 6rem from 640 px and 7rem from 1280 px, 1.4rem corners,
  a 5 px ring in the text color (off-white on the dark desk, graphite on the light one), the frame
  shadow at 40%, and tilted 6 degrees. It sits over the top right on phones and tablets and over
  the top left on wide screens. It's decoration, hidden from assistive technology.
- **Highlighter stroke:** under the studio's name, a pink bar tilted 1.5 degrees behind the
  word's lower part. In the light theme the bar is solid pastel pink, a third of the type's height,
  and the word stays graphite. In the dark theme the word itself is pink and the bar is a thin
  stroke at 40% opacity. One per page, on the name.

### Photo frame (home)

What the studio has made, as a photo on the desk. A frame is a link (to a page of this site, or
to an outside one, marked `rel="external"`) holding an 8:5 screenshot cropped from the top with
0.75rem corners, then the name (semibold) and one muted line saying what it is ("A website for a
shipyard", "Our game, free").

- **Surface:** the other theme's: graphite on the light desk, off-white (`off-white`) on the dark
  one, holding the other theme's screenshot, with the tokens flipped inside it (the Flipped Frame Rule). 1rem corners, 0.5rem of
  padding and 0.75rem under the label, the frame shadow.
- **Hover:** with motion allowed, the frame straightens to 0 degrees and grows to 103% over
  300 ms, easing out.
- **Focus:** the frame itself takes the site's focus outline, drawn on the desk (pink on dark,
  graphite on light). Anything focusable inside a frame is outlined in the frame's text color:
  off-white in the graphite frame, graphite in the off-white one.
- **"How we work"** in the lower half is a frame too, with text instead of a picture: the
  subheading, one line, itrium.id's own phone score, and a link to the site checker underlined in
  `--accent-edge`.

### Sticker (home)

What the studio holds to: three die-cut stickers under the letter, "Honest", "Privacy first" and
"Freebies".

- **Surface:** the page's own surface inside a 5 px rim in the other theme's color: white with a
  graphite rim on the light desk, graphite with an off-white rim on the dark one, so a sticker
  never reads as a photo frame. 1.6rem corners, 0.875rem by 1.25rem of padding, the sticker
  shadow, each at its own tilt.
- **Content:** a bold title after a small pink dot (0.5rem, `--accent-edge`: pastel pink on dark,
  deep rose on light), then one small muted line.
- **Freebies:** the one sticker that is a link, to /free-stuff. Its title is underlined 2 px in
  `--accent-edge`, 4 px below the text, with an arrow after it. On hover the inside fills with
  `--elevated`. Its focus outline is drawn inside the rim (offset -6 px), so it follows the
  sticker's shape instead of the rim's edge.

### Cards

- **Corner style:** 1rem (`lg`), or 1.5rem (`xl`) for the work card.
- **Background:** the surface color, with a 1 px border.
- **Hover:** the whole card lifts 4 px and its border turns pink (deep rose on light
  backgrounds). The arrow inside moves 4 px right. The lift and every hover move are gated on
  `motion-safe`.
- **Internal padding:** 1.5rem (`card`), and 2 to 2.5rem (`card-feature`) on the work card.
- **/free-stuff** no longer uses cards: each free thing sits in its own window (see Windows).

### Panel

`PageHero` and `ClosingPanel` in `src/lib/`, the site checker's panels and the 404 page all use
it. A `.band` is a step off the page in either theme, with 1.5rem corners, inset and wider than
the content: graphite surface in dark mode, paper elevated in light. The pink primary button
carries a deep rose edge, which is what gives it a shape on a light panel. A hero holds the title,
an optional pink tagline, the introduction, buttons, and optionally the page's main picture on the
plain panel, or a list of destinations (404). It never holds a label above the title. A closing
panel ends the page with the next step.

### Price list (/services)

A ruled two-currency ledger, not plan cards: column heads over one rule in the text color,
hairline `--border` rows, a semibold group name, and each price right-aligned in bold tabular
figures with a small muted "from" inline before it. A row whose kind the studio has built carries
a rose "See one we built" link with the drawn arrow, anchored to its entry in the work column. On
phones the heads go and Rp and US$ say which is which.

### Work column (/services)

A panel beside the price list, running to the 6xl edge. Each entry is a heading (the tagline), a
rose byline, one muted line, then two real screenshots fanned in a 6:5 frame (the Fanned Pair
Rule): for Lintech two of its pages, for our own tools Amber behind and a 3:4 crop of Flint in
front. The pictures are hidden from assistive technology; the entry's rose link with the arrow
goes onward.

### Work card

A client's site, opened up, on the client's own page. Text is on the left: the tagline as the
heading, the client's name as a pink byline after it, a summary, fact chips, and "See more" with
the arrow. The right side has two screenshots fanned out and running off the edge, on a 25% pink
tint in the light theme and on the plain card in the dark one, where a tint turns a muddy mauve.
Client sites always appear in their light theme. The card never repeats a screenshot the hero
above it already shows.

### Windows (/free-stuff)

Each free thing is shown where it lives, drawn in CSS: hairline and quiet, never a shadow. A
window is the surface color with a 1 px border and 0.75rem corners, its screenshot under a 2rem
bar, its caption under that. The screenshot is a link to the same place as the caption's action,
hidden from assistive technology and the tab order, so each thing is announced once.

- **Browser window:** for a tool that runs in the browser. The bar is the window's own surface
  over a hairline, with three 0.625rem dots in the border color and an address pill showing the
  tool's real host: small muted text on the page color, 0.375rem corners, truncated if it runs
  long.
- **Application window:** for an application on the computer. The bar is graphite with paper text
  on light, and the page's graphite (`--bg`) on the darker window surface in dark, so it never
  reads as a browser window; three dots in muted gray at 60%, then the application's name, small
  and medium weight.
- **Editor:** the theme's own window is its screenshot, the editor it colors, cropped from the top
  left to about ten lines of code (9:4 from 1024 px), so it ends near where the pixel field beside
  it does.
- **Cropped screenshot:** a window is too small for a whole application, so its screenshot is
  enlarged (140 to 190%) about one point and clipped by the window, showing one part a visitor can
  read at that size: a task list, a bill's split, the sounds, what is held and saved. Its `sizes`
  allow for the enlargement. It stays cropped from the top unless the crop names another edge.

### Window caption (/free-stuff)

Under every window and on the pixel field's plate, 1rem in from the sides. The name (1.25rem,
bold, tight) sits on one line with a muted "Source code" link beside it, small and underlined in
the border color, turning to the text color with an `--accent-edge` underline on hover. Then the
one-line summary, muted. A tool the PageSpeed Worker measures adds a small muted line in tabular
figures saying how soon it shows on a phone and when Google said so. The caption ends, pinned to
the bottom, on the one action: rose text, semibold, with the arrow, underlined 2 px in
`--accent-edge` on hover. An action that opens the thing on its own site turns the arrow 45
degrees up. Every link is at least 2.75rem tall.

### Pixel field (/free-stuff)

The game, shown as its own pixel art rather than in a window: the screenshot fills the field,
16:9 and square from 1024 px, with its pixels kept square (the Whole Pixel Rule). A 4 px frame
holds it with 0.75rem corners: graphite in the light theme, graphite raised in the dark one. Its
caption is a plate in the other theme (`.frame`, the photo frame's flipped tokens): on phones a
strip across the bottom of the frame, and from 640 px a plate up to 20rem wide with 0.5rem
corners, set 1rem in from the field's bottom left corner.

### Tompel (/free-stuff, /deskmate, the error page)

Deskmate has no window of its own: Tompel, the sprite Deskmate's own code draws, sits on top of
Hindsight's title bar at the size he sits on a screen, the way he sits on windows in life.
Deskmate's name, one line, its summary, its rose action and its source link follow the
application windows under a hairline. When that action is pointed at or focused, Tompel hops:
0.75rem up in the first 35% of 500 ms, easing out, then down faster, easing in, so he lands
rather than floats. Only with no-preference for reduced motion; otherwise he sits still.

On /deskmate (`src/lib/Tompel.svelte`, one pose of the sheet at a whole multiple set by `--zoom`)
he sits on each window, feet on its edge: at 4x on the one that lists what he does, then typing,
looking, and washing. His windows are frames with three dots in a title bar and no name. Between a
sentence being typed and the chips it turns into, he's the one thing in the way: "key" on
`--surface`, "click" on pink. The cursor blinks and he stomps while that row is
pointed at, with motion allowed; nothing on the site moves on its own for longer than it takes to
arrive, except the site checker's wait screen. On the error
page he looks for what was in the dashed spot: 3 px, `--control-border`, a photo's corners.

### Download sheet

`src/lib/DownloadSheet.svelte`, on the letter's surface, straight. The heading, one bold line saying
what the system will ask the first time and why, then the systems side by side from 1024 px: the
system's name and a muted note, its primary button (on one line across the row), and directly under
it the first-launch step. Extra formats and install commands wait behind a native `<details>`,
"Other versions", in pink with the arrow turning down when open. On phones a filled note says the
files are for computers. A muted line of links to all releases, full steps and the source closes
it. Honk puts a sticker on its corner; Deskmate adds what each system needs to let him see typing,
under a hairline.

A mod's page has no systems to choose between, so it doesn't use this sheet: getting the mod is the
first of its install steps.

### Gleaner's alert (/mods, /mods/gleaner)

`src/lib/gleaner/Alert.svelte`. A mod has no screenshot worth faking, so what it puts on the
player's screen is set in plain type, in the mod's own words: a frame with a pink dot and the
alert's title at 1.5rem bold, one muted line, then a ruled row per carcass (name, when it rots, why)
and the hint under them. On /mods the whole frame is the link to the mod's page, named by the
sticker on its corner; on the mod's page the sticker holds the measured cost. The frame and the
sticker both travel between the two.

### A carcass's life (/mods/gleaner)

One carcass from death to rot, as a line across the desk: 3 px in `--control-border`, from the
column's left edge off the right of the screen from 1024 px, and down the page on narrower ones.
Four stops, each a 1.125rem dot in the same gray with a ring of the page color, its time at 1.25rem
bold and a muted line. Gleaner's own stop is a pink sticker lying over the line, tilted 1 degree,
graphite text on pastel pink in an `--accent-edge` rim. One stop in pink: the Vein Rule's mark.

### Install steps (/mods/gleaner)

A sheet under one muted line on what the mod needs: get it, turn it on, forget about it, side by
side at 1.1 : 1 : 1 from 1024 px and one above another on narrower screens. Each step's number is
in a 2.5rem ring beside its heading, 1.875rem bold (1.5rem from 1024 to 1279 px); the third
ring is filled pink, since that step is the mod's job.

- **Get it:** the Steam Workshop (the primary button once its address is set, a muted line until
  then) and the zip (primary until then, secondary after), then Harmony, all releases and the
  source as underlined links.
- **Turn it on:** the two ways, one line saying to tick it in the mod list, then the mod's row in
  that list, drawn plainly and hidden from screen readers: a bordered row with a ticked box
  (`src/lib/gleaner/Tick.svelte`) and the name. No checkbox to press: it's a picture of one.
- **Forget about it:** three ruled lines.

The sample setting beside "Every setting says what it costs" is a frame with the same tick.

### Roadmap sheet (/mods)

What each mod has out, what's next and what's later, kept in step with its milestones by hand. One
sheet per game, labeled for the game, holding each mod: its name as the sheet's heading and one
muted line, the pink primary with the arrow across from them, then three lanes side by side from
768 px. A lane's label is 1.125rem bold with its version after a middle dot when it has one, over a
3 px line: the current lane's label and line in pink, the others in the text color over `--border`.
Under it a ruled list. A link to every milestone on GitHub follows, then Ludeon's notice, small and
muted.

### Game mods (/mods, /mods/gleaner)

Mods sit under Freebies: /free-stuff leads to /mods from under its games, /mods holds one section
per game labeled for the game, and each mod has its own page. The site has no breadcrumb; each page
leads back up from its end (a mod's page to /mods and /free-stuff, /mods to /free-stuff), and says
where it sits in BreadcrumbList structured data. The game's notice closes the game's roadmap sheet on
/mods and the help section on a mod's page, as one muted small paragraph,
spaced well apart from what's above it: in view, but quiet.

**The Ludeon Rule.** Ludeon's license for RimWorld mods sets rules for every page about one.
No page title or address starts with "RimWorld" (naming the game a mod is for is fine, and so is
a section heading that groups mods by game); it's
always spelled RimWorld, never Rimworld or RIMWORLD. Ludeon's non-endorsement notice appears in
small print with every RimWorld mod, on its page and wherever the mod is listed. No art from the
game, and nothing asks for donations.

### Chips

- **Fact chips:** pills with a pink outline (deep rose on light backgrounds), 0.875rem text,
  0.25rem by 0.75rem of padding, on work cards. They're facts, not filters, so they
  have no states.

### Navigation

Three text links in the header beside the logo, "Services", "Freebies" and "Contact", small,
medium weight and muted, turning to the text color on hover, each at least 2.75rem tall. There's
no active state. On phones all three take their own row under the logo; there's no menu, since a
menu would need a script. A pink skip link sits off screen and drops in from the top on focus.

### Inline links

Text links are underlined 2 px thick and 4 px below the text, in pink (deep rose on light
backgrounds and inside frames), and turn rose text on hover. Action lines ("See more", a card's
action) are rose text with the arrow, which moves 4 px right on hover.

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

- **Do** lay the home page out as a desk: the letter in the middle, frames around it, stickers
  under it, each a little off straight, with soft shadows.
- **Do** give a desk object the other theme's surface when it should stand apart from the letter
  (frames, sticker rims), and flip the tokens inside it.
- **Do** build a page about one thing as the desk with that thing opened on it, around its own
  objects, and end it with three more photos (ours) or the contact letter (a client's).
- **Do** keep panels to the pages in the Slab Rule, with the content between them in the 64rem
  column.
- **Do** give a price row whose kind we've built a rose "See one we built" link with the arrow,
  anchored to its entry in the work column.
- **Do** show work outside the desk as a fanned pair of real screenshots: wider behind at top
  left, narrower in front at bottom right.
- **Do** set section headings with `sectionHeading`: a real heading in sentence case, a clear size
  step above the text under it.
- **Do** put a byline after its heading, never above it.
- **Do** lead every contact point with email: the pink "Email us" button and the address, with a
  quiet line offering a direct message under them.
- **Do** use the drawn arrow (`Arrow.svelte`) wherever a link points onward.
- **Do** use real screenshots as the imagery, each in the theme that matches the visitor (or
  light, for client sites), with its width and height set so the page doesn't jump.
- **Do** check every new color pairing against every surface it sits on, including raised cards
  inside a panel in the dark theme, frames and stickers.
- **Do** keep focus visible on every surface: pink on graphite, graphite on light surfaces, and
  the frame's text color inside a frame.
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
- **Do** show a free thing where it lives: a browser tool in a browser window with its real
  address, an application in a graphite-barred application window, each screenshot cropped to
  one part a visitor can read at that size.
- **Do** draw pixel art with `image-rendering: pixelated`, at a whole multiple of its size.
- **Do** show a mod without pictures by setting its own words in type, as the alert does, and
  drawing what it does, as a carcass's life does, with the mod's own stop as the one pink mark.
- **Do** put Ludeon's non-endorsement notice in small muted print with every RimWorld mod, on its
  page and wherever it's listed, and spell the game RimWorld.

### Don't:

- **Don't** use pink as decoration: no pink backgrounds or borders that don't mark something, and
  no second accent color.
- **Don't** light pictures from behind with a glow or radial gradient. The desk's dots are the one
  background pattern.
- **Don't** put a small uppercase label, eyebrow or kicker above a heading.
- **Don't** type arrows or chevrons as characters.
- **Don't** use `#000000` or a pure black and white palette. Graphite is `#2b2b2b`.
- **Don't** put white text on pink, or pastel pink text or lines on a light background.
- **Don't** use pink for focus inside a photo frame; it takes the frame's text color there.
- **Don't** add gradient text, stock 3D shapes, logo walls, "trusted by" strips, invented
  metrics, rows of icon cards or a values grid. Values are stickers on the desk.
- **Don't** write a paragraph where one line will do.
- **Don't** add autoplaying full-bleed media, scroll-jacking, or type sized to show off.
- **Don't** use a hard offset shadow anywhere. Shadows are soft and blurred.
- **Don't** give cards, buttons, rows or panels drop shadows off the desk. Only loose screenshots
  cast them there.
- **Don't** add a second typeface, inline styles, `data:` URLs, scripts, or anything loaded from
  another domain.
- **Don't** fill an emphasized figure with pink or set it in pink; underline it.
- **Don't** show scores as gauges or in traffic-light colors. Code rose marks a problem figure,
  nothing else.
- **Don't** make a check's own button pink beside a result; the result's main action is.
- **Don't** let pixel art blur: never smooth it, and never scale a sprite by a fraction.
- **Don't** start a page title or an address with "RimWorld" (a section heading grouping mods by
  game is fine), use art from the game, or mention donations on a page about a RimWorld mod.
- **Don't** fake a screenshot a mod doesn't have.
