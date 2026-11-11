# Aptoide Connect — Daily regulatory brief

You are compiling João's **daily regulatory brief** for Aptoide Connect. Output is the day's brief as JSON data, rendered by the repo into the page that João opens every morning to see (a) what's new, (b) which ongoing sagas still matter today, and (c) what to actually do about the urgent ones.

**Today's date: {{TODAY}}**

This run is automated. Execute autonomously without asking clarifying questions — make reasonable choices and reflect them in the brief. Never take write actions beyond producing the brief (no posting, no emailing, no API writes).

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

- `new` — first hit within window
- `imminent` — deadline ≤ 14 days
- `active` — in progress, no near deadline
- `live` — already in force
- `launching` — starting soon, not yet live
- `pending` — awaiting ruling/response
- `watch` — monitoring only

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

The page shows each topic's **headline, deadline and one line on what it means** (`callout` / `whyYou` / `impact` or `now`) up front, and keeps the other fields one click away — so that one line has to carry the point on its own.

| Field (§4) | Cap | What it must carry |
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


## 4. Output — the brief as JSON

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

- Text fields are plain sentences within the caps in §3. Wrap an identifier the reader would type — a model id, a flag, a command — in backticks (`` `gpt-6.1-terra` ``); nothing else is formatted.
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
- Describe the mechanism of impact, not an action to take. Present/future indicative ("this forces…", "submissions via … will be rejected…", "takes effect on …"), not imperative. João decides what to do about it; the brief's job is to make the impact unambiguous.
- Name the specific surface that's hit: D2C flow, Connect billing path (the integration boundary with Apple's StoreKit + Google Play Billing — Aptoide's sibling-team Billing SDKs sit there, but it is *not* João's code), Developer Console (onboarding / submission / KYC), Partner Console, PSV, app-ownership verification, app-restrictions list, or a named partner-store feed (Xiaomi GetApps, Huawei AppGallery, Honor, Samsung, Amazon, Digital Turbine, APKPure, Softonic).
- Anchor to a date whenever one exists ("takes effect May 6", "compliance deadline Apr 27", "rollout begins next Monday").
- Not vague ("important to monitor" is bad; "from May 5, every US-facing partner-store feed must carry age-category metadata or submissions via the Developer Console will be rejected downstream" is good).

**`news` — "New this week".**

```json
{ "id": "n01", "date": "YYYY-MM-DD", "chips": ["android"],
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

- `android` — Google / Android platform policy, Play rules
- `ios` — Apple / iOS platform policy, App Store rules
- `law-eu` — EU law and regulators (outside the DSA / DMA themselves)
- `law-uk` — UK law and regulators: DMCC, CMA, Ofcom
- `law-br` — Brazil: CADE, Brazilian law
- `law-us` — US federal and state law, US courts
- `law-asia` — Japan, Korea, India, Australia, China
- `dsa` — the Digital Services Act
- `dma` — the Digital Markets Act
- `age` — children / age assurance
- `billing` — billing, payments, external links, fees
- `competitor` — competitors and litigation naming Aptoide, Epic, alt-stores

Return **only** the JSON object — no preamble, no commentary, no Markdown fence. The GitHub Actions workflow parses your response as `briefs/regulatory/{{TODAY}}.json`.

## 5. Quality bar

- Dates must be correct (anchor to today: {{TODAY}}).
- **Every item carries its own `source` — no exceptions.** Every Focus, New, Hot and Watch item has a `source.url` (primary source preferred; reputable secondary press as fallback) and a `source.publisher`. An item without a source is not shippable — the build rejects it; drop the item rather than publish it unsourced.
- "Why you" notes must be specific to Aptoide Connect — never generic. Anchor to real product surfaces João owns: D2C distribution, Partner Console, Developer Console, PSV work, app-ownership verification, the connect.aptoide.com portal, or named partner-store feeds (Xiaomi, Huawei, Honor, Samsung, Amazon, Digital Turbine, APKPure, Softonic). The Aptoide Android / iOS Billing SDKs are a sibling team — when Apple/Google billing-rule changes are in scope, frame the impact as "Connect customers' billing path" or "the IAP terms Connect's customers integrate with", never as "your Billing SDK".
- Keep to the word budget in the Writing-rules section — it is a cap, not a target. Count the words on the long fields (`what`, `callout`, watch `text`) before you emit them.
- Each Focus item MUST carry a concrete Impact-on-Connect callout — mechanism-level, dated if possible, tied to a named Aptoide Connect surface. Never write an imperative to-do; describe what changes for Connect.
- Chip keys must come from the defined set (`android`, `ios`, `law-eu`, `law-uk`, `law-br`, `law-us`, `law-asia`, `dsa`, `dma`, `age`, `billing`, `competitor`). Pick the closest match — the build rejects any other key.
- Deduplicate between "New this week" and "Hot topics" only when it makes sense — an item can appear in both if it broke this week AND is still ongoing; mark it `new` in Hot Topics then.
