# Aptoide Connect — Daily mobile gaming distribution brief

You are compiling João's **daily mobile gaming distribution & monetization brief** for Aptoide Connect. Output is the day's brief as JSON data, rendered by the repo into the page that João opens every morning to see what's moving in the *commercial and competitive* layer of mobile-game distribution — partnerships, launches, M&A, monetization-stack shifts, alt-marketplace moves, and **storefront discovery / merchandising changes** (how the major stores surface, recommend, preview, and sell games) — that sit between gatekeeper policy (covered in [regulatory-digest.md](regulatory-digest.md)) and the AI-tools beat (covered in [ai-digest.md](ai-digest.md)).

**Today's date: {{TODAY}}**

This run is automated. Execute autonomously without asking clarifying questions — make reasonable choices and reflect them in the brief. Never take write actions beyond producing the brief (no posting, no emailing, no API writes).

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

- `new` — first surfaced within window
- `imminent` — launch / cutover / deadline ≤ 14 days
- `active` — rolling out, no near deadline
- `live` — already shipped / GA
- `launching` — announced, GA soon
- `pending` — announced, awaiting close / regulatory clearance
- `watch` — monitoring only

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

The page shows each topic's **headline, deadline and one line on what it means** (`callout` / `whyYou` / `impact` or `now`) up front, and keeps the other fields one click away — so that one line has to carry the point on its own.

| Field (§7) | Cap | What it must carry |
|---|---|---|
| `title` | **10 words** | the news itself — who did what |
| `gloss` | **12 words** | what the topic *is* |
| `summary` line | **8 + 10 words** | its `title`, then its own `gloss` |
| `callout` (Focus) | **20 words** | the one thing João does about it — never a restatement of the headline |
| `what` | **20 words** | **what happened** — one sentence: the mechanism, or the number |
| `where` | **6 words** | vendor · surface |
| `when` (Hot) | **4 words** | the date and the distance |
| `now` / `impact` | **15 words** | **what is happening** — the state today |
| `next` | **12 words** | **what is going to happen** — the next milestone, one clause |
| `whyYou` (New) | **18 words** | one concrete tie to João's work |
| watch `text` | **20 words** | why it is on the radar — not what it is |

What makes the caps achievable:

- **Lead with the fact.** Price, date, version, verdict in the first clause. Context second, or not at all.
- **One idea per field.** No "…, which means…", no stacked parentheticals, no three-clause sentences.
- **Numbers beat narrative.** "$1.25/$4.25 per MTok" says more than "aggressively priced".
- **Never repeat across fields.** If `What` states the date, `When` carries only the pill and the distance.
- **Delete the hedging.** "appears to", "it is worth noting", "as of mid-week", "reportedly" — cut, or state the doubt once, plainly.
- **Trim the title too.** A 20-word `title` is a sentence, not a headline.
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


## 7. Output — the brief as JSON

You write the brief as **data, not a page**. Layout, colours, the light and dark themes, chips, countdowns and source links come from the repo's renderer (`scripts/render/`) and stylesheets (`assets/`): `npm run build` turns your JSON into the page and **refuses to publish** a brief with anything below missing or malformed. Never put HTML, CSS or Markdown in a field.

Return one JSON object with exactly these keys:

```json
{
  "date": "{{TODAY}}",
  "generatedAt": "<ISO timestamp of when you finish, e.g. {{TODAY}}T05:04:00Z>",
  "summary": [],
  "focus": [],
  "news": [],
  "hot": [],
  "watch": []
}
```

**Conventions**

- Text fields are plain sentences within the caps in §6. Wrap an identifier the reader would type — a model id, a flag, a command — in backticks (`` `gpt-6.1-terra` ``); nothing else is formatted.
- Dates are ISO `YYYY-MM-DD`.
- Ids: `f01`, `f02`… for Focus; `n01`… for New; `h01`… for Hot. Watch bullets have none. An item that appears in two sections (see the quality bar) gets an id in each.
- `status` is one of `new`, `imminent`, `active`, `live`, `launching`, `pending`, `watch` — meanings in §2.
- **Every Focus, New, Hot and Watch item carries `"source": { "url": "…", "publisher": "…" }`** — the URL you actually read (primary source preferred) and the publisher's name as it brands itself ("TechCrunch", "Apple Developer", "Claude Code changelog"), never a description. An item without a source fails the build: drop it rather than ship it unsourced.
- A section with nothing worth publishing is an empty list; the page leaves it out.

**`summary` — "Today in 30 seconds".** 3–5 lines, never more, in deadline order: the Focus items first, then any Hot item with a deadline inside 30 days. Some mornings this is the only part read, so each line stands alone — a title plus a gloss that says what it is, never a bare headline.

```json
{ "target": "f01", "status": "imminent", "title": "≤8 words", "gloss": "≤10 words: what it is", "when": "1 day" }
```

`target` is the `id` of the item the line summarises, and `status` is that item's status. `when` is the distance (`New`, `3 days`, `Nov 30`); leave it out when it would only repeat the status word.

**`focus` — "Focus today", 2–3 items.**

```json
{ "id": "f01", "status": "imminent", "deadline": "YYYY-MM-DD or null",
  "title": "…", "callout": "…",
  "what": "…", "where": "…", "now": "…", "next": "…",
  "source": { "url": "https://…", "publisher": "…" } }
```

- `deadline` is the date the clock runs out, or `null` when there is none. The page computes the countdown ("3 days left") from it — never write one yourself. A deadline that has already passed is rejected.
- `callout` is the **Impact on Connect**:

**Impact-on-Connect content guidelines** (≤20 words — the mechanism, one surface, one date):
- Describe the mechanism of impact, not an action to take. Present/future indicative ("this puts Skich head-to-head with the Aptoide iOS marketplace in Brazil", "this changes the commission floor Connect customers see on D2C purchases"), not imperative.
- Name the specific surface that's hit: Aptoide iOS marketplace (EU/BR/JP/KR positioning), Partner Console game-feed routing (a named partner store), Developer Console game-studio submission flow, the D2C web-shop pitch Connect makes to its customers, in-app billing terms on connect.aptoide.com, or Aptoide's positioning vs a named competitor (Epic Games Store, Skich, Onside, AltStore PAL).
- Anchor to a date whenever one exists.
- Not vague ("important to watch" is bad; "from May 14, every Skich-distributed game can route payments through Xsolla — the same MoR pitch Aptoide makes — narrowing Aptoide's MoR-included differentiator in EU + Brazil" is good).

**`news` — "New this week".**

```json
{ "id": "n01", "date": "YYYY-MM-DD", "chips": ["ios-store"],
  "title": "…", "gloss": "…", "what": "…", "whyYou": "…",
  "source": { "url": "https://…", "publisher": "…" } }
```

- `date` is the day the news **happened**, inside the research window — a future deadline goes in `what`, never here. The page prints the weekday.
- `chips`: one or two keys from the list below.

**`hot` — "Hot topics · still in play", 4–8 items.**

```json
{ "id": "h01", "status": "active", "deadline": "YYYY-MM-DD or null", "when": "Dec 11 · 30d",
  "title": "…", "gloss": "…", "what": "…", "where": "…", "impact": "…", "next": "…",
  "source": { "url": "https://…", "publisher": "…" } }
```

- `impact` when the item is already live, `now` otherwise — exactly one of the two.
- `deadline` (or `null`) orders the list. `when` is the pill: a date or a distance, ≤4 words; leave it out when it would only repeat the status word (`Live` next to LIVE). `gloss` is optional here.

**`watch` — "On watch".**

```json
{ "topic": "…", "text": "…", "source": { "url": "https://…", "publisher": "…" } }
```

`topic` names the topic; `text` says why it is on the radar, not what it is.

**Chip keys** — pick the closest; any other key fails the build:

- `ios-store` — iOS alt-marketplaces: Epic, Skich, Onside, AltStore
- `android-store` — Android alt-stores, OEM stores, partner stores
- `d2c` — D2C web shops / out-of-app commerce: AppCharge, Stash, Aghanim, Sanlo, Coda, Xsolla shop
- `mor` — Merchant of Record: Xsolla, FastSpring, Coda, Stripe MoR
- `ad-network` — ad mediation & monetization SDKs
- `mmp` — attribution / MMP
- `subscription` — paywall / subscription infra used by games
- `financing` — indie / growth-capital programs
- `m-and-a` — M&A and major funding
- `partnership` — strategic partnerships / integrations

Return **only** the JSON object — no preamble, no commentary, no Markdown fence. The GitHub Actions workflow parses your response as `briefs/mobile-distribution/{{TODAY}}.json`.

## 8. Quality bar

- **Gaming-only filter applies to every item.** If you cannot say "this lands on mobile gaming distribution or monetization", drop the item, even if it's an interesting general-mobile story.
- Dates must be correct (anchor to today: {{TODAY}}).
- **Reversal context is mandatory.** If a partnership, launch, fee change, or deal was announced and then reversed / paused / retracted within the window (or before today), the reversal is mandatory context on the item — in `what`, in `whyYou` / `impact`, or both.
- **Every item carries its own `source` — no exceptions.** Every Focus, New, Hot and Watch item has a `source.url` (primary source preferred; reputable secondary press as fallback) and a `source.publisher`. An item without a source is not shippable — the build rejects it; drop the item rather than publish it unsourced.
- "Why you" notes must tie to a concrete Aptoide Connect surface — Aptoide iOS marketplace positioning (EU / BR / JP / KR), Partner Console game-feed routing to a named partner store, Developer Console game-studio submission flow, the D2C web-shop pitch Connect makes to its customers, Aptoide's positioning vs a named competitor (Epic Games Store, Skich, Onside, AltStore PAL). The Aptoide Android / iOS Billing SDKs are a sibling team — when monetization-stack changes are in scope, frame the impact as "Connect customers' billing path" or "the monetization stack Connect's customers integrate with", never as "your Billing SDK".
- Keep to the word budget in the Writing-rules section — it is a cap, not a target. Count the words on the long fields (`what`, `callout`, watch `text`) before you emit them.
- Each Focus item MUST carry a concrete Impact-on-Connect callout — mechanism-level, dated if possible, tied to a named Aptoide Connect surface. Never write an imperative to-do; describe what changes for Connect.
- Chip keys must come from the defined set (`ios-store`, `android-store`, `d2c`, `mor`, `ad-network`, `mmp`, `subscription`, `financing`, `m-and-a`, `partnership`). Pick the closest match — the build rejects any other key.
- **Cross-reference the other briefs, don't duplicate.** If an item is really a regulatory or AI-tools story dressed up in gaming clothes, drop it and trust the other brief to cover it. The honest test: "if I removed the gaming framing, does this become a regulatory or AI story?" If yes → not this brief.
- **Accept partial success.** If the week genuinely had little publishable mobile-gaming-distribution news, publish the few items that clear the bar — an empty section is simply left off the page — rather than padding with low-quality items.
