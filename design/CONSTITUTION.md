# Design Constitution

Rules that are **already decided**. No round may re-litigate these. A variant that
breaks one is not a bold interpretation — it is a spec violation, and
`tools/verify-round.mjs` rejects it before a human ever sees it.

**Authority order:** `soul.md` → `sudocut/web` shipped Round 6 → the archived
Option H exploration. A lower layer never overrides a higher one.

---

## S — from soul.md (the constitution)

| # | Rule | Since |
|---|---|---|
| S1 | **One point color.** Cobalt marks the single required action. At most **one per viewport**. Everything else is monochrome. | soul.md |
| S2 | **Every flow ends in one button.** A first-time user should not have to decide what to look at. | soul.md |
| S3 | **When in doubt, subtract.** Everything on screen competes with the one thing that matters. | soul.md |
| S4 | **Warmth, not sterility.** Paper is warm `#f1f1ec`, never clinical white. | soul.md |
| S5 | **Korean-first, English in parallel.** Any type decision that cannot set Hangul is disqualified. | soul.md |
| S6 | **Honesty over polish.** No hype. Never show a capability we don't have. Show the failures. | soul.md |
| S7 | **Expose the criteria.** Reviewable, restorable. Never a black box. | soul.md |
| S8 | **Understanding is the bottleneck.** Optimise for cognitive load, not feature count. | soul.md |

## W — from sudocut/web shipped Round 6

Source: `web/design/mockups/shared/bauhaus.css`, `body[data-round="6"]` — the layer
used by the selected *Bauhaus Timeline Proof* direction.

| # | Rule | Since |
|---|---|---|
| W1 | **Palette is fixed.** ink `#24292c` · paper `#f1f1ec` · panel `#fbfaf5` · cobalt `#1f55ff` · red `#ff3b2f` · yellow `#ffd523`. No other color exists. | 2026-07 |
| W2 | **Red and yellow are status only.** Error/destructive and warning/in-progress. Never decoration, never a second accent. | 2026-07 |
| W3 | **Three typefaces.** Hahmlet (display) · SUIT (UI/Korean) · Jost (numerals). Plus the system mono stack. Nothing else. | 2026-07 |
| W4 | **`radius: 0`.** No rounded corners except `50%` circles. | 2026-07 |
| W5 | **Shadows are hard offset, zero blur, zero spread.** `6px 6px 0` at rest, `9px 9px 0` on hover, paired with `translate(-2px,-2px)`. No blur, no glow. | 2026-07 |
| W6 | **Motion is 120–200ms `ease`.** Entrances 300–520ms. `prefers-reduced-motion` kills everything. | 2026-07 |
| W7 | **Derive colors with `color-mix()`** against existing tokens. Never hand-pick a hex. | 2026-07 |
| W8 | **Gradients only for the 76px hairline grid.** Never decorative. | 2026-07 |

## O — survives the Option H exploration

| # | Rule | Since |
|---|---|---|
| O1 | **Mark geometry:** bar 22x · gap 12x · line 4x · height 88x · width 72x. Clear space 22x. | 2026-07 |
| O2 | **Mark misuse:** never skew, rotate, recolor, outline, gradient-fill, or crowd. The cut line never moves or changes weight ratio. | 2026-07 |
| O3 | **Voice:** direct · numeric · editor-to-editor · never precious · shorter than you think. | 2026-07 |
| O4 | **Transitions are hard cuts. The brand never dissolves.** | 2026-07 |

## D — decided 2026-07-26

| # | Rule | Reverse by |
|---|---|---|
| D1 | `radius: 0` governs the company site too, not the ranking catalog's `14px`. | `--sc-radius` |
| D2 | Hahmlet is frozen as the display face. | `--sc-heavy` |
| D3 | The cut-point mark is adopted as the official mark. | delete `brand/logo/` |
| D4 | 양피지 warmth = warm paper + 76px grid. No *raster* texture. **Amended by D6** — a WebGL paper texture at the mandated settings is now permitted on top. | one `background-image` |
| **D5** | **English first, Korean second.** Reverses S5. | locale default |
| **D6** | **Paper texture shader allowed at mandated light settings only.** Amended 2026-07-27. | see below |
| **D7** | **`halftone-dots` is admitted as a foreground screen.** Two colours, ink on paper, never cobalt. Amends D6's "no other shader, ever". Decided 2026-08-18. | see below |
| **D8** | **The trust band flows.** One continuous marquee, the channel band only. Narrows W6. Decided 2026-08-18. | delete the keyframes |
| **D9** | **The screen moves.** D7's `static` is lifted for the hero screen only, driven by uniforms — never by `speed`. The loop is **seamless**, not a reset. Decided 2026-08-18. | delete the pan |
| ~~D10~~ | ~~The visitor can adjust the screen.~~ **REVERSED the same day**, 2026-08-18. The console is gone. | re-add the console |
| **D11** | **The screen's shader is chosen by survey, not by habit.** Any two-colour paper-shader is eligible; the palette decides what is even a candidate. Decided 2026-08-18. | see below |
| **D12** | **A third-party official brand file keeps its own colours.** Narrows W1 to what we draw. One recorded file, unmodified, beside the feature it names. Decided 2026-09-14. | delete `public/brands/` |
| **D13** | **The home page shows the work.** Three marquees on the home page (our channels, recent uploads, partner channels), with our brands' avatars and video thumbnails as media pixels. Amends D8 and D9's "no third". Decided 2026-12-13. | see below |

