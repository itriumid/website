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

<!-- impeccable:design-map -->

Name: itrium.id
Colors: primary: pastel-pink #febfca; neutral: graphite #2b2b2b; primary: deep-rose #c46475; primary: rose-text #a84d60; neutral: graphite-surface #352e31; neutral: off-white #f2f2f2; neutral: paper-surface #ffffff (+12 more in the sidecar)
Fonts: Plus Jakarta Sans Variable (display, display-long, headline, tagline, subheading, title, lead, body, button, small, verdict, figure, figure-total); ui-monospace (code)
Spacing: gutter-panel 0.75rem, gutter-phone 1.25rem, gutter-wide 2rem, card 1.5rem, card-feature 2.5rem, section 5rem, touch-target 2.75rem, content-width 64rem, panel-width 72rem, letter-width 40rem, desk-width 80rem, desk-dots 22px, frame-strip 15rem, sticker-rim 5px
Radius: focus 4px, sm 0.5rem, md 0.75rem, lg 1rem, xl 1.5rem, logo-tile 1.4rem, sticker 1.6rem, letter 1.75rem, full 9999px
North Star: "The Rhodonite Specimen"
Rules:

- The Vein Rule. Pink marks something: a link, the main action, focus, a name, or the way onward. Pink is the one accent: the primary button, the highlighter stroke, the sticker dots, link underlines.
- The Graphite Text Rule. Text on pink is graphite, never white. On light backgrounds pink text is rose text (`--accent-text`) and pink lines are deep rose (`--accent-edge`); pastel pink is never text or a line there.
- The Flipped Frame Rule. A photo frame takes the other theme: graphite #2b2b2b on the light desk, off-white #f2f2f2 on the dark one. Every token flips with it (text, muted, border, pink lines and text), it shows the other theme's screenshot, and focus inside it takes the frame's text color.
- The Every-Surface Rule. Contrast is checked on every surface text sits on: raised cards and rows inside a panel, frames and stickers included.
- The Two Borders Rule. `--border` is for lines nothing depends on: card edges, dividers, hairlines, the desk's dots. A button someone has to find gets `--control-border`.
- The One Typeface Rule. Plus Jakarta Sans does everything.
- The No Kicker Rule. A heading is the first thing in its block.
- The Desk Rule. The home page is a desk, not a slab: a dotted surface with the letter (a step off the desk, tilted a degree), photo frames around it and die-cut stickers under it, closing on the contact letter. A page about one thing we made or one client (/honk, /hindsight, /rhodonite, /tall-order, /deskmate, /mods, a page per mod, /work/lintech-shipping) is the same desk with that thing opened on it, and has no panels. The error page is the desk with a dashed empty spot.
- The Opened Photo Rule. Each page opened on the desk is built around its own subject's objects, never a shared set of feature cards: Honk's is its board, pads and keys; Hindsight's its timeline; Rhodonite's code in its own colors; Tall Order's its pictures and cards; Deskmate's Tompel on windows; Gleaner's its alert; a client's is their site and photos. Our own things can lie further off straight than a client's, which stays within about a degree and carries one sticker.
- The Slab Rule. /services, /free-stuff, the site checker and the legal pages keep to slabs: the site checker and the legal pages open with a panel, /services and /free-stuff close with one. /free-stuff opens on a plain header: its composition was locked by the owner on its decision page.
- The Ledger Rule. /services opens on its price list, not a panel: the ledger on the left from the 5xl edge, the work column's panel beside it to the 6xl edge.
- The Fanned Pair Rule. A work entry shows two screenshots fanned: the wider behind at top left, the narrower in front at bottom right.
- The One Line Rule. Text is as short as the job allows.
- The Soft Shadow Rule. Only loose objects cast shadows, always soft: the desk's letter, frames, stickers and logo tile, and loose screenshots. Never a hard offset shadow. Off the desk, cards, buttons, rows and panels are flat.
- The Problem Rose Rule. Code rose colors only a count or score that marks a problem.
- The One Figure Rule. A headline emphasizes one figure at most, the one its sentence leans on, with a 4 px `--accent-edge` underline.
- The Tabular Figures Rule. A number that lines up with others is bold, tabular and right-aligned.
- The Streamed Page Rule. A page that waits on work still runs no script. It answers with one streamed HTML response, and CSS (`:has`) shows the newest piece.
- The Whole Pixel Rule. Pixel art is drawn with `image-rendering: pixelated`; a sprite is a transparent PNG shown at a whole multiple of its size.
- The Ludeon Rule. Every page about a RimWorld mod follows Ludeon's license: no page title or address starts with "RimWorld" (a section heading grouping mods by game is fine), it's always spelled RimWorld, Ludeon's non-endorsement notice is in small print with every RimWorld mod, no art from the game, no mention of donations.
  Desk (home):
