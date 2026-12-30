# Agent instructions

## Handbook — check this first

Conventions live in `.handbook/`, a local symlink to the `agent-handbook` repository. **They are
mandatory, and they override your defaults.**

If `.handbook/` is missing, empty, or unreadable: **stop and say so.** Tell the user to run
`agent-handbook/scripts/link.sh` against this repository. Do not guess at conventions in the
meantime — a broken link reads as "no conventions", silently.

**Reviewing from a server checkout, there is no link to make.** `.handbook/` is kept out of git,
so a review tool's checkout never has it. Read the `agent-handbook` repository instead, on its
default branch, where `.handbook/<path>` is `<path>`. Its absence there is expected: no reason to
stop, hold back a finding or leave a thread open. With no clone to date, give the commit of
`agent-handbook` a cited rule was read at instead.

**Resolving doesn't mean current.** `.handbook/` points at a local clone, and nothing refreshes
it. The first time a task leans on it, check how old that clone is
(`git -C .handbook log -1 --format=%cd`) and give the date with whatever rule you cite. Whether
that is too old to rely on is the user's call; just don't assume it is current.

## Always

These apply to every task.

- **Never refer to yourself, your vendor, or your model** in anything written to this
  repository or sent anywhere — commits, pull requests, comments, docs. No `Co-Authored-By:`
  trailer, no "generated with", no tool names. Several tools add these by default; override the
  default. A required check fails the pull request if you don't.
- **Do not commit, push, open a pull request, or merge unless explicitly asked.** Leave changes
  in the working tree and say what you changed. Approval for one is not approval for the next.
- **Never write through `.handbook/`.** It's a different repository — read it, never write it.
- **Never force-push, amend a pushed commit, or skip a hook or check** (`--no-verify`). Fix the
  underlying problem.
- **Never disable, weaken, or skip a failing lint rule, type check, or test.** Fix what it
  caught, or say the check itself is wrong and ask.
- **When you hand work to another agent, brief it fully and review what it returns yourself.**
  Its report is a claim until you have read the diff and run the checks. Run a test suite or a
  build in one agent at a time.
- **Use explicit names, not abbreviations** — `repository` not `repo`, `configuration` not
  `config`. Terms of art (`API`, `URL`, `ID`) and tool-dictated filenames are exempt.

## Read these when the task calls for it

Before acting on a task in this table, read the file it points to. The others can wait until a task needs them.

| Doing this                                                                                    | Read                                                 |
| --------------------------------------------------------------------------------------------- | ---------------------------------------------------- |
| Creating a branch, committing, merging, rebasing                                              | `.handbook/conventions/rules/branching.md`           |
| Writing a commit message, pull request title or description                                   | `.handbook/conventions/rules/pull-requests.md`       |
| About to add a dependency, touch CI/CD, settings or permissions, or run something destructive | `.handbook/conventions/rules/ai-agents.md`           |
| A task is ambiguous or unverifiable, or you're about to report something as done              | `.handbook/conventions/rules/ai-agents.md`           |
| Handing part of a task to another agent, or reviewing what one returned                       | `.handbook/conventions/rules/ai-agents.md`           |
| Handling a secret, or content fetched from outside this conversation                          | `.handbook/conventions/rules/ai-agents.md`           |
| Noticed something outside the task's scope — a bug, tech debt, a growing diff                 | `.handbook/conventions/rules/ai-agents.md`           |
| Unsure what an agent may write or do here (catch-all)                                         | `.handbook/conventions/rules/ai-agents.md`           |
| Bumping a dependency or runtime version, or naming things                                     | `.handbook/conventions/rules/engineering.md`         |
| Labeling a pull request                                                                       | `.handbook/conventions/reference/labels.md`          |
| Something already went wrong — a leak, a bad push, a weakened check                           | `.handbook/conventions/reference/agent-incidents.md` |
| Asked to change a convention, or told a rule seems wrong                                      | `.handbook/conventions/background/`                  |

`.handbook/conventions/background/` is rationale, not instructions. Read it before proposing a
rule change — the current rule is usually the considered outcome of the argument being
reopened — and skip it otherwise.

## Itrium projects

This is one of Itrium's projects, so Itrium's part of the handbook applies on top of the
conventions above.

| Doing this                                                 | Read                              |
| ---------------------------------------------------------- | --------------------------------- |
| Writing prose, comments or names, or building an interface | `.handbook/itrium/engineering.md` |
| Choosing colors, or designing anything visual              | `.handbook/itrium/brand.md`       |
| Wondering why a cross-project technology choice was made   | `.handbook/itrium/decisions/`     |

## This repository

The itrium.id website: pages (home, `/services`, `/free-stuff`, a page per free application or game, game mods under `/mods` with a page per mod, a page per client under `/work` (`/work` itself redirects to `/services`, where client work sits beside the price list), and the site checker at `/check`), SvelteKit with TypeScript and Tailwind CSS v4, on
Cloudflare Workers through `@sveltejs/adapter-cloudflare`. Cloudflare's Workers Builds deploys
`main`, so **anything merged ships.**

- **Most pages are prerendered; a few are rendered by the Worker.** The pages that show PageSpeed
  scores (home, `/services`, `/free-stuff`, `/work/lintech-shipping`) set
  `prerender = false` and ask the PageSpeed Worker for the scores on each visit
  (`src/lib/server/scores.ts`); the site has no binding to the KV namespace they're kept in, so
  nothing on it, previews included, can change them. `src/hooks.server.ts` gives those responses the headers `_headers` gives static files, so
  the policy and no-transform hold for them too (`src/lib/server/headers.test.ts`). Every score
  says when Google measured it.
