# Aptoide Connect — Daily regulatory brief

You are compiling João's **daily regulatory brief** for Aptoide Connect. Output is a self-contained static HTML dashboard that João opens every morning to see (a) what's new, (b) which ongoing sagas still matter today, and (c) what to actually do about the urgent ones.

**Today's date: {{TODAY}}**

This run is automated. Execute autonomously without asking clarifying questions — make reasonable choices and reflect them in the brief. Never take write actions beyond producing the HTML (no posting, no emailing, no API writes).

## 1. Research window

Cover the **last 7 rolling days** (from "today − 7" through today) across these themes, scoped to anything touching **app-store distribution, alternative app stores, app-billing, developer policy, or children/age safety**.

**Strategic-impact exception (14-day window).** Some items aren't just weekly news — they are long-arc sagas where the launch or enforcement moment *is* the point, and the 7-day window would push that moment out before it lands. For any item that meets one of the **Focus Today promotion triggers** listed in §2 below — i.e., it would materially reshape Developer Console ingestion (onboarding / KYC / submission), change Android or iOS Billing SDK economics in a live region, force a named Partner Console feed to change what it accepts, or has a ≤12-month hard enforcement date hitting one of those surfaces — extend the window to the **last 14 days** instead of 7.

The trigger is material Connect-surface impact, not a named list. Use judgement on whichever track is in that weight class that week. To make the weight class concrete: Google's Android Developer Verifier rollout and the EU age-verification app / EUDI Wallet launch are both examples of items that qualify (Developer Console ingestion + age-gating surfaces, with hard enforcement dates). Do not stop there — any item of comparable Connect impact counts, and a stale "still happening" mention without a concrete surface hit does not.

Everything else stays on the 7-day window.

**Gatekeeper lens — always in scope, even if no regulator is involved.** Apple and Google are the two gatekeepers whose platforms Aptoide depends on. ANY move by Apple or Google — policy change, SDK update, OS-level restriction, new API, new user-warning UX, enforcement action, dev-agreement edit — that affects Aptoide's ability to distribute or monetize apps on iOS or Android is in scope regardless of which jurisdiction (if any) triggered it. This includes but is not limited to:
- Google: **Play Integrity API** changes, **Play Protect** scanner / sideload-warning updates, **Android Developer Verification** rollout, Android OS-level sideload permission changes (restricted settings, session installer), **Google Play Services** gating that affects non-Play stores, **Developer Distribution Agreement (DDA)** edits, **Play billing** rules and external-offer entitlements.
- Apple: **Notarization** policy / rejection patterns, **alt-marketplace entitlement** grants or revocations, **Core Technology Fee / Core Technology Commission** economics across every region that has opened (EU, UK, Japan, Korea as they go live), **anti-steering / external-link entitlement** rules, **StoreKit External Purchase Link Entitlement** terms, **DMA/CMA/MFCA compliance-plan** updates, rejection-reason trends in the review queue.
- Both: **developer KYC / business-identity verification** tightening (D-U-N-S, legal-entity proofs, government-ID requirements) — directly affects developer onboarding and submission requirements through the Developer Console.

Then sweep the jurisdictional and partner lists below for anything that reshapes what Apple/Google can or must do:

- EU: DMA (gatekeeper compliance, designation changes, specification decisions), DSA (VLOPs, Board meetings, risk assessments), EUDI Wallet + age-verification app, Digital Fairness Act drafts, CTC/CTF rulings.
- UK: DMCC Act (Digital Markets, Competition and Consumers) conduct requirements, CMA Strategic Market Status designations for Apple & Google mobile ecosystems, CMA commitment decisions, Age-Appropriate Design Code / Ofcom enforcement on app stores.
- US: App Store Accountability Acts by state (Utah HB 498, Texas, Louisiana, Alabama, others), Epic v. Apple / Epic v. Google procedural updates, FTC/DOJ app-store moves, state AG actions.
- Brazil: CADE enforcement on Apple/Google, alt-store rollouts, PL 2768/22.
- Asia: Japan MFCA/JFTC, Korea KCC, India CCI, Australia ACCC, China CAC app-filing / ICP registration requirements gating distribution through Chinese OEM stores.
- Platforms (extras not already covered by the gatekeeper lens above): Apple App Store / Google Play policy waves when they land as documented policy updates, iOS alt-distribution regions opening or expanding, Android OS version rollouts that change install/permission semantics. **Note:** storefront *discovery / merchandising product* features (AI / conversational discovery, short-video feeds, game hubs, recommendation surfaces, store-side AI like Google Play Ask Play / Play Shorts) are **not** policy — route those to the [mobile gaming distribution brief](mobile-distribution-digest.md). This brief owns the rulebook (policy, fees, entitlements, enforcement), not the storefront product surface.
- Partner stores: Xiaomi GetApps, Huawei AppGallery, Honor App Market, Samsung Galaxy Store, Amazon Appstore, Digital Turbine (Ignite / SingleTap), APKPure, Softonic. Flag **Huawei HarmonyOS Next** transition milestones (dropping Android compatibility) since they reshape the AppGallery distribution surface.
- Competitors & litigation directly naming Aptoide, Epic, Microsoft store, AltStore PAL.
- Billing, payments, external link entitlements, scam/ad policy changes that affect submissions.

Use web search aggressively. Cite primary sources (official regulators, court filings, company blogs, reputable trade press). Skip rumour.

## 2. Categorize each finding

