---
version: 1
slug: 'src-routes-check-page-svelte'
primary_target: 'src/routes/check/+page.svelte'
related_targets: ['src/routes/check/result/+server.ts', 'src/lib/check/CheckResult.svelte']
---

# /check (the site checker)

Mode: Operate. Audience: potential clients (Indonesian small businesses, often on a phone) curious how their own site does, and anyone sent a result link. Job: type an address, wait, understand in plain words what their site costs its visitors, and act. Actions: ask us what it'd take (Threads, email, /services), make a link to the result (stored 30 days, only on request, explained beside the button), print, check another. Proof: Google's own measurement, shown beside itrium.id's live numbers. Constraints: no JavaScript (form posts, the result streams in as HTML); nothing stored unless a link is made; 5 checks per visitor a day, 250 Google calls a day for everyone; never invent a number, and say "couldn't tell" when Google's answer leaves something out.

Copy: approved by the owner on 2026-12-03 (tagline "What one visit to it costs your visitors."; "places" kept).

## Direction contract

THESIS: A result is a bill for one visit. The plain verdict sentence leads, and beside it the visit is itemized in what visitors pay: seconds waiting, megabytes of their own data, companies watching, places some people can't use, totalled with the speed score. It refuses PageSpeed's default of four score gauges over a wall of audits.

OWN-WORLD: Rhodonite as on every itrium.id page: graphite on off-white, Plus Jakarta Sans only, the address bar in a `.band`-style panel. The receipt is a white card on `--border` with dashed rules between lines, bold tabular numerals right-aligned, a solid graphite rule above the total. Pink marks only the main action and the one figure the verdict leans on (a thick pink underline, never a fill). No gauges, no traffic-light colors: a low number is said in words, rose text only where it marks the problem.

STORY: The visitor types their address and presses Check; the page holds them in a wait screen (their place in line, a small looping CSS animation, true web facts with light humor) until the result streams in. They read the verdict, compare their bill with itrium.id's, switch phone and computer, read the details below (scores with what each means, the companies named, what can't be used and by whom), and ask us, make a link, print, or check another.

FIRST VIEWPORT: Desktop 1440: header; the address bar panel (checked address, Check again, when Google measured it); below, a two-column grid: verdict sentence at about 44px on the left with three actions under it (Ask us, primary pink; Make a link; Print), the receipt card on the right (about 420px), Phone and Computer tabs in its head, itrium.id's bill as one muted line under the total. Phone: address bar, verdict, receipt full width, actions. Before a check: the same bar empty and focused-ready, with one line on what the check does and what's kept. Signature move: the itemized visit with our own bill beside it.

FORM: What one visit costs, position 5 on my ordered list of seven, dealt as the lead. seed:d5e5e21cf0b568a9

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
