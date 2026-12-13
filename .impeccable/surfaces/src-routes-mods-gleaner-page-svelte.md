---
version: 1
slug: 'src-routes-mods-gleaner-page-svelte'
primary_target: 'src/routes/mods/gleaner/+page.svelte'
related_targets: ['src/routes/mods/+page.svelte']
---

# /mods/gleaner (with /mods)

Scope: two new pages inside the established itrium.id world. Mode: Persuade (a free item's page and its index). Audience: RimWorld players looking at a free mod; job: learn what it does, trust it with their game's performance, get it. Constraints: Ludeon's EULA (no "RimWorld" in titles or paths, exact spelling, the non-endorsement notice in quiet small print, no Ludeon art, no donation mentions), no screenshots exist and none are faked, no scripts. Hierarchy: Freebies, then Game mods, then RimWorld, then Gleaner; the site has no breadcrumb, so the place is shown the way Policy pages show theirs: links back at the end and the closing panel's way onward, plus BreadcrumbList structured data. Unresolved: the features after detection are designed, not shipped; the copy describes the design.

First built unattended inside a subagent, which took the roll's lead itself. On 2026-12-13 the owner saw the decision page (seed:c8de28dee9d8a677) and chose the install path over the alert ledger and the with-and-without comparison, steering it to show the Steam Workshop route beside the zip in steps one and two.

## Direction contract

THESIS: Get it, turn it on, forget about it: the page opens on the install path, and the third step is Gleaner's job. It refuses the generic mod page (banner image, feature bullets, download button at the bottom) by making getting the mod the opening, with what it does as the last step.
OWN-WORLD: The site's Rhodonite: graphite and paper, one pink, Plus Jakarta Sans, the .band panel, hairline ruled lists, fact chips with a deep rose outline, flat cards. The one new object is the rot ruler: a hairline track with stops, the Gleaner stop marked in pink.
STORY: Carcasses rot because nobody notices; Gleaner notices on the game's own tick, allows what is safe, and lists the rest with why. It costs about 19 nanoseconds per carcass and touches no saves. Get it from the release zip (or the Workshop, once set); report bugs on Discord or GitHub.
FIRST VIEWPORT: The hero panel: title, pink tagline, one-paragraph pitch; under them, inside the panel, three steps across from 1024 px (stacked on phones) under a 2 px hairline. Step one, Get it: the Steam Workshop (its button once the address is set, a coming-soon line until then) and the zip from GitHub, with releases and source links. Step two, Turn it on: from the Workshop (nothing to copy) and from the zip (into the Mods folder), then tick it in the mod list, with the mod's row drawn plainly. Step three, Forget about it, its heading in pink: three ruled lines. The rot ruler follows the panel as its own section, step three up close.
FORM: The install path, the second of three dealt structures, chosen by the owner. seed:c8de28dee9d8a677
FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