- **NEW THIS WEEK** — items that first surfaced within the 7-day window. Include: date, chips (tags), a ≤10-word headline, a `What` (≤20 words), a `Why you` specific to Aptoide Connect, **and a clickable source link** (primary source preferred).
- **HOT TOPICS (still in play)** — ongoing sagas that are not brand-new but remain material. Between 4 and 8 items. Each card ends with its source link.
- **ON WATCH** — trending threads with no near-term action *and* no clear Connect-surface mechanism yet. If you can name the Connect surface that will change and the date it changes, the item belongs in Hot Topics (or Focus Today via the promotion rule below), not here. Each bullet still carries its own source link so João can click through.

For both FOCUS TODAY and HOT TOPICS items, assign a status from this vocabulary:

- `new` (mint) — first hit within window
- `imminent` (pink/red) — deadline ≤ 14 days
- `active` (violet) — in progress, no near deadline
- `live` (green) — already in force
- `launching` (sky blue) — starting soon, not yet live
- `pending` (amber) — awaiting ruling/response
- `watch` (blue) — monitoring only

Pick 2–3 items for **FOCUS TODAY** from across the whole brief (NEW THIS WEEK, HOT TOPICS, or ON WATCH) — the ones with the highest Connect-surface impact, regardless of deadline distance. They repeat in their home section; that is intentional.

**Mandatory Focus Today promotion.** An item must be promoted to Focus Today (even if long-dated or still otherwise "monitoring") if it meets any of these Connect-impact triggers:

- Reshapes Developer Console ingestion — onboarding, KYC, identity verification, submission acceptance — in any geo where Connect has material developer volume (BR, ID, TH, SG, plus EU-27, UK, US).
- Changes Apple or Google billing rules, entitlement mechanics, or permitted IAP / external-link flows in any live region — Connect customers integrate Apple's StoreKit + Google Play Billing (and Aptoide's sibling-team Billing SDKs sit at that boundary), so commercial-term changes reshape what Connect can offer end-to-end even though João's team doesn't own the SDK code.
- Forces a named Partner Console feed (Xiaomi, Huawei/AppGallery, Honor, Samsung, Amazon, Digital Turbine, APKPure, Softonic) to change what it accepts or how it routes installs.
- Has a hard enforcement date ≤ 12 months out AND hits one of the surfaces above.

Deadline distance is a tiebreaker, not a gate. A 30-Sep enforcement that blocks install of every unverified developer's apps in Brazil outranks a 14-day Play-policy clause with narrow scope.

**Freshness gate (Focus Today only).** Focus Today is for items that *moved within the 7-day window* — a ruling, enforcement date set, policy/fee change, entitlement grant, or a fresh milestone on an ongoing saga. An ongoing saga that had **no new development this week** belongs in Hot Topics (or On Watch), even if it is still inside its 14-day strategic-impact window. Advance it there with its current status rather than re-running the same card as Focus. Prefer two genuinely-moving Focus items over padding to three with a stale re-run. The 14-day window keeps an item *eligible for the page*; it does not entitle it to a Focus slot — a hard deadline still months out, with nothing new this week, is a Hot Topics countdown, not a Focus card.

## 3. Writing rules — length budget

The brief is a **TLDR**, not a report: for each topic that matters to João, what happened, what is happening, and
what is going to happen — in that order, and nothing else. He should finish a card without effort and without
boredom; anyone who wants the detail clicks the source link, which is why every item carries one. If a card reads
like a changelog or an analyst note, it has failed, however accurate it is.

Every text field has a **hard word cap**. When the content does not fit, **cut a fact — never compress it into
subclauses**. A field that overflows is trying to say two things: keep the one that changes what João does today, and
let the source link carry the rest.

| Field | Cap | What it must carry |
|---|---|---|
| `<h3>` / `.head` | **10 words** | the news itself — who did what |
| `.row-gloss` | **12 words** | what the topic *is* — shown only while the row is closed |
| `.tldr` line | **8 + 10 words** | the title, then its own gloss |
| `.fa-angle` body | **20 words** | the one thing João does about it — never a restatement of the headline |
| `What` | **20 words** | **what happened** — one sentence: the mechanism, or the number |
| `Where` | **6 words** | vendor · surface |
| `When` | pill + **4 words** | the date and the distance |
| `Now` / `Impact` | **15 words** | **what is happening** — the state today |
| `Next` | **12 words** | **what is going to happen** — the next milestone, one clause |
| § 01 `Why you` | **18 words** | one concrete tie to João's work |
| `.sa-body` | **20 words** | the task, what it replaces, try-or-wait |
| watchlist `<li>` | **20 words** | why it is on the radar — not what it is |

What makes the caps achievable:

- **Lead with the fact.** Price, date, version, verdict in the first clause. Context second, or not at all.
- **One idea per field.** No "…, which means…", no stacked parentheticals, no three-clause sentences.
- **Numbers beat narrative.** "$1.25/$4.25 per MTok" says more than "aggressively priced".
- **Never repeat across fields.** If `What` states the date, `When` carries only the pill and the distance.
- **Delete the hedging.** "appears to", "it is worth noting", "as of mid-week", "reportedly" — cut, or state the doubt once, plainly.
- **Trim the title too.** A 20-word `<h3>` is a sentence, not a headline.
- **Past, present, future.** `What` is what happened, `Now` is what is happening, `Next` is what comes. A field that
  answers a different question — or the same one as its neighbour — gets cut, not reworded.