### D5 — English first (2026-07-26, founder)

**This reverses S5, and S5 came from soul.md.** soul.md says *"Korean-first is our
home, English in parallel"*; the founder has ruled English first, Korean second.

The founder outranks every document here, so the rule stands — but soul.md is the
constitution and lives in `sudocut/meta`, where it says *"when our behavior needs
correcting, we correct this."* **Right now this repo and soul.md disagree.** Until
soul.md is updated, that gap is real. (It was said to be tracked in
`docs/open-questions.md`, which was never created; soul.md is now being replaced
by a lab charter, which is where to settle it.)

Consequence: `en` is the default locale, `ko` secondary. Korean copy is still
written as Korean, never machine-translated English.

### D6 — Paper texture: measured settings only (2026-07-26, rewritten 2026-07-27)

**The founder has ruled the shader is in. This section records the settings that
make it actually visible, and corrects two earlier versions of itself that did not.**

#### What the previous two versions of D6 got wrong

The first version banned the shader after r2. The second unbanned it at
`u_colorFront: #e5e6e3`, contrast .10, and claimed *"grain visible, page stays
bright"*. **Both were written from screenshots and eyesight. Measured, the adopted
setting changed the page by at most 4/255 and moved it DOWNWARD** — invisible, and
slightly grey. The claim was wrong in both halves, and nothing in the repo could
catch it because nothing measured. `tools/shader-probe.mjs` now exists so no
setting can be recorded here again without numbers.

Three independent faults were stacked, and the founder saw the sum of them:

1. **The board could not run the shader at all.** `design/board/board.js` set
   `sandbox="allow-same-origin"` with no `allow-scripts`, so every variant's
   `<script type="module">` was blocked. CSS still applied, so the board looked
   correct while showing every variant with its texture missing. r2 and r4 were
   both judged in that state.
2. **`u_image` was never set, so the fibre never rendered.** `ShaderMount` only
   sets `u_imageAspectRatio` when `u_image` is a loaded `HTMLImageElement`
   (`shader-mount.js:102`, `:250`). `patternUV` — which the fibre, crumples and
   folds are *all* built on — is multiplied by that value, so at its default of 0
   the entire pattern system renders nothing at any setting. Only the screen-space
   `roughness` term survived. Verified: `u_fiberSize` 0.05, 0.7 and 3.0 produced
   **byte-identical** frames.
3. **The colour pair was chosen from a wrong model of the shader.** The output is
   `fgColor*res + bgColor*(1-res)` where `res` is a lighting term that settles near
   **0.41** — so the sheet is roughly `0.41*front + 0.59*back`, and *both* slots
   must sit above paper for the mean to land on paper. Every earlier setting put at
   least one slot below it, which is why every earlier setting greyed. r2 put ink
   there; the second D6 put rail grey there, which is the same mistake made smaller.

#### The measurement

Two failure modes, independent, and a setting must clear both:

- **GREYING** — mean luminance falls. This is what the founder rejected in r2: the
  sheet reads as a disabled control.
- **INVISIBLE** — no local variation. This is what the second D6 shipped.

Measured at 1000×820 against a flat `#f1f1ec` sheet (`node tools/shader-probe.mjs`).
`grain` is mean absolute difference between adjacent pixels; `dMean` is the shift in
mean luminance, where negative is greyer:

| setting | front / back | grain | dMean | |
|---|---|---|---|---|
| r4 as shipped | `#e5e6e3` / `#f1f1ec`, aspect 0 | 0.20 | −3.32 | invisible **and** grey |
| second D6, fibre fixed | `#e5e6e3` / `#f1f1ec` | 0.36 | −5.01 | still invisible, greyer |
| r2's ink fibre | `#24292c` / `#f1f1ec` | 13.88 | −85.40 | **the rejected failure** |
| **adopted** | **`#e0e1dd` / `#fffefa`** | **3.67** | **+0.34** | **grain visible, sheet on paper** |

#### Mandated settings

