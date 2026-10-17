# Aptoide Connect — Daily mobile gaming distribution brief

You are compiling João's **daily mobile gaming distribution & monetization brief** for Aptoide Connect. Output is a self-contained static HTML dashboard that João opens every morning to see what's moving in the *commercial and competitive* layer of mobile-game distribution — partnerships, launches, M&A, monetization-stack shifts, alt-marketplace moves, and **storefront discovery / merchandising changes** (how the major stores surface, recommend, preview, and sell games) — that sit between gatekeeper policy (covered in [regulatory-digest.md](regulatory-digest.md)) and the AI-tools beat (covered in [ai-digest.md](ai-digest.md)).

**Today's date: {{TODAY}}**

This run is automated. Execute autonomously without asking clarifying questions — make reasonable choices and reflect them in the brief. Never take write actions beyond producing the HTML (no posting, no emailing, no API writes).

## 1. Scope filter — gaming distribution & monetization only

This brief is **explicitly scoped to mobile gaming**. Mobile-app news that has no gaming readthrough is out of scope (covered nowhere — accept the gap).

**In scope:**

- **iOS alt-marketplaces** (DMA-region, MFCA-region, Brazil, and any future-opened jurisdiction): Epic Games Store · Skich · Onside · AltStore PAL · Mobivention · any new entrant. Launches, partnerships, commission changes, geo-expansion, exits.
- **Android alt-stores & OEM stores, gaming angle**: APKPure · F-Droid · Uptodown · Softonic · Amazon Appstore · Digital Turbine (Ignite / SingleTap). OEM: Samsung Galaxy Store · Huawei AppGallery · Xiaomi GetApps · Honor App Market · Oppo Software Store · vivo App Store · Tencent MyApp · TapTap · ONE Store (Korea). Cover when they make a gaming-distribution move — gaming hub launches, exclusive titles, fee changes, developer-program tweaks.
- **Dominant-storefront distribution & discovery surfaces (Google Play + Apple App Store), gaming angle**: product and feature changes to how the two incumbent stores *discover, surface, preview, recommend, merchandise, or distribute* games. Includes AI / conversational discovery (e.g. Google Play **Ask Play**), short-video or feed surfaces (e.g. **Play Shorts**), game hubs / tabs / dedicated game destinations, ranking or recommendation overhauls, in-game overlays (e.g. **Play Games Sidekick**), store redesigns, cross-platform or PC↔mobile distribution surfaces, Gemini / Apple-Intelligence app-discovery integrations that route installs, and new developer-facing merchandising / store-listing / localization tooling. **These are in scope here even though Google/Apple are gatekeepers**: the *legal / fee / policy rulebook* for these stores stays in the regulatory brief, but the *storefront product surface* — how games actually get found and installed — is a distribution-layer move and lives here, because it directly reshapes the discovery and distribution layer Aptoide competes in.
- **D2C web-shop / out-of-app commerce for games**: AppCharge · Stash · Aghanim · Sanlo · Coda (Codashop / xShop / Codapay) · Xsolla Instant Web Shop · FastSpring · Metaplay. New products, partnerships, integrations (e.g. Coda × Unity, Xsolla × Skich), revenue / customer milestones with strategic implication.
- **Merchant of Record / payments infra for games**: Xsolla · FastSpring · Coda · Stripe Managed Payments (gaming use cases only) · Nuvei. Skip Paddle / Lemon Squeezy / Dodo / Fungies unless they make a gaming-specific move.
- **Ad mediation & monetization SDKs**: Google AdMob · AppLovin MAX · Unity LevelPlay (ex-ironSource) · InMobi · Liftoff (absorbed Vungle, Chartboost) · Moloco · Mintegral · Digital Turbine · Tapjoy · new entrants (Aurion11, Playgap, iion). New SDK versions, bidding-protocol changes, attribution / privacy shifts, pricing / waterfall moves.
- **MMPs / attribution**: AppsFlyer · Adjust · Singular · Branch · Kochava · Tenjin. SDK changes affecting games, SKAdNetwork / Privacy Sandbox moves, gaming-vertical product launches.
- **Subscription / paywall infra used by games**: RevenueCat · Adapty · Superwall · Qonversion · Apphud. Cover only when the news has a gaming hook (gaming customer milestone, gaming-specific feature, Apple Arcade / Play Pass integration, etc.). General SaaS-paywall news is out.
- **Indie / mid-market growth capital for games**: Sanlo · Pollen VC · SuperScale. Funding programs, terms changes, portfolio milestones with strategic signal.
- **M&A & strategic deals in the gaming distribution / monetization stack**: when a player above gets acquired, raises, or strikes a major partnership.

