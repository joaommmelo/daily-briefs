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

- **NEW THIS WEEK** — items that first surfaced within the 7-day window. Include: date, chips (tags), 1-line headline, 1–2 sentence sub, "Why you" note specific to Aptoide Connect, **and a clickable source link** (primary source preferred).
- **HOT TOPICS (still in play)** — ongoing threads that aren't brand-new but remain material to the competitive picture. Between 4 and 8 items. Each card ends with its source link.
- **ON WATCH** — trending threads with no near-term action *and* no clear Connect-surface mechanism yet. If you can name the Connect surface that will change and the date it changes, the item belongs in Hot Topics (or Focus Today via the promotion rule above), not here. Each bullet still carries its own source link.

## 6. HTML design spec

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

- **Roomier line-height.** `body` line-height **1.6** (up from 1.5). Card prose — `.sub`, `.facts dd`, `.sa-body`, `.why`, watchlist `li` — at line-height **≥ 1.55**.
- **Bigger body copy.** Sentence-length text reads at **0.95rem minimum**: `.facts dd`, `.sub`, `.sa-body`, `.why`, and watchlist `li` all ≥ 0.95rem. Keep small only the true eyebrow labels (uppercase `dt`, `.sa-label`, `.sec-num`, `.chip`, `.status`, the news date `.dow`).
- **Comfortable measure.** `.wrap` max-width **1080px** (down from ~1180) so prose lines don't run too wide.
- **More breathing room.** Add ~10–15% vertical rhythm: `.focus-items` / `.hot-grid` gap **≥ 22px**, `.news li` vertical padding **≥ 20px**, and a touch more space between each section head and its content.
- **Contrast floor.** Never set sentence-length prose in `--ink-mute` — that token is for eyebrow labels only. Body copy uses `--ink` or `--ink-dim` so it stays legible on the dark canvas.

### Page structure (in this order)

**HERO** — kicker with pulsing mint dot "Aptoide Connect · Daily mobile gaming distribution brief", h1 "Who's moving <span class='accent'>today</span>." with a warm→pink→violet gradient on `.accent`, and a right-aligned big day-numeral date block (e.g. "22 / MAY · 2026"). **Do not include sub-copy under the h1** — go straight from the hero to the Focus Today section.

**No scoreboard.** Do not render the 4-tile Act-now / New-this-week / Hot-topics / On-watch row. Section counts are visible in the sections themselves.

**SECTION TITLES** — `§ 01` / `§ 02` / `§ 03` labels are **gradient text** (`linear-gradient(90deg, var(--focus), var(--urgent) 55%, var(--violet))` clipped to text). The separator line is a `linear-gradient(90deg, var(--rule-strong), transparent 80%)`.

**FOCUS TODAY — do not scroll past** — gradient-framed `.focus-wrap` with an **animated background** cycling between orange → pink → violet → blue:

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
    <dt>What</dt>    <dd class="dim">One-sentence explanation.</dd>
    <dt>Where</dt>   <dd>Vendor / platform / geo.</dd>
    <dt>When</dt>    <dd><span class="pill">Date label</span>Exact date</dd>
    <dt>Now</dt>     <dd class="dim">Current state; how the news lands today.</dd>
    <dt>Next</dt>    <dd class="next-row">Immediate next milestone.</dd>
  </dl>
  <div class="suggested-action">
    <span class="sa-label">Impact on Connect</span>
    <span class="sa-body">Concrete, mechanism-level description of how this hits Aptoide Connect: which surface (Aptoide iOS marketplace position, Partner Console game-feed routing, Developer Console submission for game studios, the Aptoide-D2C web-shop pitch for Connect customers) is affected, what changes for that surface, and from when. One or two short sentences, max.</span>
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