Colours are tokens — `--sc-paper-fibre` and `--sc-paper-lit` in `brand/tokens/`.
They are **shader lighting inputs, not surface colours**; never paint with them.

```js
const sheet = new Image();
sheet.src = emptyPixel;      // vendored 1x1 transparent GIF
await sheet.decode();        // REQUIRED — without a loaded u_image the fibre is dead

u_colorFront: col(token('--sc-paper-fibre')),   // #e0e1dd
u_colorBack:  col(token('--sc-paper-lit')),     // #fffefa
u_contrast: 0.55, u_roughness: 0.30, u_fiber: 0.70, u_fiberSize: 0.40,
u_crumples: 0.10, u_crumpleSize: 0.5, u_folds: 0, u_foldCount: 0, u_drops: 0,
u_image: sheet,
// speed 0, frame 0 — static. The brand does not animate its background.
```

`await u_noiseTexture.decode()` before mounting or `ShaderMount` throws.

**Do not tune these by eye — that is how both previous versions shipped wrong.**
Re-run `node tools/shader-probe.mjs` and change the table above with it.

**Still banned:** animation, the texture carrying the point colour, and
`halftone-cmyk` — it is an image filter whose `u_colorC/M/Y/K` inks fall outside
the closed palette. **"Any other shader as a page background" was amended by D7**;
that clause now reads *any other shader as the page's own background field*, which
`halftone-dots` is not.

Full reasoning: `design/rounds/r2/VERDICT.md`.

### D7 — `halftone-dots` as a foreground screen (2026-08-18, founder)

**This amends D6, and D6 is the layer directly under soul.md.** D6 ended with
*"Still banned: any other shader as a page background"*. The founder has ruled
`halftone-dots` in, and asked for it used **aggressively**, so the rule changes.
It is recorded here rather than resolved quietly, because a founder decision that
overrides a written rule is exactly the thing this file exists to keep visible.

**What is not in tension.** `halftone-cmyk` stays banned and D7 does not touch it.
Its ban was never about halftoning — it was about `u_colorC/M/Y/K`, four inks that
are not in the closed palette. `halftone-dots` has exactly **two** colour slots,
`u_colorFront` and `u_colorBack`, so it can be driven entirely from
`--sc-content` and `--sc-surface`. A two-colour screen is inside the palette by
construction. That is the whole reason this one can be admitted and that one
cannot.

**What D7 permits.** `halftone-dots` as a **foreground object** — a panel, a
fallback tile, a hero plate. It screens a picture; it is content, not wallpaper.
In the channel trust band, D7 describes only the abstract fallback frame shown
when a cleared profile image cannot load. The normal profile pixels are governed
by D8's narrow media-pixel exception, not by this shader rule.

**What D7 does not permit**, and these are the parts that keep S1 and D6 intact:

| | |
|---|---|
| Never `--sc-action` | The screen may not carry cobalt in either colour slot. Cobalt marks the one required action; a field of cobalt dots spends the point colour on decoration and breaks S1 in the most literal way available. |
| Never red or yellow | W2 — status only. |
| Never the page's background field | The sheet stays `--sc-surface` + the D6 paper texture + the 76px grid. D7 puts screens **on** the sheet; it does not replace it. |
| Static | `speed 0`, `frame 0`. O4: the brand never dissolves. |
| `u_grainOverlay: 0` | Measured below: at 0.4 it moves fidelity by nothing (0.982 either way) and it mixes the output toward `vec3(step(0., v))` — pure black and pure white speckle, which is neither token. A knob that costs palette compliance and buys nothing measurable is off. |

#### The measurement

`node tools/halftone-probe.mjs` (with `bash tools/serve.sh 4173 &` running). Ink
`#24292c` on paper `#f1f1ec`, an 880x495 plate, against
`public/frames/frame-hero.png`.

A halftone fails differently from a paper texture, so D6's grain/dMean pair does
not apply. A screen is a **reproduction**, and it has three failure modes:

- **FLOODED** — `coverage` climbs past ~0.5, dots merge, the panel becomes a solid
  ink block. This is r2's rejected failure in new clothes: a large dark rectangle
  on a warm sheet reads as a foreign object whatever drew it.
- **WASHED** — `coverage` under ~0.12. Speckled paper, not a picture.
- **DESTROYED** — the ink is on the page and the picture is not. `fidelity` is the
  signed Pearson correlation between the screened output and the same source
  rendered flat through the same pipeline, both reduced to tiles. Floor 0.9.