- Desk: the page background dotted in `--border` on a 22 px grid.
- Letter: `--surface` from @itrium/palettes (white on light, graphite surface on dark), with `--elevated` and `--border` for what sits inside it, 1.75rem corners, tilted 1 degree from 768 px. The logo tile is stuck on its corner with a 5 px ring in the text color.
- Photo frame: graphite on the light desk, off-white on the dark one, 1rem corners, an 8:5 screenshot, name and one muted line. Straightens and grows to 103% on hover, with motion allowed.
- Sticker: the page's own surface inside a 5 px rim in the other theme's color (graphite on light, off-white on dark), 1.6rem corners, a pink dot (deep rose on light) before the bold title. Freebies is the one link: a 2 px `--accent-edge` underline, an arrow, a hover fill of `--elevated`, a focus ring drawn inside the rim.
- Highlighter: on light, a solid pastel stroke under a graphite word; on dark, the word pink over a thin 40% stroke.
- Layout: phones, the frames are a sideways scroll-snap strip (15rem each); 768 to 1279 px, a wrapped row of thirds with the last row centered; from 1280 px, spread around the letter in a three-column grid, the stickers in one row under it.
  Opened photos (every page about one thing):
- Opening: the letter and, beside it, the page's main object; a photo that travels there keeps its side. From 1280 px it runs under the letter's edge and past the column, narrower it follows the letter. Title 6rem under six letters, 4.25rem longer, the name highlighted. Photo and letter travel from home (Honk, Lintech) and from /mods (Gleaner) in a view transition, 550 ms, without reduced motion.
- Sheet: the letter's surface, straight, for what is used rather than looked at: downloads side by side from 1024 px, Rhodonite's install, Gleaner's steps, a mod's roadmap, or a client's features grouped by who gains. Heading 3rem.
- Pad: a square on `--surface`, 1 px border, 1rem corners, hotkey and star muted at the top, name at the bottom; playing, an `--accent-edge` border and the palette's tint from the left, with the hotkey in the text color.
- Board: a frame of thirteen pads, five a row, two swiped rows on phones, filtered by radio buttons drawn as pills (chosen: pink with graphite text); it keeps its height and says it's silent.
- Timeline (/hindsight): a frame off the screen's right edge with 154 fixed bars; the chosen part in `--accent-edge` on the palette's tint between two handles; four radio buttons drawn as buttons move its start (500 ms, motion allowed).
- Editor (/rhodonite): a tab bar and a short file in real type and the `--code-*` colors, which `.frame` flips with the rest; the same file in the page's own theme behind it.
- Paint chip (/rhodonite): the letter's surface, 1rem corners, a 5:4 field of the color, its name, use and values; five a row from 768 px, two narrower.
- Game pictures (/tall-order): parts of the game's captures, pixelated; three level-up cards across the opening's edge; the elder in the game's dialogue box, graphite in both themes.
- Tompel's windows (/deskmate): frames with three dots and no name, Tompel on each at a whole multiple (2x to 4x); a sentence goes in one side of him, "key" and "click" chips come out of the other.
- Gleaner's alert (/mods, /mods/gleaner): the mod's own words in a frame, a ruled row per carcass, a sticker on its corner; on /mods the frame is the link.
- Empty spot (the error page): a 3 px dashed `--control-border` outline tilted 2 degrees, with Tompel looking.
- Palette stickers: each palette's dark colors, copied from @itrium/palettes and tested equal; the one place another palette appears.
- End: a free thing's page on what free means and three photos; a client's on how it measures, in a frame, beside the contact letter.
  Freebies (/free-stuff):