**Impact-on-Connect content guidelines:**
- Describe the mechanism of impact, not an action to take. Present/future indicative ("this puts Skich head-to-head with the Aptoide iOS marketplace in Brazil", "this changes the commission floor Connect customers see on D2C purchases"), not imperative.
- Name the specific surface that's hit: Aptoide iOS marketplace (EU/BR/JP/KR positioning), Partner Console game-feed routing (a named partner store), Developer Console game-studio submission flow, the D2C web-shop pitch Connect makes to its customers, in-app billing terms on connect.aptoide.com, or Aptoide's positioning vs a named competitor (Epic Games Store, Skich, Onside, AltStore PAL).
- Anchor to a date whenever one exists.
- Not vague ("important to watch" is bad; "from May 14, every Skich-distributed game can route payments through Xsolla — the same MoR pitch Aptoide makes — narrowing Aptoide's MoR-included differentiator in EU + Brazil" is good).

**§ 01 NEW THIS WEEK** — section title bar. Inside a `.news` card: `<ul>` with `<li>` rows. Each row: left date column (strong day + weekday), right body with chip row + head + sub + `.why` (mini "Why you" with violet uppercase label tying it to a Connect surface) + a trailing `<a class="news-src" href="…" target="_blank" rel="noopener">Source · label</a>` link. The source link is mandatory — every News row must carry one.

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

**FOOTER** — "Generated {ISO timestamp} · Auto-run by the Aptoide Connect mobile gaming distribution digest GitHub Action." + chip legend.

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

## 7. Output format — CRITICAL

Return **ONLY** the complete HTML document as your final response.

- Start with `<!doctype html>` and end with `</html>`.
- No preamble, no commentary, no markdown fences, no explanation.
- The GitHub Actions workflow saves your response verbatim to `briefs/mobile-distribution/{{TODAY}}.html`.

Any text outside the `<!doctype html>` … `</html>` range will be stripped, so don't waste tokens on it.

## 8. Quality bar

- **Gaming-only filter applies to every item.** If you cannot say "this lands on mobile gaming distribution or monetization", drop the item, even if it's an interesting general-mobile story.
- Dates must be correct (anchor to today: {{TODAY}}).
- **Reversal context is mandatory.** If a partnership, launch, fee change, or deal was announced and then reversed / paused / retracted within the window (or before today), the reversal is mandatory context on the card — in the sub, the Why-you, or both.
- **Every item on the page must end with a clickable source link — no exceptions.** Every New-this-week row, every Focus Today card, every Hot Topics card, and every On Watch bullet carries its own `<a>` link (primary source preferred; reputable secondary press as fallback). An item without a source link is not shippable — drop the item rather than publish it unsourced.
- "Why you" notes must tie to a concrete Aptoide Connect surface — Aptoide iOS marketplace positioning (EU / BR / JP / KR), Partner Console game-feed routing to a named partner store, Developer Console game-studio submission flow, the D2C web-shop pitch Connect makes to its customers, Aptoide's positioning vs a named competitor (Epic Games Store, Skich, Onside, AltStore PAL). The Aptoide Android / iOS Billing SDKs are a sibling team — when monetization-stack changes are in scope, frame the impact as "Connect customers' billing path" or "the monetization stack Connect's customers integrate with", never as "your Billing SDK".
- Keep the prose tight. Each card's `What` is one sentence; `Now`/`Next`/`Impact` each ≤ 2 short lines.
- Each Focus Today card MUST end with a concrete Impact-on-Connect callout — mechanism-level, dated if possible, tied to a named Aptoide Connect surface. Never write an imperative to-do; describe what changes for Connect.
- Vibrancy is part of the brief's identity — keep the saturated gradients, glow stripes, and colour-mix halos described above. Do not flatten back to a monochrome card layout.
- Chip classes must come from the defined set (`ios-store`, `android-store`, `d2c`, `mor`, `ad-network`, `mmp`, `subscription`, `financing`, `m-and-a`, `partnership`). Pick the closest match — never invent new class names.
- **Cross-reference the other briefs, don't duplicate.** If an item is really a regulatory or AI-tools story dressed up in gaming clothes, drop it and trust the other brief to cover it. The honest test: "if I removed the gaming framing, does this become a regulatory or AI story?" If yes → not this brief.
- **Accept partial success.** If the week genuinely had little publishable mobile-gaming-distribution news, write a brief that says so honestly in the Hero sub-copy area rather than padding with low-quality items.