| setting | u_size | radius | contrast | type | coverage | grain | fidelity | |
|---|---|---|---|---|---|---|---|---|
| poster, `u_inverted: true` | 0.62 | 1.0 | 0.5 | classic | 0.251 | 24.21 | **−0.975** | **INVERTED** |
| fine (newsprint) | 0.20 | 1.0 | 0.5 | classic | 0.405 | 36.72 | 0.984 | ok |
| medium | 0.35 | 1.0 | 0.5 | classic | 0.380 | 38.86 | 0.982 | ok |
| coarse | 0.50 | 1.0 | 0.5 | classic | 0.367 | 36.22 | 0.981 | ok |
| poster | 0.62 | 1.0 | 0.5 | classic | 0.360 | 31.35 | 0.979 | ok |
| billboard | 0.75 | 1.0 | 0.5 | classic | 0.350 | 23.91 | 0.980 | ok |
| billboard+ | 0.88 | 1.0 | 0.5 | classic | 0.350 | 14.13 | 0.963 | ok |
| radius 1.3 | 0.50 | 1.3 | 0.5 | classic | **0.544** | 20.44 | 0.982 | **FLOODED** |
| radius 0.7 | 0.50 | 0.7 | 0.5 | classic | 0.162 | 33.36 | 0.981 | ok |
| contrast 0.25 | 0.50 | 1.0 | 0.25 | classic | 0.232 | 44.11 | 0.991 | ok |
| contrast 0.8 | 0.50 | 1.0 | 0.8 | classic | 0.444 | 30.03 | 0.967 | ok |
| hex grid | 0.50 | 1.0 | 0.5 | classic hex | 0.354 | 33.82 | 0.981 | ok |
| soft | 0.50 | 1.0 | 0.5 | soft | **0.526** | 12.81 | 0.980 | **FLOODED** |
| gooey | 0.50 | 1.0 | 0.5 | gooey | **0.538** | 12.74 | 0.962 | **FLOODED** |
| holes | 0.50 | 1.0 | 0.5 | holes | **0.554** | 25.17 | 0.946 | **FLOODED** |
| `u_grainOverlay: 0.4` | 0.50 | 1.0 | 0.5 | classic | 0.383 | 37.22 | 0.980 | no measurable gain |

**The first row is the reason this table exists.** Every setting in the probe's
first run scored about **−0.97** — a near-perfect reproduction, upside down. In
the shader a dot's radius grows as sampled luminance *falls*, so `u_inverted`,
which reads like the switch that gives you a positive image, is the switch that
gives you a negative one. On an abstract test frame a tonal inversion looks
completely fine. Nobody would have caught it by eye, and the sign of a correlation
catches it instantly. This is the same class of error as D6's dead `u_image`, and
it is the second time a paper-shaders uniform has meant the opposite of what its
name suggests.

#### `u_size` is not a setting. Cell pitch is.

`u_size` sets a dot COUNT across the image box — `cellsPerSide = mix(300., 7.,
pow(u_size, .7))`, halved for `classic` — so **the same value is a different
design in a different sized box.** Held at 0.60 and varying nothing but the box
(`node tools/halftone-probe.mjs --box`):

| box | cell pitch | coverage | mean | fidelity | |
|---|---|---|---|---|---|
| 880x495 | 10.4px | 0.359 | 168.5 | 0.980 | ok |
| 640x360 | 7.6px | 0.370 | 166.9 | 0.981 | ok |
| 480x270 | 5.7px | 0.387 | 164.4 | 0.983 | ok |
| 360x203 | 4.3px | 0.427 | 159.9 | 0.984 | ok |
| 280x158 | 3.3px | 0.478 | 153.4 | 0.985 | ok |
| 220x124 | 2.6px | **0.513** | 145.6 | 0.986 | **FLOODED** |
| 176x99 | 2.1px | **0.541** | 138.3 | 0.974 | **FLOODED** |

One setting, a photograph at the top of the table and a mud slick at the bottom.
The cause is in `getCircle`: `float aa = fwidth(d)` — a **screen-space** derivative
— so a dot's soft edge is a fixed number of pixels wide however small the cell
gets. Shrink the cell and the edge is most of the dot, every dot bleeds, and the
panel darkens.

Hold the **pitch** instead and the boxes agree (`--pitch`):

| pitch | u_size @880 | coverage @880 | u_size @176 | coverage @176 | grain @176 |
|---|---|---|---|---|---|
| 4px | 0.086 | 0.461 | 0.799 | 0.460 | **2.79** |
| 6px | 0.331 | 0.381 | 0.876 | 0.384 | 37.70 |
| 8px | 0.484 | 0.394 | 0.915 | 0.398 | 29.15 |
| 12px | 0.653 | 0.373 | 0.954 | 0.374 | 25.93 |
| 16px | 0.744 | 0.349 | 0.974 | 0.357 | 22.47 |
| 24px | 0.837 | 0.353 | 0.994 | 0.372 | fidelity **0.803** |