- Header: the title at display size, the introduction beside it from 1024 px; no opening panel. From 1024 px two columns run on: browser then games, computer then programmers; narrower, the four groups come in that order.
- Browser window: surface, 1 px border, 0.75rem corners; a 2rem bar over a hairline with three border-colored dots and the tool's real host in a muted pill on the page color.
- Application window: the same window under a graphite title bar (paper text on light; the page's graphite on the window surface in dark) with three muted dots and the application's name.
- Cropped screenshot: 8:5, enlarged 140 to 190% about one point so one readable part fills the window.
- Caption: the name with "Source code" beside it, a muted summary, then the one rose action with the arrow pinned to the bottom; the arrow turns 45 degrees up for a link to another site.
- Pixel field: the game's screenshot pixelated, 16:9 and square from 1024 px, in a 4 px graphite frame (graphite raised in dark), its caption a `.frame` plate in the other theme.
- Tompel: Deskmate's sprite at 1x on Hindsight's title bar; hops 0.75rem when Deskmate's link is pointed at or focused (500 ms, out up, in down), only without reduced motion.
- Game mods: under the games group, a hairline, then "Game mods" in bold, one muted line and a rose action with the arrow to /mods.
  Game mods (/mods, /mods/gleaner):
- Pages: the desk, opened on the alert. Each leads back up from its end, a mod's page to /mods and /free-stuff, with BreadcrumbList structured data and no visible breadcrumb.
- Roadmap sheet (/mods): one sheet per game, labeled for the game. Each mod: its name at 3rem, one muted line, the pink primary with the arrow across from them, then three lanes side by side from 768 px, each a 1.125rem bold label with its version over a 3 px line and a ruled list; the current lane's label and line are the pink ones. Then a link to every milestone.
- A carcass's life (/mods/gleaner): a 3 px `--control-border` line across the desk and off its right edge from 1024 px, down the page on narrower screens, with four stops; Gleaner's is a pink sticker with graphite text over it.
- Install steps (/mods/gleaner): a sheet, three steps side by side from 1024 px, each numbered in a 2.5rem ring, the third filled pink. Get it: the Steam Workshop (the primary once its address is set, a muted line until then) and the zip (primary until then, secondary after), with Harmony, releases and source as underlined links. Turn it on: the two ways, then the mod's row in the mod list drawn plainly with a ticked box (hidden from screen readers). Forget about it: three ruled lines.
- Ludeon's notice: one small muted paragraph under each game's roadmap on /mods and closing the help section on a mod's page.
  Elevation:
- Letter: shadow-2xl, black at 30% (0 25px 50px -12px)
- Frame: shadow-xl, black at 30%; the logo tile at 40%
- Sticker: shadow-lg, black at 25%
- Screenshot: 0 25px 50px -12px (front of a fanned pair at 0.3, behind at 0.25)
  Don't:
- Don't use pink as decoration, or add a second accent color.
- Don't light pictures from behind with a glow or radial gradient; the desk's dots are the one background pattern.
- Don't put a small uppercase label, eyebrow or kicker above a heading.
- Don't type arrows or chevrons as characters.
- Don't use `#000000` or a pure black and white palette.
- Don't put white text on pink, or pastel pink text or lines on a light background.
- Don't use pink for focus inside a photo frame.
- Don't add gradient text, stock 3D shapes, logo walls, "trusted by" strips, invented metrics, rows of icon cards or a values grid.
- Don't write a paragraph where one line will do.
- Don't add autoplaying full-bleed media, scroll-jacking, or type sized to show off.
- Don't use a hard offset shadow anywhere, or give cards, buttons, rows or panels a shadow off the desk.
- Don't add a second typeface, inline styles, `data:` URLs, scripts, or anything loaded from another domain.
- Don't fill an emphasized figure with pink or set it in pink; underline it.
- Don't show scores as gauges or in traffic-light colors.
- Don't make a check's own button pink beside a result; the result's main action is.
- Don't start a page title or an address with "RimWorld" (a section heading grouping mods by game is fine), use art from the game, or mention donations on a page about a RimWorld mod.
- Don't fake a screenshot a mod doesn't have.
  Map: node_modules/@itrium/palettes/dist/palettes.css
  Map: src/app.css
  Map: .handbook/itrium/brand.md
  Map: src/lib/styles.ts
  Map: src/lib/Arrow.svelte
  Map: src/lib/ContactActions.svelte
  Map: src/lib/
  Map: src/lib/DownloadSheet.svelte
  Map: src/lib/MoreFreebies.svelte
  Map: src/lib/check/
  Map: src/lib/DeskOpening.svelte
  Map: src/lib/honk/
  Map: src/lib/hindsight/
  Map: src/lib/rhodonite/
  Map: src/lib/tall-order/
  Map: src/lib/gleaner/
  Map: src/lib/Tompel.svelte
  Map: src/routes/+page.svelte
  Map: src/routes/honk/+page.svelte
  Map: src/routes/work/lintech-shipping/+page.svelte
  Map: src/routes/services/+page.svelte
  Map: src/routes/free-stuff/+page.svelte
  Map: src/routes/hindsight/+page.svelte
  Map: src/routes/rhodonite/+page.svelte
  Map: src/routes/tall-order/+page.svelte
  Map: src/routes/deskmate/+page.svelte
  Map: src/routes/mods/+page.svelte
  Map: src/routes/mods/gleaner/+page.svelte
  Map: src/routes/+error.svelte
  Full: .impeccable/design-full.md (read a section for its detail)
  Current as of 2026-12-30: design-full.md, this file and the sidecar agree. The home page is the desk, and every page about one thing is that thing opened on it, the error page an empty spot; /free-stuff shows each free thing where it lives and leads to /mods from under its games; /mods and /mods/gleaner open on Gleaner's alert and follow the Ludeon Rule; /services, /free-stuff, the site checker and the legal pages are still slabs; contact leads with "Email us" everywhere; the header's links are Services, Freebies and Contact, all shown on phones; /work redirects to /services#built.