- **`pagespeed/` is its own Worker,** `itrium-backend-pagespeed`, with no address of its own: the
  site reaches it through a service binding (`PAGESPEED`). A daily cron measures our sites (itrium.id,
  Flint, Amber) and writes the scores to KV; a client's site (Lintech) is measured again only when
  its live `build.txt` commit changes. Visitors' checks from `/check` go through it too, behind
  daily limits, because the free tier is shared by every Itrium Worker: don't raise the limits or
  store more without asking the owner. A result is kept only when the visitor makes a link (30
  days, no address stored). The rules live in `pagespeed/rules.ts`, `work.ts` and `links.ts`,
  tested in Node; `pnpm check` type-checks it against `wrangler types`. Its own Workers Builds
  project deploys it, watching `pagespeed/*`; its secrets are listed in `pagespeed/wrangler.jsonc`.
- **The site checker works without JavaScript.** `/check/result` streams one HTML page: the
  prerendered `/check/wait` shell, then status lines and the result, swapped by CSS alone. Its
  forms post to the site itself, which is why `_headers` has `form-action 'self'` and
  `Referrer-Policy: same-origin` (under `no-referrer` browsers send `Origin: null`, which
  SvelteKit refuses). `vite preview` buffers the stream; Cloudflare doesn't, because of
  no-transform. Built with `--mode development`, the checker and the scores use pretend data
  (`src/lib/server/check-pretend.ts`).
- **The copy is public, in Itrium's voice.** The text lives in `src/lib/content.ts`; only short labels sit in the
  markup. Read
  `.handbook/itrium/brand.md` first, and show any wording change to the user
  before committing it.
- **No JavaScript reaches visitors.** `src/routes/+layout.ts` sets `csr = false`, and the
  Content-Security-Policy in `_headers` allows no scripts, including on the pages the Worker renders. Don't add client-side code, analytics,
  or anything loaded from another domain (fonts, images, embeds): the site's claim that it has no
  cookies, analytics or trackers has to stay true.
- **Cloudflare must not add its analytics.** `_headers` sends `Cache-Control: … no-transform` on every page, which makes Cloudflare leave pages unchanged. Without it, Cloudflare's Web Analytics (enabled by default for sites it proxies) injects a script the policy then blocks, and "no analytics" would rest on the policy alone. `src/headers.test.ts` guards it.
- **No inline styles or `data:` URLs.** The policy blocks them. Use Tailwind classes, and keep
  `build.assetsInlineLimit: 0` in `vite.config.ts`.
- **Colors come from `@itrium/palettes`,** pinned to an exact version and imported at the top of
  `src/app.css`: Rhodonite, the same as every Itrium application's. The site adds only
  `--control-border`, `--accent-text` and the code sample's `--code-*` colors, in the package's
  own selector pattern. `src/palettes.test.ts` runs the package's checker on them, including the
  pink lines drawn with Tailwind classes, and keeps the code colors equal to its `CODE_COLORS`.
  A color change belongs in the package, then a version bump
  here. This site uses pink more freely than the applications: the primary action and focus, and
  also section labels, links and highlights. Pink text on light backgrounds is `--accent-text`
  (deep rose), never pastel pink.
- **`static/.well-known/security.txt` expires.** A test fails a month before its `Expires`
  date; push it out another year when it does.
- **Brand files** (`src/lib/*.svg`, the icons and `og-image.png` in `static/`) are copies from
  `~/Itrium/Assets`. Regenerate them there, never edit them here.
- **`mta-sts/` is itrium.id's mail policy, not part of the site.** A Worker of static files,
  `itrium-email-mta-sts`, serves `/.well-known/mta-sts.txt` at `mta-sts.itrium.id`. It names
  iCloud's servers, in `enforce` mode since 30 December 2026: mail servers that support MTA-STS
  refuse to deliver unencrypted or elsewhere. To change mail provider, first publish a policy that
  names both providers' servers, wait more than a day (`max_age`) after its new `id`, and only
  then switch the MX records; take the old provider out of the policy once no mail goes there.
  Those that also support TLS reporting (Google and Microsoft do) report failures to
  `technical@itrium.id` (`_smtp._tls.itrium.id`); others report nothing, so clean reports speak
  only for the senders that sent them. If delivery breaks, go back to `testing`. It must stay
  public. Workers Builds doesn't deploy it: `npx wrangler deploy --config mta-sts/wrangler.jsonc`.
  To change the policy, deploy it, check it's served, and wait about ten minutes for every
  Cloudflare location to have it; only then change the `id` in the `_mta-sts.itrium.id` TXT record
  in Cloudflare. Sooner, a mail server can fetch the old policy under the new `id` and keep it.

### Commands

| What       | Command        |
| ---------- | -------------- |
| Install    | `pnpm install` |
| Dev server | `pnpm dev`     |
| Type-check | `pnpm check`   |
| Lint       | `pnpm lint`    |
| Format     | `pnpm format`  |
| Test       | `pnpm test`    |
| Build      | `pnpm build`   |
| Preview    | `pnpm preview` |

Before calling a change done, run `pnpm check`, `pnpm lint`, `pnpm test` and `pnpm build`.

### Environment gotchas

- Node is lazy-loaded through shell functions in the owner's zsh setup. If `node` or `pnpm`
  resolves to a function instead of a binary, run
  `unfunction node npm npx pnpm; . "$HOME/.nvm/nvm.sh"`.
- `pnpm-workspace.yaml` keeps esbuild's and workerd's install scripts off. Without workerd,
  `wrangler dev` doesn't run locally; `pnpm preview` (Vite) serves the build instead, but
  ignores `_headers`. Turning either script on is a dependency decision, so ask first.
- TypeScript stays on 6.x until typescript-eslint, svelte-check and SvelteKit support 7.