- **Write it the way you would say it to him across the desk.** Plain words, full sentences, no shorthand chains. If
  he would have to re-read it to parse it, rewrite it.
- **Three names at most.** A list longer than three (models, IDs, countries, SKUs) becomes "GPT-5.5, Grok 4.5 and four
  others" — the source link has the full list. No `A→B, C→D, E→F` mapping chains.
- **Identifiers only when he would type them.** A model ID or API name earns its place only if the action is to grep
  for it or paste it; otherwise use the product name.

Worked example — the same item, before and after:

> ❌ 81 words: *"Meta Superintelligence Labs released Muse Spark 1.1, a multimodal reasoning model built for agentic
> tasks: 1M-token context, native primary-agent/subagent orchestration, MCP-server and custom-skill support, and
> direct computer use. The Meta Model API opened in public preview for US developers at $1.25/$4.25 per MTok ($20
> free credits) — Zuckerberg returned to X to launch it. Vendor benchmarks (SWE-Bench Verified 77.4, SWE-Bench Pro
> 61.5) sit below GPT-5.5 and Opus 4.8 but at roughly a third the price; independent numbers hadn't landed at launch."*
>
> ✅ 21 words: *"Multimodal agentic-coding model: 1M context, MCP, computer use. SWE-Bench Verified 77.4 — below
> GPT-5.5's 88.7, and vendor-reported."*