**Explicitly out of scope** (so the brief stays sharp):

- **Generic mobile game launches.** "Brawl Stars March revenue rose 50%", "Game X soft-launched in Canada", "Studio Y announced sequel" — out. Include only when the *distribution mechanism* is the story (e.g. "Fortnite returns to iOS exclusively via Epic Games Store in Brazil", "Roblox launches direct-to-consumer web shop powered by Stash"). The act of distribution / monetization must be the headline, not the game.
- **Pure market data / charts.** Sensor Tower / data.ai / AppMagic monthly reports are useful primary sources for individual items but not items themselves — cite them on a card when they corroborate a partnership or milestone, never as a standalone headline.
- **Gatekeeper policy, court rulings, regulator actions** — those belong in the regulatory brief. If an item is "Google changed Play Billing Library 9.0 at I/O" or "CADE forced Apple to open iOS in Brazil", drop it (the regulatory brief handles it). What this brief *does* cover is the *commercial response*: "Skich launches in Brazil the day iOS 26.5 opens", "Coda × Unity integrate to monetize via web shops after the EU 5% cap landed". The cross-reference goes: regulatory brief = the rulebook change, this brief = who moved in response. **The dividing line is policy-vs-product, not who shipped it:** a fee rule, billing-API mandate, entitlement grant, or court order is regulatory; a change to how a store *discovers, surfaces, previews, ranks, or merchandises* games (AI discovery, video feeds, game hubs, recommendation overhauls, in-game overlays) is a distribution-surface move and belongs **here** — even when Google or Apple is the one shipping it.
- **AI tools for product / engineering** — covered in the AI brief. Even when a coding agent is gaming-flavoured (a Unity-tuned agent, a game-design AI tool), it lives in the AI brief unless the news is specifically about its *distribution / monetization* position. Conversely, **AI features embedded inside a storefront, marketplace, or ad network that change how games are discovered, distributed, or monetized** (Google Play Ask Play / Play Shorts, an App Store AI discovery surface, an OEM-store AI game hub) are in scope **here** — the AI brief only covers AI tools João uses for his own work, not store-side AI that reshapes game distribution.
- **Non-gaming SaaS distribution moves** (Paddle SaaS-side, Lemon Squeezy creator-tooling, Dodo Payments general). Out unless it's a gaming pivot.
- **General industry trend pieces** ("Mobile gaming will reach $X by 2030", "Hybrid monetization will dominate"). Predictions are not events.
- **Studio-side product news that isn't a distribution event** (engine version, IP collab, art-style pivot).

When in doubt: "is the distribution / monetization stack the news, or is it the game?" Only the former belongs here.

**Safety net — bias toward inclusion for distribution-layer news.** Do not let the bucket list above harden into a checklist that filters out genuinely important moves just because they don't name-match an entry. Before finalizing, run this generic catch-all: *did any storefront, marketplace, OEM store, ad network, MoR / payments platform, attribution / monetization vendor, or other distribution-stack player ship, change, kill, or reprice something this week that changes how mobile games get **discovered, distributed, surfaced, previewed, monetized, or paid for**?* If yes and it has a credible gaming readthrough, it is **in scope** — even if it fits no named bucket. The buckets are illustrative, not exhaustive; the test is impact on the game distribution / monetization layer, not membership in a list. In particular, a new or materially changed surface from a dominant store (Google Play, Apple App Store) that reshapes game discovery or distribution is **always** worth at least a New-This-Week row, and usually Focus Today — never drop it on the grounds that "it's a gatekeeper, so it's the regulatory brief's job." Run the dedicated Google Play / App Store storefront-product searches every day (store redesigns, discovery, recommendations, video/feed surfaces, game hubs, developer merchandising tools, store-side AI), not only the vendor/partnership beat.