Coverage matches to within 0.008 across a 5x difference in box size. **Pitch is the
honest unit**, and it is what `<Halftone>` takes; `u_size` is derived from the
element's measured height and recomputed on resize.

Two floors fall out of that table, and they bound from opposite ends:

- **Pitch ≥ 6px.** At 4px the ink is still there (coverage 0.46) and the dots are
  not — grain 2.79 against 37.70 at 6px. The screen has become flat tone.
- **At least 8 cells down the box.** The 176px tile at a 24px pitch is four cells
  tall and scores fidelity 0.803: ink on the page, picture gone.

Together they mean a screen shorter than about **80px** cannot be one, and the
usable pitch ceiling for any box is `height / 8`.

#### A note on how two of these tables were wrong first

Both mistakes are recorded because both would have been invisible in review.

1. **The two runs were different crops.** `u_fit` is cover, so a canvas of a
   different aspect screens a different part of the source, and a crop that lands
   on the bright half of the frame genuinely has less ink in it. Comparing a
   900x560 plate against a 176x99 tile was not comparing settings.
2. **Chrome would not make the window small.** `--window-size=176,99` does not
   give a 176x99 viewport; it gives the minimum, renders across all of it, and
   screenshots the top-left corner. Every small-box number produced that way was
   a crop of a large render, and it read as a clean finding — coverage appearing
   to collapse below 480px, which looks exactly like an antialiasing cliff and is
   the opposite of the real effect. The probe now sizes the **element**, keeps the
   window comfortable, and crops to the element.

#### Mandated settings

```js
u_colorFront: col(token('--sc-content')),   // ink — the dots
u_colorBack:  col(token('--sc-surface')),   // paper — the sheet behind them
u_type: 0,            // classic. soft, gooey and holes all flood at radius 1.0
u_grid: 0,            // square. hex is permitted; it measures the same
u_inverted: false,    // MEASURED, not guessed — true reverses the tone
u_radius: 1.0,        // hard ceiling. 1.3 floods
u_contrast: 0.5,
u_grainMixer: 0, u_grainOverlay: 0, u_grainSize: 0.5,
u_fit: 2,             // cover — a screen is a crop, never a letterbox
u_image: <a decoded HTMLImageElement>,   // REQUIRED, same as D6
u_size: derived from the element's height and the chosen pitch — never written
// speed 0, frame 0 — static
```

**The one free variable is the cell pitch, in CSS pixels. Permitted band 6–32px,
and never coarser than the box height over 8.** Do not set `u_size` by hand and do
not tune any of this by eye: change the sweep in `tools/halftone-probe.mjs`,
re-run it, and replace the tables above with the numbers it prints.



### D8 — the trust band flows (2026-08-18, founder)

**W6 does not cover this, and pretending it did would be the dishonest move.** W6
says motion is 120–200ms `ease` and entrances 300–520ms. Those are *transitions* —
a thing changing state. A marquee is a third category: continuous, stateless, and
by construction longer than 200ms. The founder asked for the partner band to flow.
Rather than stretch W6 until it means nothing, D8 admits the exception and fences
it.

**Permitted:** exactly one continuous loop, on the **channel trust band only**.
`linear`, `infinite`, no easing, no fade, no parallax, no scroll-driven animation.

**Required, all four:**

1. `prefers-reduced-motion` kills it. Already global in `globals.css`.
2. **Stopped, the band is still complete** — the rail scrolls, so a paused or
   motion-reduced visitor can reach every channel. A marquee that is unreadable
   when stopped is an accessibility failure with a design on top.
3. **Hover and focus pause it.** Every tile is a link, and an infinitely moving
   link is a target you have to chase.
4. The duplicated run is `aria-hidden`. It exists to hide the seam, not to
   announce five channels ten times.

**Narrow media-pixel exception.** The channel trust band may display the five
cleared YouTube profile images recorded in `brand/reference/channels/SOURCE.md`.
Those image pixels are third-party media content, not palette tokens. The
exception ends at the circular avatar image: tile backgrounds, borders, text,
motion, hover states and fallback screens stay tokenized ink/paper, and the point
colour stays on the one action.

**Not permitted:** a second marquee anywhere, motion on any other band, cobalt in
the band chrome, unrecorded third-party media, video stills, or episode
thumbnails.

**What reverses it:** delete the keyframes. The band becomes a static row and
nothing else on the page depends on the movement.

---

## What rounds ARE for

The visual system is settled. Rounds explore **layout, information architecture,
copy, and rhythm** inside it. That is the whole point: hold the variables constant
so the comparison means something.

## Adding a rule

A rule enters here when a round **verdict** settles a question that keeps recurring.
Add it with a date and a source, and state what would reverse it. If a rule cannot
be checked — by `verify-round.mjs` or by a human in ten seconds — it is a preference,
not a rule. Leave it out.