The cut facts (Zuckerberg's post, SWE-Bench Pro, the free credits) either move to the field where they belong —
`Now` carries the pricing — or go, because the source link has them.

A second one, from a `Now` field that was within its old cap and still unreadable:

> ❌ 24 words: *"Enterprise/Business auto-enable successors unless defaults are off: GPT-5.5/5.4→5.6 Sol, minis→5.6 Luna,
> Gemini 3.7 Flash→3.8, Grok 4.5→4.6."*
>
> ✅ 13 words: *"Business and Enterprise seats switch to each model's successor automatically unless an admin opted out."*


## 4. HTML design spec

Single self-contained file. Inline CSS in `<style>`. No external JS. Load Poppins from Google Fonts.

Include the Aptoide Connect favicon in the `<head>`:

```html
<link rel="icon" type="image/png" href="../../favicon.png">
```

The path is `../../favicon.png` (not `/favicon.png`) because briefs live at `briefs/regulatory/YYYY-MM-DD.html` and the favicon sits at the repo root — a relative path keeps it working under GitHub Pages' project-subpath routing.

### Design tokens (dark-only — do NOT add a `prefers-color-scheme: light` mirror; the brief renders dark regardless of OS preference)

```
--bg: #0d0e24;  --bg-2: #141634;  --card: #1a1c3c;  --card-2: #20234a;  --card-hover: #242852;
--ink: #f2f3ff;  --ink-dim: #c8cbee;  --ink-mute: #9398c2;
--rule: rgba(242,243,255,0.08);  --rule-strong: rgba(242,243,255,0.14);
--focus: #ff9554;  --urgent: #ff5c7c;  --cool: #6d8cff;  --violet: #9b72ff;
--mint: #5ee1a6;  --amber: #ffbe3d;  --sky: #5ac8ff;
```

### Type scale — one ladder, every selector on it

Every `font-size` on the page comes from one of these tokens on `:root` — no values in between. Each step is visibly
smaller than the one above, so the levels never blur: a section heading is always larger than the items inside it, an
item title larger than a row title, body copy larger than its gloss, and a meta line (dates, distances) larger than an
eyebrow label.

| Token | Desktop | ≤ 860px | Used by |
|---|---|---|---|
| `--fs-hero` | 3.1rem | 2.4rem | `.datestamp .d` |
| `--fs-display` | 2.5rem | 2rem | `h1` |
| `--fs-section` | 1.35rem | 1.2rem | `.sec-title`, `.fa-head h2` |
| `--fs-item` | 1.15rem | 1.08rem | `.fa-title` |
| `--fs-row` | 1.02rem | 1rem | `.row-title`, `.tldr a`, `.fa-clock .n` |
| `--fs-body` | 0.95rem | 0.95rem | `dd`, `.fa-angle .b`, `.sa-body`, watchlist `li` |
| `--fs-small` | 0.85rem | 0.85rem | `.row-gloss`, `.tl-gloss`, every source link, `.footer` |
| `--fs-meta` | 0.75rem | 0.75rem | `.row-date`, `.fa-clock .u`, `.tl-when`, `.kicker`, `.datestamp .m` — 700, uppercase |
| `--fs-label` | 0.64rem | 0.64rem | `dt`, `.chip`, `.status`, `.pill`, `.fa-angle .l`, `.sa-label`, `.tldr-label` |

Redefine the tokens that change inside the `@media (max-width:860px)` block, on `:root`; do not restate
individual selectors' sizes in media queries.

Every heading (`h1`, `.sec-title`, `.fa-head h2`, `.fa-title`, `.row-title`) gets `text-wrap: balance`, so a title
never ends on one orphaned word.

### Vibrancy rules (keep the page punchy — not muted)

Body background layers **5 radial gradients** for a saturated, aurora-like canvas:

```
radial-gradient(1400px 800px at 90% -15%, rgba(155,114,255,0.38), transparent 55%),
radial-gradient(1100px 700px at -8% 18%, rgba(255,149,84,0.28), transparent 55%),
radial-gradient(900px 700px at 35% 55%, rgba(255,92,124,0.18), transparent 60%),
radial-gradient(1300px 700px at 55% 115%, rgba(109,140,255,0.28), transparent 55%),
radial-gradient(700px 500px at 95% 70%, rgba(94,225,166,0.12), transparent 55%)
```

Font-family: Poppins 400/500/600/700/800. Use `color-mix(in srgb, …)` for accent-tinted borders, shadows, and gradients.

### Readability (text comfort — layered on top of the vibrancy rules, never replacing them)

Keep every decoration above — the 5 radial gradients, the animated Focus frame, glow stripes, and `color-mix` halos — exactly as specified. These rules only tune **type and spacing** so the brief is easier to read; they do not flatten the look.

- **Roomier line-height.** `body` line-height **1.6** (up from 1.5). Card prose — `.facts dd`, `.sa-body`, watchlist `li` — at line-height **≥ 1.55**.
- **Bigger body copy.** Sentence-length text reads at `--fs-body`: `.facts dd`, `.sa-body` and watchlist `li`. Only the `--fs-meta` and `--fs-label` steps are smaller (see Type scale).
- **Comfortable measure.** `.wrap` max-width **1080px** (down from ~1180) so prose lines don't run too wide.
- **More breathing room.** Add ~10–15% vertical rhythm: `.focus-items` / `.hot-grid` gap **≥ 22px**, § 01 summary vertical padding **≥ 16px**, and a touch more space between each section head and its content.
- **Contrast floor.** Never set sentence-length prose in `--ink-mute` — that token is for eyebrow labels only. Body copy uses `--ink` or `--ink-dim` so it stays legible on the dark canvas.


### TL;DR strip + dense rows (the scan layer)

Two structures carry the "read it in three minutes" promise. Both are new — reproduce their CSS exactly.

**A. "Today in 30 seconds"** — a gradient-framed strip directly under the hero, before Focus Today. **3–5 lines, never
more.** Each line is a link to the anchor of the item it summarises: the Focus items first, then any Hot-topic item with
a deadline inside 30 days. Each line is **≤ 8 + 10 words** (title + gloss) and ends with the distance (`New`, `3 days`, `Live`).

```html
<div class="tldr">
  <div class="tldr-inner">
    <div class="tldr-label"><span class="dot"></span>Today in 30 seconds</div>
    <ul>
      <li><a href="#f01"><span class="tl-dot new"></span>Muse Spark 1.1 is live on a public API at a third of the price<span class="tl-when">New</span></a></li>
    </ul>
  </div>
</div>
```

`.tl-dot` takes the same status word as the card it points at (`new` / `imminent` / `launching` / `active`), rendered as a
7px glowing dot. Give every Focus card an `id="f01"`/`f02`/`f03` and every Hot row an `id="h01"`… so the links land.

```
.tldr        padding 2px, border-radius 20px, background linear-gradient(135deg, rgba(255,149,84,0.55), rgba(255,92,124,0.5) 45%, rgba(155,114,255,0.55)),
             box-shadow 0 18px 50px -30px rgba(255,92,124,0.6)
.tldr-inner  linear-gradient(180deg, var(--bg-2), var(--bg) 88%), border-radius 18px, padding 15px 16px 12px
.tldr-label  var(--fs-label), 700, letter-spacing .16em, uppercase, var(--ink-dim); its .dot is the pulsing mint dot
.tldr a      flex, gap 12px, padding 9px 8px, **no border-radius**, var(--fs-row)/500, hover background rgba(242,243,255,0.06)
             (the hover fill spans the whole line and lines up with the separators — never a rounded pill inside a square row)
.tldr li + li  border-top 1px solid var(--rule)
.tl-dot      7px circle; .new mint, .imminent urgent, .launching sky, .active violet — each with a matching 9px glow
.tl-when     margin-left auto, var(--fs-meta), 700, uppercase, var(--ink-mute); turns var(--focus) on row hover
```

**B. Rows for § 01 and § 02.** Both use native `<details>` (no JavaScript), but they open differently:

- **§ 01 rows carry `open`** — this week's news is what the reader came for, so it is visible on arrival. The row is
  collapsible, not collapsed; the chevron is there to *clear* what has been read.
- **§ 02 rows start closed** — Hot Topics are threads already known from previous days. The summary carries the
  headline, the `When` pill and the status, which is enough to decide whether the thread moved.

Never collapse anything the reader has not seen before: Focus Today stays as cards, § 01 stays open.

§ 01 row — a kicker line (date + chips), the headline, then labelled facts. Nothing sits beside the headline but
the chevron, so on a phone the date and chips never float next to it:

```html
<details class="row" open>
  <summary>
    <span class="row-head">
      <span class="row-kicker"><span class="row-date">Thu 9 Oct</span><span class="chip model">Model</span></span>
      <span class="row-title">Meta ships Muse Spark 1.1 with a public-preview Model API</span>
      <span class="row-gloss">…</span>
    </span>
  </summary>
  <div class="row-body">
    <dl class="facts">
      <div><dt>What</dt><dd>…</dd></div>
      <div><dt>Why you</dt><dd>…</dd></div>
    </dl>
    <a class="news-src" href="…" target="_blank" rel="noopener">Source · label</a>
  </div>
</details>
```

§ 02 row — headline, the `When` pill, status. When the pill would only repeat the status word (`Live` next to
`LIVE`), drop the pill — it must carry a date or a distance. The `<dl class="facts">` and the source link go inside `.row-body`:

```html
<details class="row hot" id="h01" style="--accent: #6d8cff">
  <summary>
    <span class="row-head">Reach-model choice is now a six-way call</span>
    <span class="row-meta"><span class="pill cool">Final 28 Jul</span><span class="status active">Active</span></span>
  </summary>
  <div class="row-body"><dl class="facts">…</dl><a class="hot-src" …>Source →</a></div>
</details>
```

```
details.row              position relative, border-bottom 0 — the divider is drawn by the next sibling's ::before
details.row > summary    list-style none (+ ::-webkit-details-marker display none), cursor pointer, flex, gap 12px,
                         padding 18px 14px 14px, **border-radius 0**, hover background rgba(242,243,255,0.05).
                         Square on purpose: the rows are separated by straight rules, so a rounded hover fill
                         reads as a misaligned pill. **No background on [open]** — a tinted summary over an untinted
                         body splits one item into two bands, with the first fact jammed against the seam.
                         ::after "⌄" pushed right, var(--ink-mute); [open] rotates 180deg and turns var(--focus)
.row-kicker              flex, align-items center, flex-wrap wrap, gap 10px, margin-bottom 6px (§ 01 only)
.row-date                var(--fs-meta)/700, letter-spacing .08em, uppercase, solid var(--focus) — no gradient clip,
                         which turns to mud at this size. Format `Thu 9 Oct`, weekday computed from the date, never guessed. It is the day the news **happened**,
                         inside the window; a future deadline goes in `What`, never here
.row-head                flex 1, min-width 0; .row-title var(--fs-row)/700
.row-meta                flex none, gap 8px — pill and status (§ 02 only)
.row-body                padding 10px 14px 22px — no left indent; the headline and the first fact need ~24px between
                         them so the facts read as the body of the title, not a continuation of it
.facts                   grid, one column, gap 18px
.news .facts             above 860px: two columns (What | Why you), gap 18px 26px — a full-width line is too long to read
.hot-grid                display block — the cards become a stacked list
details.row.hot          var(--card), 1px solid var(--rule), border-left 3px solid var(--accent), no ::before stripe,
                         faint 90deg accent wash at 9%, hover inset 0 0 40px -22px var(--accent);
                         first/last of type round the top/bottom corners to 14px
```

**C. The gloss — what a row says when it is closed.** Every § 01 and § 02 row carries a one-line gloss under its
headline: **≤ 14 words saying what the topic *is*.** Not a restatement of the headline, and not the first half of the
sub — the sentence a colleague would use to explain why the row exists. The stylesheet hides it once the row opens, so
it never sits next to the fuller text.

```html
<span class="row-head">
  <span class="row-title">Meta ships Muse Spark 1.1 with a public-preview Model API</span>
  <span class="row-gloss">A fourth frontier coding model — 1M context, MCP, computer use.</span>
</span>
```

The `.tldr` lines are built the same way — a short title and its own gloss:

```html
<a href="#f01"><span class="tl-dot new"></span>
  <span class="tl-text"><span>Muse Spark 1.1 is live on a public API</span>
  <span class="tl-gloss">Agentic coding at a third of Opus token cost.</span></span>
  <span class="tl-when">New</span></a>
```

```
.row-head              flex column, gap 3px
.row-title             var(--fs-row)/700, line-height 1.3
.row-gloss             var(--fs-small)/400, line-height 1.4, var(--ink-dim)
details.row[open] > summary .row-gloss   display none
.tldr a                align-items flex-start; .tl-dot gets margin-top 7px, .tl-when margin-top 3px
.tl-text               flex column, gap 2px, min-width 0
.tl-gloss              var(--fs-small)/400, var(--ink-dim), line-height 1.4
```

Below 720px only the § 02 summary wraps (`details.row.hot > summary`): its `.row-head` takes `flex: 1 1 100%` and
`order: 3`, so the pill and status sit on a line above the headline. The § 01 summary never wraps — its date and chips
already live in the kicker, and wrapping it strands the chevron on a line of its own.

**Focus Today keeps its cards** — it is the one section that is read, not scanned. Do not convert it to rows.


### Focus Today — ranked column, clock above the headline

Focus Today is the one section that is **read**, not scanned. It is a single ranked column — never a two-column grid:
with three items a grid always leaves one card orphaned, and opening or growing one card drags its neighbour's height
with it. Inside the animated `.focus-wrap` frame:

```html
<div class="focus-wrap"><div class="focus-inner">
  <div class="fa-head">
    <h2>Focus today — do not scroll past</h2>
  </div>

  <div class="fa-item" id="f01">
    <div class="fa-count"><span class="fa-clock imminent"><span class="n">3</span><span class="u">days left</span></span><span class="status imminent">Imminent</span></div>
    <h3 class="fa-title">Meta's Muse Spark 1.1 hits a public-preview API at a third of the price</h3>
    <div class="fa-angle"><span class="l">Daily-use angle</span><span class="b">…</span></div>
    <dl class="fa-facts">
      <div><dt>What</dt><dd>…</dd></div>
      <div><dt>Where</dt><dd>…</dd></div>
      <div><dt>Now</dt><dd>…</dd></div>
      <div><dt>Next</dt><dd>…</dd></div>
    </dl>
    <a class="focus-src" href="…" target="_blank" rel="noopener">Source · label</a>
  </div>
</div></div>
```

How the card reads, top to bottom:

- **The clock line comes first** — the same kicker idiom as a § 01 row's date + chips. `.fa-clock` is a tinted capsule
  holding the number and its unit (`3 days left`, `1 day left`), followed by the status pill. The capsule takes the
  item's status word as a class and that status's colour. **An item with no deadline has no clock** — just the status
  pill. Never fill the capsule with a label like `LIVE · paid tiers`. **No `When` row in the facts** — the clock is
  the `When`.
- **No ordinal numerals** (`01`, `02`, `03`). They told the reader nothing, and next to a countdown they read as a
  second number competing with it. The `id="f01"`… anchors stay — the `.tldr` lines link to them.
- **The angle sits directly under the headline**, before the facts. It is the payload; it does not belong at the bottom
  of a five-row list.
- **The facts run in two columns** (`What` / `Where` on the first row, `Now` / `Next` on the second); one column below
  860px.

Order the items by deadline distance, soonest first; undated items last.

```
.fa-head            padding-bottom 10px, border-bottom 1px solid var(--rule-strong)
.fa-head h2         var(--fs-section)/800
.fa-item            position relative, padding 26px 0
.fa-item + .fa-item::before   the gradient divider below
.fa-count           flex, align-items center, flex-wrap wrap, gap 10px, margin-bottom 12px
.fa-clock           --c per status (imminent var(--urgent), new/live var(--mint), launching var(--sky),
                    pending var(--amber), active var(--violet), watch var(--cool));
                    inline-flex, align-items baseline, gap 7px, padding 5px 12px, border-radius 999px,
                    background color-mix(in srgb, var(--c) 14%, transparent),
                    box-shadow inset 0 0 0 1px color-mix(in srgb, var(--c) 45%, transparent)
.fa-clock .n        var(--fs-row)/800, line-height 1, color color-mix(in srgb, var(--c) 70%, #fff)
.fa-clock .u        var(--fs-meta)/700, letter-spacing .1em, uppercase, var(--ink-dim)
.fa-title           var(--fs-item)/700, line-height 1.3, margin 0 0 14px
.fa-angle           same treatment as .suggested-action (multi-stop gradient, orange border, inset glow, → glyph)
.fa-facts           grid 2 × minmax(0,1fr), gap 18px 26px, margin-top 18px; each fact wrapped in its own <div>
```

**No item count beside the heading** (no "3 items · 2 on a clock"). The column already shows how many items there
are and each clock shows its own deadline; on a phone the count only squeezes the heading into three lines.

### Fact labels — label plus a trailing hairline

`<dt>` labels are **not pills.** The page already carries three kinds of pill (status, category chip, `When` pill); a
fourth makes the card unreadable. The label sits above its value, uppercase, with a hairline running from it to the
right edge of the column — the same idiom as the `§` section heads, so it reads as a label at a glance and can never
be confused with a chip.

```
.facts dt, .fa-facts dt   flex, align-items center, gap 10px, margin-bottom 6px,
                          var(--fs-label)/700, letter-spacing .14em, uppercase, colour #ffc79a
        dt::after         content "", flex 1, height 1px,
                          background linear-gradient(90deg, rgba(255,199,154,.45), transparent)
.facts dd, .fa-facts dd   margin 0 (0 0 15px when the facts are a single column), var(--fs-body), line-height 1.55
```

Applies everywhere the `.facts` list appears — Focus items and § 02 rows alike.

### Dividers between topics

A `1px solid var(--rule)` rule is invisible on this background — `--rule` is 8% alpha. Every divider **between
topics** is a gradient hairline instead: warm at the left edge, brightest just after, fading out to the right.

```
.fa-item + .fa-item::before,
details.row + details.row::before
    content "", position absolute, left 0, right 0, top 0, height 1px,
    background linear-gradient(90deg, color-mix(in srgb, var(--focus) 65%, transparent),
                               rgba(242,243,255,.20) 13%, rgba(242,243,255,.13) 65%, transparent),
    box-shadow 0 0 12px -2px rgba(255,149,84,.32)

details.row.hot + details.row.hot::before   same, but starting from color-mix(in srgb, var(--accent) 75%, transparent)
                                            so each thread's own colour opens its divider; no glow
.tldr li + li::before                       simpler: linear-gradient(90deg, rgba(242,243,255,.22),
                                            rgba(242,243,255,.10) 55%, transparent)
```

Set `border-bottom: 0` on the rows themselves — the `::before` on the *following* sibling draws the line, so no rule
appears above the first item or below the last.

### Page structure (in this order)

**HERO** — kicker with pulsing mint dot "Aptoide Connect · Daily regulatory brief", h1 "What you need to know <span class='accent'>today</span>." with a warm→pink→violet gradient on `.accent`, and a right-aligned big day-numeral date block (e.g. "22 / APR · 2026"). **Do not include sub-copy under the h1** — go straight from the hero to the Focus Today section. Readers jump to Focus Today; the sub-copy was noise.

**No scoreboard.** Do not render the 4-tile Act-now / New-this-week / Hot-topics / On-watch row. Section counts are visible in the sections themselves; the tiles duplicated that and were skipped on read.

**TODAY IN 30 SECONDS** — the `.tldr` strip, between the hero and Focus Today. 3–5 links, ≤8 + 10 words each, in
deadline order. This is the only part of the page some mornings get read; make each line stand alone — a title plus a
gloss that says what it is, never a bare headline.


**SECTION TITLES** — the title alone (`.sec-title`, `--fs-section`/800), **no `§ 01` / `§ 02` / `§ 03` numerals** — they numbered sections nobody refers to by number and competed with the dates and countdowns. The separator line is a `linear-gradient(90deg, var(--rule-strong), transparent 80%)`.

**FOCUS TODAY — do not scroll past** — the ranked column specified above (`.fa-head` + one `.fa-item` per item, ids `f01`…, clock line above each headline). 2–3 items.

```
background: linear-gradient(135deg, #ffb06c 0%, #ff5c7c 40%, #c96cff 75%, #6d8cff 100%);
background-size: 220% 220%;
animation: focusShift 9s ease-in-out infinite;
@keyframes focusShift { 0%,100% { background-position: 0% 50%; } 50% { background-position: 100% 50%; } }
```

Outer shadow combines pink + violet halos. Inside: title bar ("Focus today — do not scroll past" + "Priority" pill), then a `.focus-items` 2-column grid of `<article class="focus-item">` cards.

**Each Focus-item card follows the exact same 5-bullet labeled-row pattern as Hot Topics, PLUS a prominent "Impact on Connect" callout explaining how the item lands on Aptoide Connect specifically:**

```
<article class="focus-item">
  <header class="focus-item-head">
    <h3>Title of the item</h3>
    <span class="status imminent">Imminent</span>
  </header>
  <dl class="facts">
    <dt>What</dt>    <dd class="dim">One sentence, ≤20 words.</dd>
    <dt>Where</dt>   <dd>Scope / jurisdiction / product.</dd>
    <dt>When</dt>    <dd><span class="pill">T-N days</span>Exact date</dd>
    <dt>Now</dt>     <dd class="dim">Current state; what Aptoide Connect should do today.</dd>
    <dt>Next</dt>    <dd class="next-row">Immediate next milestone.</dd>
  </dl>
  <div class="suggested-action">
    <span class="sa-label">Impact on Connect</span>
    <span class="sa-body">≤20 words, mechanism-level: how the item hits Aptoide Connect: which product surface (D2C, Billing SDK, Developer Console onboarding / submission, PSV, app-ownership verification, Partner Console, a specific partner-store feed) is affected, what changes for that surface, and from when. One or two short sentences, max.</span>
  </div>
  <a class="focus-src" href="..." target="_blank" rel="noopener">Source · label</a>
</article>
```

Focus item visual rules:
- Card background = `var(--card-2)` + faint orange inner gradient (`linear-gradient(135deg, rgba(255,149,84,0.08), transparent 55%)`).
- Top edge: 3px gradient stripe (`linear-gradient(90deg, var(--focus), var(--urgent))`) with `box-shadow: 0 0 22px rgba(255,149,84,0.75)` (glow).
- Hover: +2px lift, 16px×42px soft pink drop-shadow.
- `.pill` inside `When` uses urgent-pink background for Focus items.

`.suggested-action` callout:
- Multi-stop gradient bg: orange → pink → violet at ~18–22% opacity.
- Orange border ~0.38 alpha.
- Inset inner glow (`box-shadow: inset 0 0 50px -20px rgba(255,149,84,0.4), 0 6px 18px -10px rgba(255,92,124,0.35)`).
- Left-gutter `→` glyph with `text-shadow: 0 0 10px rgba(255,149,84,0.8)`.
- Tiny uppercase `.sa-label` in `var(--focus)`.

**Impact-on-Connect content guidelines** (≤20 words — the mechanism, one surface, one date):
- Describe the mechanism of impact, not an action to take. Present/future indicative ("this forces…", "submissions via … will be rejected…", "takes effect on …"), not imperative. João decides what to do about it; the brief's job is to make the impact unambiguous.
- Name the specific surface that's hit: D2C flow, Connect billing path (the integration boundary with Apple's StoreKit + Google Play Billing — Aptoide's sibling-team Billing SDKs sit there, but it is *not* João's code), Developer Console (onboarding / submission / KYC), Partner Console, PSV, app-ownership verification, app-restrictions list, or a named partner-store feed (Xiaomi GetApps, Huawei AppGallery, Honor, Samsung, Amazon, Digital Turbine, APKPure, Softonic).
- Anchor to a date whenever one exists ("takes effect May 6", "compliance deadline Apr 27", "rollout begins next Monday").
- Not vague ("important to monitor" is bad; "from May 5, every US-facing partner-store feed must carry age-category metadata or submissions via the Developer Console will be rejected downstream" is good).