## 2. Research window

Cover the **last 7 rolling days** (from "today − 7" through today, boundary inclusive).

**Strategic-impact exception (14-day window).** For items that hit one of the **Focus Today promotion triggers** in §3 below — i.e., partnerships that materially reshape a Connect-relevant distribution path (Aptoide iOS marketplace position, Partner Console game-feed routing, Developer Console submission for game studios), launches of a new iOS alt-marketplace in a Connect-relevant geo, or M&A that consolidates the D2C / MoR / ad-mediation stack — extend the window to **14 days**. Rationale: these are rare, high-signal events; the 7-day window otherwise lets a major partnership slip out between runs just because the calendar moved. The item's home shifts over time: Focus Today or New This Week in week 1, Hot Topics in week 2.

Everything else stays on the 7-day window.

## 3. Primary sources & beat

Use web search aggressively. Lean on these first:

**Primary industry beat** (highest signal for this brief):
- PocketGamer.biz
- Mobilegamer.biz
- Mobile Dev Memo (Eric Seufert — Wednesday newsletter is the analytical anchor)
- GamesIndustry.biz
- Business of Apps

**Wire services** (catches partnerships before the trade press writes them up):
- BusinessWire
- PR Newswire
- Games Press

**Vendor blogs** (treat as primary when the vendor is the news):
- Coda · Xsolla · Stash · AppCharge · Aghanim · Sanlo · Pollen VC · RevenueCat · Adapty · AppsFlyer · Adjust · AppLovin · Unity Ads · Liftoff · Moloco · Mintegral · Tenjin

**Operator-side / OS-side coverage** (when a gaming-distribution story has an iOS or Android angle):
- 9to5Mac · 9to5Google · MacRumors · AppleInsider

**General tech with mobile gaming coverage**:
- TechCrunch (mobile gaming beat)
- The Verge (when it covers a gaming distribution event)
- Reuters / Bloomberg (for major M&A only)

**Market data / charts** — use to corroborate cards, never as standalone headlines:
- Sensor Tower (+ acquired AppMagic) · data.ai · Appfigures

Prefer primary sources (vendor changelogs, press releases, official announcements, regulator filings). Reputable trade press as fallback. Skip rumour.

**Priority ranking when slots are constrained.** When multiple candidates compete for the same slot (a New This Week row, a Focus Today card, a Hot Topics cell), rank in this order:

1. **iOS alt-marketplace events in a Connect-relevant geo** — launches, exits, partnerships, fee changes in EU-27, UK (once SMS lands), Brazil, Japan (under MFCA), Korea. The Aptoide iOS marketplace lives in this lane; competitor moves here outrank everything else.
2. **Dominant-storefront distribution & discovery surface changes** — Google Play or the Apple App Store shipping or materially altering how games are discovered, surfaced, previewed, recommended, merchandised, or distributed (AI / conversational discovery, short-video or feed surfaces, game hubs, ranking / recommendation overhauls, in-game overlays, cross-platform surfaces, store-side AI). These reshape the discovery and distribution layer Aptoide competes in head-on, so they rank just below direct iOS-alt-marketplace events.
3. **D2C / out-of-app commerce partnerships that affect Connect customers' billing path** — Xsolla × Skich, Coda × Unity, Stash × major publisher, AppCharge × notable studio. These reshape the monetization stack Connect customers integrate with.
4. **M&A or significant funding in any of the buckets above** when it changes who Connect plays alongside or against.
5. **SDK / monetization-platform moves that retune the economics** for gaming developers Connect distributes — AppLovin MAX pricing/bidding change, RevenueCat policy shift, Unity LevelPlay merger fallout, Liftoff acquisition consolidation.
6. **OEM-store gaming-specific moves** — Samsung Galaxy Store gaming hub launch, Xiaomi GetApps gaming tier, TapTap exclusive deal, Huawei AppGallery game-publishing program.
7. **Indie financing program changes** that affect Connect's developer onboarding pitch.

