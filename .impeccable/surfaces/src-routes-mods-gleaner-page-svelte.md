---
version: 1
slug: 'src-routes-mods-gleaner-page-svelte'
primary_target: 'src/routes/mods/gleaner/+page.svelte'
related_targets: ['src/routes/mods/+page.svelte']
---

# /mods/gleaner (with /mods)

Scope: two new pages inside the established itrium.id world. Mode: Persuade (a free item's page and its index). Audience: RimWorld players looking at a free mod; job: learn what it does, trust it with their game's performance, get it. Constraints: Ludeon's EULA (no "RimWorld" in titles or paths, exact spelling, the non-endorsement notice in quiet small print, no Ludeon art, no donation mentions), no screenshots exist and none are faked, no scripts. Hierarchy: Freebies, then Game mods, then RimWorld, then Gleaner; the site has no breadcrumb, so the place is shown the way Policy pages show theirs: links back at the end and the closing panel's way onward, plus BreadcrumbList structured data. Unresolved: the features after detection are designed, not shipped; the copy describes the design.

Ran unattended inside a subagent: no question tool, so the roll's lead was taken from the brief rather than chosen by the owner.

## Direction contract

THESIS: A carcass has two and a half days; the page is that clock. It refuses the generic mod page (banner image, feature bullets, download button) because there is no image, and shows the mechanism instead.
OWN-WORLD: The site's Rhodonite: graphite and paper, one pink, Plus Jakarta Sans, the .band panel, hairline ruled lists, fact chips with a deep rose outline, flat cards. The one new object is the rot ruler: a hairline track with stops, the Gleaner stop marked in pink.
STORY: Carcasses rot because nobody notices; Gleaner notices on the game's own tick, allows what is safe, and lists the rest with why. It costs about 19 nanoseconds per carcass and touches no saves. Get it from the release zip (or the Workshop, once set); report bugs on Discord or GitHub.
FIRST VIEWPORT: The hero panel: title, pink tagline, one-paragraph pitch, pink "Download Gleaner" plus "Source code"; under them, inside the panel, the rot ruler across the width (vertical on phones) with four stops from death to rot.
FORM: Structure 7 of 7 on the ordered list (the field log of one carcass's life), dealt as the lead. seed:1167f64b5ea8839a
FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