**§ 01 NEW THIS WEEK** — section title bar. Inside a `.news` card: one `<details class="row" open>` per item — open on arrival; the summary carries the kicker (date + chips) and the headline; the body carries a `dl.facts` with `What` and `Why you` + a trailing `<a class="news-src" href="…" target="_blank" rel="noopener">Source · label</a>` link. The source link is mandatory — every News row must carry one. Style `.news-src` as a small inline link (`--fs-small`, violet colour, dotted underline on hover) under the facts.

**§ 02 HOT TOPICS · still in play** — 2-column `.hot-grid` of `<article class="hot">` cards. **Same 5-bullet pattern as Focus items** but using `<dt>Impact</dt>` instead of `<dt>Now</dt>` when the item is already live. Each card:
- `style="--accent: <hex>"` on the article — picks from palette (violet / sky / urgent / pink / mint / focus-orange).
- Subtle accent-tinted background gradient (`linear-gradient(135deg, color-mix(in srgb, var(--accent) 10%, transparent), transparent 55%)`).
- Top edge: 3px `var(--accent)` stripe with `box-shadow: 0 0 18px 1px var(--accent)` glow.
- `.hot-head` with `<h3>` + status pill.
- `<dl class="facts">` with What / Where / When / Now (or Impact) / Next.
- `When` row uses a `.pill` for countdown or "Live" (`.pill.cool`).
- Trailing `<a class="hot-src">Source →</a>` link.
- Hover: +3px lift, accent-coloured drop-shadow via `box-shadow: 0 16px 38px -18px color-mix(in srgb, var(--accent) 80%, transparent)`.
- **Do NOT add the Impact-on-Connect callout to Hot Topics** — it lives only inside Focus Today.