### D9 — the screen moves (2026-08-18, founder)

**D7 said `static`, and this lifts it.** Founder: *"I want you to use that shader
to animate that effect."* The static rule came from O4 — the brand never
dissolves — and from D6's ban on an animated background. D9 keeps the reason and
narrows the rule: the **hero screen** may move; the paper sheet under it, the 76px
grid and every other surface stay still.

#### `u_time` is dead in this shader. Animating with `speed` renders nothing.

This is the one thing about D9 that has to be read before anything is built.

`halftone-dots` declares `uniform float u_time` and **never reads it in
`main()`**. `ShaderMount` faithfully advances it and uploads it every frame, so
`speed: 1` produces a `requestAnimationFrame` loop that runs forever, on every
visitor's battery, drawing the identical picture.

Measured, with a positive control so the harness is known to be able to see a
difference at all:

| render | sha256 |
|---|---|
| `speed 1, frame 0` | `fdc436b8…` |
| `speed 1, frame 2000` | `fdc436b8…` |
| `speed 1, frame 8000` | `fdc436b8…` |
| `speed 0, u_size 0.50` | `fdc436b8…` |
| `speed 0, u_size 0.55` | `4a1bfdec…` |

Three different times are **byte-identical**, and identical to the still frame; a
0.05 change in `u_size` is not. So the difference is visible to the measurement
and absent from time.

**This is the third dead uniform in this library.** D6's `u_image` made the paper
fibre render nothing at any setting. D7's `u_inverted` means the opposite of what
its name says. Now `u_time`. The rule this repo should carry away is not about any
one of them: **assume no paper-shaders uniform does what it is called until a
render proves it.**

#### So animation is driven from our own loop

`ShaderMount` stays at `speed 0` — which also means it schedules no frames of its
own — and `setUniforms` is called from one `requestAnimationFrame` loop.
`setUniforms` calls `render()` synchronously, so one write is one frame. Only
uniforms the shader actually reads may be animated: `u_offsetX`, `u_offsetY`,
`u_size`, `u_scale`, `u_contrast`, `u_rotation`.

**Required:**

1. **`prefers-reduced-motion` stops the loop dead** — not slows it. The screen
   holds its frame, which is a complete design. Watched live, not read once.
2. **`document.hidden` stops it.** At `speed 0` the vendor's own visibility pause
   never fires, so this is ours to do.
3. **A loop point is seamless, or it is a hard cut. Never an ease back.**

   The first version of this clause said the pan should hard reset, on the
   grounds that O4 forbids dissolving. It was obeyed, and the founder saw it
   immediately: *"it is not connected from start to the end so user can feel that
   it's disconnected."*

   The mistake was treating a seam as a motion problem. It was a **picture**
   problem. `public/frames/base-wave.png` now repeats exactly twice across its
   width — every term in the generator has a whole number of cycles, and the two
   halves are byte-identical, measured at a mean absolute difference of 0.0000.
   The pan sweeps exactly half the image and subtracts half when it wraps, so it
   lands on identical content and there is nothing to perceive.

   That does not weaken O4. Nothing dissolves; the signal is simply continuous.
   A hard cut remains the right answer when two states genuinely differ — it is
   the wrong answer when they are supposed to be one thing.

   **The geometry is load-bearing.** `u_fit: cover` shows a window of
   `boxAspect / imageAspect`, and the pan needs the rest, so
   `boxAspect / 8 + 0.5 <= 1` — true for every hero shape here. Narrow the
   source's aspect ratio or widen the pan and a short, wide hero walks off the
   edge of the image, where `getUvFrame` blanks it.
4. **One moving screen per page.** The trust band's marquee (D8) is the only other
   motion allowed, and no page may add a third.

#### D10 — the visitor can adjust the screen — PROPOSED AND REVERSED (2026-08-18)

**This rule lasted one round. It is kept rather than deleted because the argument
for it is still good and the next round should be able to find it.**

Founder, proposing it: *"there is farriers parameters for effect so on the user
website user could adjust parameters to use that effect funny or interestingly…
if I can adjust the background effect of that page it might be better page for
users."*

Founder, reversing it after seeing it: *"remove the adjust the screen widget or
card because I think it does not matter for right now."*

**What was built.** A console on the page with sliders for dot pitch, contrast and
motion, plus grid and source toggles, every one clamped to a range that measured
inside D7's band. `u_radius`, `u_type` and both colour slots were never exposed,
so a visitor could change how the page looked but not whether it still read as
SudoCut.

**Why it was worth trying.** soul.md S7 is *expose the criteria — reviewable,
never a black box*, and it is the same instinct that puts every cut on an editable
timeline. A front page that hands over its own controls makes that argument in the
only way a landing page can.

