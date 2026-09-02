# The Vicious website — site audit

Audited 2026-09-02 against commit `6a32645`. Next.js 16 (App Router),
next-intl EN/AR with RTL, 49 files, 2,637 lines, 10 routes.

Vocabulary: **AUDITED**, **TESTED**, **NOT TESTED**, **BLOCKED**.

---

## Pages

| Route | Source | State |
|---|---|---|
| `/[locale]` | live roster + hardcoded sections | Live |
| `/[locale]/teams` | `public_teams` | Live — 13 divisions |
| `/[locale]/teams/[slug]` | `public_teams` + `public_players` | Live |
| `/[locale]/players/[slug]` | `public_players` | Live — 47 players |
| `/[locale]/news` | Meta Graph / X, falls back to mock | **Fallback only** — no credentials configured |
| `/[locale]/about` | static copy | Live |
| `/[locale]/leadership` | `data/leadership.ts` | Hardcoded |
| `/[locale]/partners` | `data/partners.ts` | Hardcoded |
| `/[locale]/contact` | — | **UI only, no backend** |

Five of nine pages read live data. Four are hardcoded or stubbed.

## The bug this audit was written for — FIXED

The database held 48 players and zero teams. `getRoster()` treated the
roster as all-or-nothing: it used Supabase if the query returned anything,
and fell back to `data/*.ts` only if it returned nothing. 48 players is
"anything", so:

- `/teams` mapped over an empty array and rendered an empty grid
- `generateStaticParams` in `teams/[slug]` returned `[]`, so every team
  URL 404'd
- `TeamsPreview` on the homepage rendered nothing
- no error was thrown, nothing appeared in a log

The lesson worth keeping: **all-or-nothing fallback does not protect you
from the failure that actually happens.** It handles "the database is
down", which is rare and loud. It does not handle "the database is half
full", which is the normal state of any system somebody is still
populating, and which fails silently.

Fixed in three places — see `../../vicious_os/docs/VICIOUS_STACK_STATUS.md`
§3.1. In this repo specifically:

- `services/roster/SupabaseRosterRepository.ts` reads `public_teams` and
  `public_players` rather than base tables
- `types/index.ts` — `Player` carries `game`
- `services/roster/index.ts` — per-collection fallback, and
  `deriveTeamsFromPlayers()` rebuilds the divisions if teams are ever
  empty again

`deriveTeamsFromPlayers` is a safety net, not the fix. The fix was seeding
the teams. It exists because the same failure should not be able to
recur silently, and because a roster is one referential graph: falling
back to mock teams while keeping live players would dangle every
`teamId`, which is worse than an empty page because it looks fine.

## Verified

**TESTED** — `tsc --noEmit` clean. `next build` exit 0, 107 static pages.

**TESTED** (at the data layer, by direct query) — `public_teams` returns
13 rows with valid slugs; `public_players` returns 47, all carrying a
`team_id`.

**NOT TESTED** — this site rendering those rows. No environment available
during the audit had both this code and network access to the Supabase
host. Run `npm run build && npm start`, open `/en/teams`, expect 13.

**BLOCKED** — deployment. `thevicious.net` serves an "under construction"
holding page; this site has never been deployed there. The August handoff
deck lists "Connect domain + deploy to Vercel" as open, and it still is.

## Open items

1. **Not deployed.** Everything above is invisible until it is.
2. **Contact form has no backend.** `components/ContactForm.tsx` is a UI
   stub. Wire it to Resend, the same way the Pyramids Queue site does.
3. **News is fallback content.** `MetaGraphNewsRepository` and
   `XNewsRepository` are written and tested but have never had
   credentials. Meta needs a Business app and a long-lived Page token; X
   needs a paid tier. Decide, or drop X and say so on the page.
4. **No player photographs.** 0 of 48 players has `personal_photo_url`
   set, so every card renders a `PlaceholderBox`. Upload path exists.
5. **No team logos.** Same, for 13 teams.
6. **Leadership, partners and achievements are hardcoded** in `data/`.
   They should come from Vicious OS like the roster does.
7. **Merchandise is invisible.** The table, RLS, bucket and admin screen
   exist with one row in them. No page reads it.
8. **`teams.country` is never rendered.** It is populated from modal
   nationality, and PUBG Mobile's is genuinely multinational, so the
   derived value there is low-confidence. Harmless today because nothing
   displays it — worth knowing before something does.