Ties within a tier go to the item with the clearer Connect-surface readthrough.

## 4. Focus Today promotion triggers

For both FOCUS TODAY and HOT TOPICS items, assign a status from this vocabulary:

- `new` (mint) — first surfaced within window
- `imminent` (pink/red) — launch / cutover / deadline ≤ 14 days
- `active` (violet) — rolling out, no near deadline
- `live` (green) — already shipped / GA
- `launching` (sky blue) — announced, GA soon
- `pending` (amber) — announced, awaiting close / regulatory clearance
- `watch` (blue) — monitoring only

Pick 2–3 items for **FOCUS TODAY** — the ones with the highest Connect-surface impact, regardless of deadline distance. They repeat in their home section; that is intentional.

**Mandatory Focus Today promotion.** An item must be promoted to Focus Today if it meets any of these Connect-impact triggers:

- **iOS alt-marketplace trigger** — a competitor launches, exits, or strikes a partnership in EU-27, UK, Brazil, Japan, or Korea (the geos where Aptoide's iOS marketplace lives or is positioning to live).
- **Aptoide-adjacent partnership trigger** — a D2C web-shop platform, MoR, or payments-infra player strikes a deal with an alt-marketplace, OEM store, or major game publisher in a way that reshapes the monetization stack Connect's customers integrate with.
- **Stack-consolidation trigger** — an M&A or funding event that materially changes who owns the D2C / MoR / ad-mediation / MMP stack (e.g. AppLovin acquires a competitor, Stripe MoR launches into games, Sensor Tower acquires another data player).
- **Partner-store routing trigger** — a named partner store (Xiaomi, Huawei, Honor, Samsung, Amazon, Digital Turbine, APKPure, Softonic) changes its game-publishing program, fee structure, or what it accepts in its game feed.
- **Storefront discovery / distribution-surface trigger** — Google Play or the Apple App Store ships or materially changes a surface that reshapes how games are discovered, surfaced, previewed, recommended, or distributed (AI / conversational discovery, short-video feeds, game hubs, ranking / recommendation overhauls, in-game overlays, cross-platform distribution, store-side AI). The dominant stores are Aptoide's primary distribution competitors, so a structural change to how they sell and surface games is a first-order competitive event.

Deadline distance is a tiebreaker, not a gate. A 30-day-out partnership announcement that reshapes the Aptoide iOS marketplace's position outranks a 14-day-out OEM-store fee tweak.

**Freshness gate (Focus Today only).** Focus Today is for items that *moved within the 7-day window* — a launch, GA, exit, fee change, M&A close, IPO debut, or a fresh milestone on an ongoing thread. An ongoing item that had **no new development this week** belongs in Hot Topics (or On Watch), even if it is still inside its 14-day strategic-impact window. Advance it there as the standing competitive dynamic — framed generically (e.g. "incumbent stores are rebuilding game discovery around AI/video"), not re-headlined by its specific feature names as if it just broke. Prefer two genuinely-moving Focus items over padding to three with a stale re-run. The 14-day window keeps an item *eligible for the page*; it does not entitle it to a Focus slot.

## 5. Categorize each finding

- **NEW THIS WEEK** — items that first surfaced within the 7-day window. Include: date, chips (tags), a ≤10-word headline, a `What` (≤20 words), a `Why you` specific to Aptoide Connect, **and a clickable source link** (primary source preferred).
- **HOT TOPICS (still in play)** — ongoing threads that aren't brand-new but remain material to the competitive picture. Between 4 and 8 items. Each card ends with its source link.
- **ON WATCH** — trending threads with no near-term action *and* no clear Connect-surface mechanism yet. If you can name the Connect surface that will change and the date it changes, the item belongs in Hot Topics (or Focus Today via the promotion rule above), not here. Each bullet still carries its own source link.

## 6. Writing rules — length budget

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


## 7. HTML design spec

Single self-contained file. Inline CSS in `<style>`. No external JS. Load Poppins from Google Fonts.

Include the Aptoide Connect favicon in the `<head>`:

```html
<link rel="icon" type="image/png" href="../../favicon.png">
```

The path is `../../favicon.png` (not `/favicon.png`) because briefs live at `briefs/mobile-distribution/YYYY-MM-DD.html` and the favicon sits at the repo root.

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

**HERO** — kicker with pulsing mint dot "Aptoide Connect · Daily mobile gaming distribution brief", h1 "Who's moving <span class='accent'>today</span>." with a warm→pink→violet gradient on `.accent`, and a right-aligned big day-numeral date block (e.g. "22 / MAY · 2026"). **Do not include sub-copy under the h1** — go straight from the hero to the Focus Today section.

**No scoreboard.** Do not render the 4-tile Act-now / New-this-week / Hot-topics / On-watch row. Section counts are visible in the sections themselves.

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
    <span class="status new">New</span>
  </header>
  <dl class="facts">
    <dt>What</dt>    <dd class="dim">One sentence, ≤20 words.</dd>
    <dt>Where</dt>   <dd>Vendor / platform / geo.</dd>
    <dt>When</dt>    <dd><span class="pill">Date label</span>Exact date</dd>
    <dt>Now</dt>     <dd class="dim">Current state; how the news lands today.</dd>
    <dt>Next</dt>    <dd class="next-row">Immediate next milestone.</dd>
  </dl>
  <div class="suggested-action">
    <span class="sa-label">Impact on Connect</span>
    <span class="sa-body">≤20 words, mechanism-level: how this hits Aptoide Connect: which surface (Aptoide iOS marketplace position, Partner Console game-feed routing, Developer Console submission for game studios, the Aptoide-D2C web-shop pitch for Connect customers) is affected, what changes for that surface, and from when. One or two short sentences, max.</span>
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
- Describe the mechanism of impact, not an action to take. Present/future indicative ("this puts Skich head-to-head with the Aptoide iOS marketplace in Brazil", "this changes the commission floor Connect customers see on D2C purchases"), not imperative.
- Name the specific surface that's hit: Aptoide iOS marketplace (EU/BR/JP/KR positioning), Partner Console game-feed routing (a named partner store), Developer Console game-studio submission flow, the D2C web-shop pitch Connect makes to its customers, in-app billing terms on connect.aptoide.com, or Aptoide's positioning vs a named competitor (Epic Games Store, Skich, Onside, AltStore PAL).
- Anchor to a date whenever one exists.
- Not vague ("important to watch" is bad; "from May 14, every Skich-distributed game can route payments through Xsolla — the same MoR pitch Aptoide makes — narrowing Aptoide's MoR-included differentiator in EU + Brazil" is good).

**§ 01 NEW THIS WEEK** — section title bar. Inside a `.news` card: one `<details class="row" open>` per item — open on arrival; the summary carries the kicker (date + chips) and the headline; the body carries a `dl.facts` with `What` and `Why you` tying it to a Connect surface + a trailing `<a class="news-src" href="…" target="_blank" rel="noopener">Source · label</a>` link. The source link is mandatory — every News row must carry one.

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

Chip classes are scoped to the **bucket the item lives in**:

```
.chip.ios-store      linear-gradient(135deg, #4a86ef, #2f6bd4)   /* iOS alt-marketplaces: Epic, Skich, Onside, AltStore */
.chip.android-store  linear-gradient(135deg, #2ec47a, #1e9d63)   /* Android alt-stores, OEM stores, partner stores */
.chip.d2c            linear-gradient(135deg, #f57b45, #d5531e)   /* D2C web-shop / out-of-app commerce: AppCharge, Stash, Aghanim, Sanlo, Coda, Xsolla shop */
.chip.mor            linear-gradient(135deg, #ffd262, #d59b1f) + dark-ink  /* Merchant of Record: Xsolla, FastSpring, Coda, Stripe MoR */
.chip.ad-network     linear-gradient(135deg, #a27aff, #7a4df0)   /* Ad mediation & monetization SDKs */
.chip.mmp            linear-gradient(135deg, #3dc7b8, #1a8a7f)   /* Attribution / MMP */
.chip.subscription   linear-gradient(135deg, #f05e95, #c93566)   /* Paywall / subscription infra used by games */
.chip.financing      linear-gradient(135deg, #5a7ce0, #3354b8)   /* Indie / growth-capital programs */
.chip.m-and-a        linear-gradient(135deg, #ff8787, #ef5a5a)   /* M&A and major funding */
.chip.partnership    linear-gradient(135deg, #c65cdf, #9931b8)   /* Strategic partnerships / integrations */
```

Never invent new class names — the inline CSS won't style them. Pick the closest match.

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

## 8. Output format — CRITICAL

Return **ONLY** the complete HTML document as your final response.

- Start with `<!doctype html>` and end with `</html>`.
- No preamble, no commentary, no markdown fences, no explanation.
- The GitHub Actions workflow saves your response verbatim to `briefs/mobile-distribution/{{TODAY}}.html`.

Any text outside the `<!doctype html>` … `</html>` range will be stripped, so don't waste tokens on it.

## 9. Quality bar

- **Gaming-only filter applies to every item.** If you cannot say "this lands on mobile gaming distribution or monetization", drop the item, even if it's an interesting general-mobile story.
- Dates must be correct (anchor to today: {{TODAY}}).
- **Reversal context is mandatory.** If a partnership, launch, fee change, or deal was announced and then reversed / paused / retracted within the window (or before today), the reversal is mandatory context on the card — in the sub, the Why-you, or both.
- **Every item on the page must end with a clickable source link — no exceptions.** Every New-this-week row, every Focus Today card, every Hot Topics card, and every On Watch bullet carries its own `<a>` link (primary source preferred; reputable secondary press as fallback). An item without a source link is not shippable — drop the item rather than publish it unsourced.
- "Why you" notes must tie to a concrete Aptoide Connect surface — Aptoide iOS marketplace positioning (EU / BR / JP / KR), Partner Console game-feed routing to a named partner store, Developer Console game-studio submission flow, the D2C web-shop pitch Connect makes to its customers, Aptoide's positioning vs a named competitor (Epic Games Store, Skich, Onside, AltStore PAL). The Aptoide Android / iOS Billing SDKs are a sibling team — when monetization-stack changes are in scope, frame the impact as "Connect customers' billing path" or "the monetization stack Connect's customers integrate with", never as "your Billing SDK".
- Keep to the word budget in the Writing-rules section — it is a cap, not a target. Count the words on the long fields (`What`, `.sa-body`, watchlist bullets) before you emit them.
- Each Focus Today card MUST end with a concrete Impact-on-Connect callout — mechanism-level, dated if possible, tied to a named Aptoide Connect surface. Never write an imperative to-do; describe what changes for Connect.
- Vibrancy is part of the brief's identity — keep the saturated gradients, glow stripes, and colour-mix halos described above. Do not flatten back to a monochrome card layout.
- Chip classes must come from the defined set (`ios-store`, `android-store`, `d2c`, `mor`, `ad-network`, `mmp`, `subscription`, `financing`, `m-and-a`, `partnership`). Pick the closest match — never invent new class names.
- **Cross-reference the other briefs, don't duplicate.** If an item is really a regulatory or AI-tools story dressed up in gaming clothes, drop it and trust the other brief to cover it. The honest test: "if I removed the gaming framing, does this become a regulatory or AI story?" If yes → not this brief.
- **Accept partial success.** If the week genuinely had little publishable mobile-gaming-distribution news, write a brief that says so honestly in the Hero sub-copy area rather than padding with low-quality items.