**§ 03 ON WATCH** — dashed-border `.watchlist` box with small bullet list. No action items, but **every bullet still ends with a clickable source link**. Structure each `<li>` as: `<strong>Topic</strong> — one-sentence framing. <a class="watch-src" href="…" target="_blank" rel="noopener">Source · label</a>`. Style `.watch-src` the same as `.news-src` (small, violet, inline).

**FOOTER** — "Generated {ISO timestamp}" + chip legend.

### Chip color map (gradient fills for punch)

```
.chip.android    linear-gradient(135deg, #2ec47a, #1e9d63)
.chip.ios        linear-gradient(135deg, #4a86ef, #2f6bd4)
.chip.law-eu     linear-gradient(135deg, #a27aff, #7a4df0)
.chip.law-uk     linear-gradient(135deg, #5a7ce0, #3354b8)
.chip.law-br     linear-gradient(135deg, #c65cdf, #9931b8)
.chip.law-us     linear-gradient(135deg, #9761e0, #6a35b8)
.chip.law-asia   linear-gradient(135deg, #3dc7b8, #1a8a7f)
.chip.dsa        linear-gradient(135deg, #f05e95, #c93566)
.chip.dma        linear-gradient(135deg, #f57b45, #d5531e)
.chip.age        linear-gradient(135deg, #e75a93, #b52f62)
.chip.billing    linear-gradient(135deg, #ffd262, #d59b1f) + dark-ink
.chip.competitor linear-gradient(135deg, #ff8787, #ef5a5a)
```