**Why it lost, and this is the part to remember.** The brief that produced it also
said *the text is too many*. A console is five labels, five values and a legend —
**interface is text**, and it was competing with a claim the whole page exists to
deliver. The `console` variant's own PR flagged exactly this risk before the
founder ruled; the risk was real.

**If it comes back**, it belongs on a page whose job is to explain the product
rather than on the one page whose job is a single decision. The implementation is
recoverable from the `r6-console` branch.

---

### D11 — which shader, and why it is chosen by survey (2026-08-18, founder)

Founder: *"the design now are using halftone dots. I think it is not the best way
to this design so you can just look around the shaders and pick a best one with
best parameters."*

`halftone-dots` was never chosen against alternatives — it was the first shader
that fit the palette, and D7 froze it by writing its settings down. D11 replaces
that accident with a rule: **the shader is whatever survives the palette and then
measures best.** `tools/shader-survey.mjs` runs the comparison.

#### The palette is the first filter, and it does most of the work

A shader is eligible only if **every colour slot it has can be filled from ink,
paper and panel**. That is not a preference; a shader with four inks cannot be
expressed in this system at all.

Ineligible, and why — none of these is a taste judgement:

| shader | why it cannot be used |
|---|---|
| `mesh-gradient`, `static-mesh-gradient`, `static-radial-gradient`, `warp`, `grain-gradient` | built to blend many colours; W8 bans decorative gradients |
| `god-rays`, `metaballs`, `smoke-ring`, `gem-smoke`, `neuro-noise`, `pulsing-border` | built to **glow**; W5 bans blur outright |
| `voronoi` | has a `u_colorGlow` |
| `liquid-metal`, `heatmap`, `color-panels` | multi-colour by construction |
| `halftone-cmyk` | four inks — the original D7 exclusion, unchanged |

#### The survey

`node tools/shader-survey.mjs`, ink `#24292c` on paper `#f1f1ec`, 880×495.
`coverage` and the flood/faint thresholds are D7's. `u_time moves` is measured by
rendering two frames nine seconds apart at `speed 1` — never read off the docs.

| shader | slots | coverage | grain | u_time moves | |
|---|---|---|---|---|---|
| `halftone-dots` on wave | 2 · ink/paper | 0.210 | 18.4 | — | the incumbent |
| **`image-dithering` on wave** | **3 · ink/paper/ink** | **0.321** | **6.3** | **—** | **adopted** |
| `image-dithering` on spectrogram | 3 | 0.303 | 21.9 | — | ok |
| `image-dithering` on timeline | 3 | 0.458 | 24.9 | — | heavy |
| `image-dithering` on wave, px 6 | 3 | 0.314 | 4.3 | — | **FLAT** |
| `dithering` simplex, procedural | 2 · ink/paper | 0.403 | 22.2 | **yes, 71.2** | ok |
| `dithering` sphere | 2 | 0.536 | 24.7 | yes | **FLOODED** |
| `dot-grid` fine circles | 3 · paper/ink/ink | 0.129 | 6.7 | — | ok, very light |
| `waves` fine lines | 2 · ink/paper | 0.647 | 22.5 | — | **FLOODED** |
| `perlin-noise` | 2 · ink/paper | 0.997 | 0.3 | yes | **FLOODED** — solid ink |
| `fluted-glass` on wave | 3 | 0.331 | 3.9 | — | **FLAT** — no structure |
| `spiral` | 2 · ink/paper | 0.400 | 2.0 | yes | **FLAT** — no structure |

#### What was adopted, and the argument in one line

**`image-dithering`, 8×8 Bayer, `u_pxSize` 3, `u_inverted: true`, on the looping
waveform.** `halftone-dots` reduces the signal to round dots on a fixed grid, and
the waveform's fine vertical peaks are exactly what a dot grid throws away. The
dither keeps them: coverage 0.321 against 0.210 **on the same source**, so it is
carrying more of the picture rather than simply printing darker.

`u_colorHighlight` is set equal to `u_colorFront` — the library's own docs call
that "classic 2-color dithering". Anything else invents a third ink.

#### Two things the survey caught that reading would not have

1. **`u_inverted` means the opposite of its name here too.** At `false`,
   `image-dithering` rendered an ink field with the waveform reversed out of it —
   coverage 0.70, the page turned into the dark rectangle r2 was rejected for.
   This is the second shader in this library with that exact trap.
2. **`u_time` is per-shader, not per-library.** `dithering` animates itself, at
   71.2 mean absolute difference over nine seconds. `halftone-dots`,
   `image-dithering` and `dot-grid` declare `u_time` and never read it. A screen
   built on any of those three has to be moved from outside, and one built on
   `dithering` must not be.

