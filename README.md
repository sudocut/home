# sudocut/home

The website of SudoCut, a media research lab that uses AI, and the design system
behind it. Served at `company.sudo-cut.com`.

Not the account app: sign-in, Account and Billing live in
[`sudocut/web`](https://github.com/sudocut/web) at `www.sudo-cut.com`, and the
public API at `api.sudo-cut.com`. Strategy and meeting logs live
in [`sudocut/meta`](https://github.com/sudocut/meta).

## Routes

| Route | What it is |
|---|---|
| `/{en,ko}` | The lab: statement, our channels' numbers, three scrolling bands (our channels, recent uploads, partner channels), the three research tracks |
| `/research` | The three tracks — what is studied, where it runs in the API, what is published |
| `/work` | Our channels and the channels our editing line works on, with dated numbers, and the published findings |
| `/api` | What the public API does, getting a key, quickstart, pricing, reference links |
| `/about` · `/team` · `/contact` | History from product to lab · the founders (`/en/team` is the namecard QR target) · email |
| `/terms` · `/privacy` | `content/legal/` — URLs fixed, quoted by the Google OAuth consent screen and `sudocut/web` |
| `/pricing` · `/help/**` | Removed; 307 to `/api` and `/` (`next.config.ts`) |

---

## Layout

```
brand/      the brand system — tokens, logo, voice. The only place brand values live.
design/     design rounds: brief → generate → rank → verdict → repeat
tools/      five zero-dependency scripts that run the loop
app/ src/   the Next.js site
```

## Quickstart

```bash
pnpm install
pnpm dev                 # site at http://localhost:3000
```

## Design authority

When two sources disagree, the higher one wins. This order is settled — see
[`brand/BRAND-KIT.md`](brand/BRAND-KIT.md).

1. **`meta/strategy/soul.md`** — the constitution. Never overridden.
2. **`sudocut/web` shipped Round 6** — the visual system of record.
3. **`brand/reference/option-h-*.pdf`** — an early exploration. Ideas, not values.

The rules that get things rejected: **one point color** (cobalt marks the single
required action, at most once per view), a **closed palette**, **three typefaces**
(Hahmlet · SUIT · Jost), **`radius: 0`**, **hard offset shadows with zero blur**,
and **Korean-first**. Full list: [`design/CONSTITUTION.md`](design/CONSTITUTION.md).

**Never hardcode a color, font, radius, shadow, or easing.** Everything routes
through `var(--sc-*)` from `brand/tokens/`. Change a value there and run:

```bash
node tools/build-tokens.mjs
```

## Design rounds

We don't design the site by argument. Each round asks one question, answers it
with variants built by **different models** (Opus, Fable, GPT, Kimi), ranks them
**blind**, and writes a verdict that becomes the next round's brief.

```bash
bash tools/new-round.sh              # scaffold the round
$EDITOR design/rounds/r1/BRIEF.md    # say what to design
node tools/generate.mjs r1           # fan out to every available model
node tools/verify-round.mjs r1       # enforce the constitution
bash tools/serve.sh                  # rank blind at the printed URL
$EDITOR design/rounds/r1/VERDICT.md  # what the next round must do
```

`r1` is written and ready to run. Full protocol: [`design/README.md`](design/README.md).

Variants that invent a color or round a corner are rejected mechanically before
you ever see them — so ranking only ever judges *design*, never compliance.

## Scripts

| | |
|---|---|
| `pnpm dev` / `build` / `start` | the site |
| `pnpm lint` / `typecheck` | biome + tsc |
| `pnpm tokens` | regenerate `tokens.css` from `tokens.json` |
| `pnpm design:new` / `generate` / `verify` / `board` | the round loop |

## Status

Reorganised from the product's marketing site into the lab's site in 2026-12
(founder decision). That reorganisation is a founder decision, not a design round: it
reuses the existing page shells and tokens.

The home statement — public line and mission — is the founders' wording,
verbatim, and is English in both locales by their choice. Since 2026-12-13
the home page and `/work` name our channels and the channels our editing line
works on (founder decision, replacing the 2026-12-12 "no names" ruling;
constitution D13). Findings on `/work` are still only ones this site had
already published. The Terms and
Privacy rewrites went out with the founders' go-ahead and are open for their
review afterwards; they are not legal advice.

### Known issues

- **Fonts are unsubsetted.** `Hahmlet-Variable.ttf` is 3.4 MB and
  `SUIT-Variable.woff2` is 612 KB, copied as-is from `sudocut/web` where they were
  only ever used in local mockups. That is far too heavy for a production page and
  will hurt first paint. Both need subsetting to the glyphs we actually use and
  conversion to WOFF2 before launch.
- **Logo vectors are reconstructed**, not official — rebuilt from the published
  geometry. Exact, but replace them if the originals turn up.
- **Creator management applications are closed on this site, not at Google.**
  Every link to the Google Form was removed, but the form itself and its
  responses (personal data) still exist. Close the form, and delete responses
  once each application is answered — the Privacy Policy now promises that.
- **The one published figure is the founders' own.** `4–6h → 1h` on `/research`
  was measured on a channel the founders operate, with the former web editor,
  and is labelled so. It is carried over from the old `/about`, not re-measured.
- **Channel numbers are a dated snapshot.** `src/content/showcase.json` and
  the images in `public/showcase/` are written by
  `node tools/snapshot-channels.mjs --showcase <showcase data.json URL>` (the
  URL is not kept in this repository). Re-run it and redeploy to refresh; the
  page shows the date the snapshot was taken.
- **Two partner channels have no avatar clearance.** 날계란 and 김계란의 무병장수
  show a monogram until `brand/reference/channels/SOURCE.md` records the
  owners' permission.
- **The YouTube logo is unused.** The integration band was removed on
  2026-12-13; `public/brands/youtube/` is kept unmodified (constitution D13).
- **No `Accept-Language` negotiation.** `/` always redirects to `/en`
  (constitution D5), so a Korean visitor lands on English and has to switch.
  Adding negotiation needs a root `middleware.ts`.