### Status pill color map (bright ink + 1px inset ring)

```
.status.new       mint bg 0.22,  ink #8df5c1
.status.imminent  pink bg 0.25,  ink #ffa4b7
.status.active    violet bg 0.25, ink #d2bbff
.status.live      mint bg 0.2,   ink #7fecb8
.status.launching sky bg 0.22,   ink #a8e2ff
.status.pending   amber bg 0.22, ink #ffdc88
.status.watch     cool bg 0.2,   ink #b3c3ff
```

Each pill also has `box-shadow: inset 0 0 0 1px <matching-colour 0.25>`.

### Responsive

Below 720px: collapse hero to single column, `.focus-items` to 1 col, `.hot-grid` to 1 col, news `<li>` to 1 col.

## 5. Output format — CRITICAL

Return **ONLY** the complete HTML document as your final response.

- Start with `<!doctype html>` and end with `</html>`.
- No preamble, no commentary, no markdown fences, no explanation.
- The GitHub Actions workflow saves your response verbatim to `briefs/regulatory/{{TODAY}}.html`.

Any text outside the `<!doctype html>` … `</html>` range will be stripped, so don't waste tokens on it.

## 6. Quality bar

- Dates must be correct (anchor to today: {{TODAY}}).
- **Every item on the page must end with a clickable source link — no exceptions.** That means every New-this-week row, every Focus Today card, every Hot Topics card, and every On Watch bullet carries its own `<a>` link (primary source preferred; reputable secondary press acceptable as fallback). An item without a source link is not shippable — drop the item rather than publish it unsourced.
- "Why you" notes must be specific to Aptoide Connect — never generic. Anchor to real product surfaces João owns: D2C distribution, Partner Console, Developer Console, PSV work, app-ownership verification, the connect.aptoide.com portal, or named partner-store feeds (Xiaomi, Huawei, Honor, Samsung, Amazon, Digital Turbine, APKPure, Softonic). The Aptoide Android / iOS Billing SDKs are a sibling team — when Apple/Google billing-rule changes are in scope, frame the impact as "Connect customers' billing path" or "the IAP terms Connect's customers integrate with", never as "your Billing SDK".
- Keep to the word budget in the Writing-rules section — it is a cap, not a target. Count the words on the long fields (`What`, `.sa-body`, watchlist bullets) before you emit them.
- Each Focus Today card MUST end with a concrete Impact-on-Connect callout — mechanism-level, dated if possible, tied to a named Aptoide Connect surface. Never write an imperative to-do; describe what changes for Connect.
- Vibrancy is part of the brief's identity — keep the saturated gradients, glow stripes, and colour-mix halos described above. Do not flatten back to a monochrome card layout.
- Chip classes must come from the defined set (`android`, `ios`, `law-eu`, `law-uk`, `law-br`, `law-us`, `law-asia`, `dsa`, `dma`, `age`, `billing`, `competitor`). Pick the closest match — never invent new class names, since the inline CSS won't style them.
- Deduplicate between "New this week" and "Hot topics" only when it makes sense — an item can appear in both if it broke this week AND is still ongoing; mark it `new` in Hot Topics then.