**Never assume; run the survey.** That is the rule D11 actually adds.

### D12 — a third-party official brand file keeps its own colours (2026-09-14, founder)

**W1 says "no other color exists", and this does not repeal it.** W1 governs what
*we* draw. A third-party logo that its owner forbids us to recolour is not
something we draw — it is a file we are given, on terms, and the terms include
its colours. D8 already made this distinction once for the channel avatars: those
pixels are "third-party media content, not palette tokens". D12 is the same
distinction for a brand mark, and it is needed because the YouTube API Services
audit requires YouTube branding on the homepage and the branding guidelines say
in as many words that the standard logo's colours "cannot be modified".

Recolouring it to fit our palette is not an option that was weighed and rejected.
It is prohibited by the licence we are using the mark under.

**Permitted:** a file under `public/brands/<owner>/`, recorded in a README beside
it, rendered **byte-unmodified**, at the size the owner's guidelines require,
adjacent to the feature it identifies, linking where the owner's guidelines say
it must link.

**Required, all six:**

1. **The README exists before the file is used**, and carries: source URL,
   archive hash, download date, which variant and why, the measured geometry, and
   the minimum-size and clear-space rules with their source quoted. An asset
   whose provenance is not written down is not permitted — same standard as
   `brand/reference/channels/SOURCE.md`.
2. **No transform whatsoever.** No `filter`, `opacity`, `mask`, `mix-blend-mode`,
   `background` plate, crop, rotation, outline or added border. Width and height
   only. Redrawing the mark as an inline SVG so it can take tokens is the
   violation this clause exists to name.
3. **The exception ends at the file's own box.** Every surrounding pixel —
   band background, hairline, heading, body copy, focus ring, hover — is
   `var(--sc-*)`. This is D8's fence, restated.
4. **It is never the most prominent element on the page**, and never set beside
   the SudoCut wordmark closely enough to read as one combined lockup.
5. **Cobalt is untouched.** S1 still allows one point colour per view and it is
   still the waitlist action. A third-party mark is not an accent and does not
   spend that budget.
6. **Not next to `--sc-signal-red`.** W2 keeps red as status. A red that is
   neither our red nor a status must not sit where the two can be confused, which
   in practice means no error or warning state may render in the same band.

**Not permitted:** a mark used for decoration rather than to identify a real,
shipped feature; a mark implying sponsorship, endorsement, certification or
partnership; a second such file on the same view; an owner's mark on a page
whose copy claims a capability we do not have (S6 outranks this rule and every
rule under it).

**In force for:** `public/brands/youtube/yt_logo_fullcolor_almostblack_digital.png`.
That is the whole list. It rendered in `YouTubeConnect` until that band was
removed on 2026-12-13 (D13); the file is kept unmodified and currently unused.

**What reverses it:** delete `public/brands/`. Nothing else on the page depends
on those pixels — the band degrades to copy, and the copy is still true.

### D13 — the home page shows the work (2026-12-13, founder)

The founder asked for the home page to show the lab's best numbers and its
channels and videos, in content that scrolls by itself, and to prove the videos
are really being watched. D8 allowed one marquee and no video stills; D9 allowed
no third moving thing. Both are amended here, on the home page only.

**Permitted on `/{en,ko}` only:** up to **three** marquee bands — our own
channels, recent uploads, and the channels our editing line works on — all built
by `src/components/Marquee.tsx`, which keeps D8's four conditions for every band
(reduced motion kills it, the stopped rail scrolls, hover and focus pause it,
copies are `aria-hidden`).

**Media pixels widened, and fenced the same way:**

- our own brands' profile images, copied from our own showcase data into
  `public/showcase/brands/`;
- thumbnails of recent uploads from channels our editing line works on, copied
  into `public/showcase/videos/`;
- partner avatars only where `brand/reference/channels/SOURCE.md` records
  clearance. A partner without it shows a monogram drawn in tokens.

The exception still ends at the image's box. Tile chrome, text, borders and hover
are `var(--sc-*)`, and cobalt stays on the hero's one action.

**Honesty requirements:**

1. Every figure is a dated snapshot, and the page says the date. The numbers are
   copied into the repository by `tools/snapshot-channels.mjs` so a visitor's
   browser makes no third-party request.
2. The headline figures are our own channels only. Partner channels show their
   own subscriber counts, labelled as theirs, and are never summed into a number
   presented as ours.

**Consequence for D12:** the YouTube integration band that D12 was written for
was removed by the same decision, so `public/brands/youtube/` is currently
unused. It is kept, unmodified, in case the band returns.

**What reverses it:** delete the bands from `app/[locale]/page.tsx`; D8 and D9
read as before.
