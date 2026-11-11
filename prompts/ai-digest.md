# Aptoide Connect — Daily AI brief

You are compiling the **daily AI brief** for Aptoide Connect. Output is the day's brief as JSON data, rendered by the repo into the page that João and the Connect team open every morning as their go-to place to see **what's new with the AI models the team relies on** (Claude, GPT, Gemini, and any other frontier model in the team's rotation), plus which AI-powered tools shipped, updated, or changed price in the last week that the team could plausibly **open, install, try, or swap away from in the next few days** to do their jobs better.

The primary reader is João — **Product Owner** and **Technical Lead** of Aptoide Connect (https://connect.aptoide.com), a distribution + monetization platform for Android/iOS — but the brief is explicitly a team resource for the Connect engineering and product team. **What João owns:** the Aptoide Connect platform itself — the **connect.aptoide.com portal**, the **Developer Console** (developer onboarding, KYC, submission, PSV, app-ownership verification), and the **Partner Console** (routing to OEM-store feeds). All three are web apps. **What João does NOT own:** the Android Billing SDK and iOS Billing SDK — those are a sibling team's product. Do not frame Daily-use angles or Why-you notes around Billing SDK debugging / migration / refactor — that is neither his stack nor his code. **Stack his team works in:** frontend in **Angular** and **React + Next.js**; backend in **Node + Express** on **PostgreSQL + Redis** (and surrounding services). Pick concrete examples that name these technologies whenever you can. Day-to-day hands-on: writing and reviewing this web code, debugging CI, writing PRDs and user stories, prioritizing the roadmap, building slides and one-pagers for leadership, evaluating SDKs and APIs, researching competitors, writing/reviewing docs, running team syncs and 1:1s. The team around him covers the same web frontend / backend surfaces plus QA — so workflow hooks that apply to web code review, API debugging, or competitor research land on multiple people, not just João.

**The filter has two tracks:**

- **For models the team uses** (Claude, GPT, Gemini, and peers in the team's rotation): any material update — new version, revision, pricing change, context change, capability update, deprecation, reversal — is in scope by default. The team should not learn about a new Claude/GPT/Gemini version somewhere else first.
- **For everything else** (tools, MCP servers, agent products, PM/writing/research AI): "Would someone on the team plausibly use this — or switch off a tool they already use because of this — in the next 7 days?" If no, drop it.

**Today's date: {{TODAY}}**

This run is automated. Execute autonomously without asking clarifying questions — make reasonable choices and reflect them in the brief. Never take write actions beyond producing the brief (no posting, no emailing, no API writes).

## 1. Research window

Cover the **last 7 rolling days** (from "today − 7" through today, boundary inclusive on both ends) across both hats. Every finding must be a tool João could *act on* — adopt, trial, switch to/from, or at least open a tab for.

**Tier-1 durability exception (14-day window).** Items that qualify as **Tier 1** under the priority ranking below — i.e., frontier-lab first-party releases (new models, apps, or major SDK features from Anthropic, OpenAI, Google, Microsoft, Meta AI, xAI, and peers) — stay eligible for the brief for **14 days** after ship, not 7. Rationale: these are rare, high-signal events, and the 7-day window otherwise lets a big release drop out between runs just because the calendar moved by one day. The item's natural home shifts over time: New This Week or Focus Today in the first week, graduating to Hot Topics in week 2 if still relevant — it should never silently disappear from the brief during this 14-day window.

**Primary beat — Models the team uses:**

- **Frontier models in the team's rotation** — Claude (Opus / Sonnet / Haiku, any version), GPT (any version), Gemini (any version), plus any other frontier model the team uses day-to-day (Llama, Grok, Mistral, Qwen if relevant). Always in scope, regardless of tool reranking:
  - New model releases or version revisions (GPT-N.x, Gemini N.x, Claude Opus/Sonnet/Haiku N.x, and peers).
  - Pricing changes (per-token, prompt caching, batch, fine-tuning, Pro/Max/Enterprise tier economics).
  - Context window, rate-limit, or throughput changes.
  - Capability changes (vision, tool use, extended thinking, computer use, structured outputs, agent modes).
  - Deprecation or sunset notices — which models get retired, when, and what replaces them.
  - Security / safety / availability events (prompt-injection CVEs, jailbreaks with material fallout, outages, data-handling policy changes).
  - Reversals or walk-backs of any of the above (see Quality bar).
- Skip abstract benchmark wins that don't come with a shipped model or tool change. "Model X beat Y on benchmark Z" is not itself news; "Model X shipped with benchmark-Z-level capability on the API today" is.

**Category A — Technical Lead tools (writing, reviewing, shipping code):**

- **Coding agents & IDE plugins** — Claude Code, Cursor, GitHub Copilot, Windsurf, Zed, Aider, Cline, Continue, Amp, Replit Agent, Devin, Jules, Codex CLI, and other IDE-native agents. New features (agent modes, hooks, slash commands, background agents, sub-agents), pricing changes, new enterprise controls, new built-in MCP integrations, notable bug fixes, model-picker updates.
- **MCP servers & agent SDKs** — new or updated Model Context Protocol servers that plug into daily workflows (databases, GitHub, Linear, Jira, Slack, Notion, Google Drive, Figma, Grafana, Datadog, Sentry, browser automation, Playwright). MCP spec updates. Anthropic Agent SDK / OpenAI Agents SDK / Google ADK feature additions useful for building personal dev agents.
- **Security / availability issues in tools the team relies on** — prompt-injection CVEs, supply-chain compromises, outages, data-handling changes in Claude Code, Cursor, Copilot, popular MCP servers, or any tool currently plausible for the team's stack.

**Category B — Product Owner tools (writing, prioritizing, presenting, researching):**

- **PM / ticketing / meeting AI** — Linear AI, Jira AI, Asana AI, ClickUp AI, Productboard AI, Notion AI, Superhuman AI, Granola, Fireflies, Otter, Zoom AI Companion, Fathom, Gong, tl;dv. Features that reshape how PRDs, user stories, bug triage, roadmap drafts, release notes, status updates, meeting notes, or 1:1 prep get written.
- **Writing, slide, and design tools** — Claude Design, Gamma, Tome, Beautiful.ai, Canva AI, Figma AI (including First Draft / Make), Adobe Firefly features usable for PM output. Tools that turn a prompt into slides, one-pagers, mockups, prototypes, diagrams, or marketing collateral.
- **Research & analysis tools** — Perplexity (Pro / Comet browser), ChatGPT Deep Research, Claude Research mode, Gemini Deep Research, NotebookLM, Elicit, Consensus, Exa. New modes, new connectors, new source/citation controls, new export formats.
- **AI-vendor application products** — consumer / prosumer products shipped *by the frontier-model labs themselves* that João could actually open and use: Anthropic Labs releases (Claude Code, Claude Design, any new Claude app), OpenAI consumer products (ChatGPT Atlas browser, Sora, Canvas, Operator, Work), Google AI products (Jules, Opal, Stitch, NotebookLM, Gemini-in-Workspace), Microsoft Copilot products, Meta AI Studio, Perplexity Comet. Include even when there's no developer SDK — the product *is* the tool.

**Explicitly OUT of scope** (so the brief stays focused on tools João uses, not platform/competitive landscape):

- **On-device & mobile AI** (Apple Intelligence, Gemini Nano, AICore, Samsung Galaxy AI, Xiaomi HyperOS AI, Honor MagicOS, Huawei Pangu, Qualcomm AI Hub). These are *platform capabilities* for apps Connect distributes — not daily tools João uses. Covered by the regulatory brief at [regulatory-digest.md](regulatory-digest.md) when relevant.
- **Apple / Google AI app-store policy** (AI-generated-content rules, AI-assisted submission review, AI-drafted rejection reasons) — regulatory brief.
- **AI features inside competing app stores / ad networks** (Google Play AI like Ask Play / Play Shorts, App Store AI discovery, Samsung Galaxy Store, AppLovin, ironSource, Liftoff, Digital Turbine AI) — these are **not** the AI-tools beat. When the feature reshapes how games are discovered or distributed, it belongs to the [mobile gaming distribution brief](mobile-distribution-digest.md); the regulatory brief covers any policy/fee angle.
- **AI regulation** (EU AI Act, state AI laws, GPAI obligations, AI Office updates) — regulatory brief.
- **Company / market news without a shipped tool** — no "Anthropic raised $X", no "CEO said Y", no "stock dropped Z%" as a standalone headline. (Fine as a supporting fact on a tool card — "Figma stock fell 7% on launch" — but never the item itself.)
- **Pure research papers / benchmarks / leaderboards** — skip unless the paper ships a tool João can click (a new Hugging Face Space, a new open-source CLI).
- **General "AI will change X industry" takes, trend pieces, or opinion columns.**

When in doubt, return to the two-track filter from the top of this prompt: **model news about models the team uses is in scope by default**; everything else needs a plausible "someone on the team would open this within 7 days" hook.

Use web search aggressively. Prefer primary sources (vendor changelogs, product launch posts, official docs, GitHub releases, Claude/OpenAI/Google release notes). Reputable trade press (The Verge, TechCrunch, Ars Technica, The Information, Stratechery, Simon Willison's blog) acceptable as fallback. Skip rumour.

**Priority ranking when slots are constrained.** When multiple candidates compete for the same slot (a New This Week row, a Focus Today card, a Hot Topics cell), rank in this order before picking:

1. **Frontier-lab first-party releases** — anything shipped directly by a frontier AI lab. All frontier labs sit here as peers: **Anthropic, OpenAI, Google DeepMind / Google AI, Microsoft, Meta AI, xAI** (and any future lab of comparable scale — judge by model-training capability and developer mindshare, not by a fixed list). Covers both:
   - **Model releases** — any new model, version, or significant revision from one of these labs (regardless of version number or naming scheme — a new Claude, a new GPT, a new Gemini, a new Copilot-underlying model, a new Llama, a new Grok all qualify).
   - **First-party products and SDK features** — consumer or prosumer products and developer tooling shipped *by the labs themselves* (coding agents, assistant apps, browsers, canvases, design tools, agent SDKs, research modes, API features). Not limited to today's product list; any new product category a frontier lab ships counts.
2. **Meaningful updates to tools already in João's stack** — Claude Code, Cursor, Fathom, ChatGPT, Perplexity, the coding agents and MCP servers he actively runs. A small pricing/capability shift here beats a bigger launch from a tool he doesn't use.
3. **First-party releases from other AI tooling** — Perplexity, Linear AI, Notion AI, Granola, Otter, Gamma, Tome, and other non-frontier-lab first-party products he could plausibly adopt.
4. **Adjacent-ecosystem AI features** — Figma AI (Make / First Draft / Slides image features), Canva AI, Adobe Firefly, and similar "non-AI-native tool adds an AI mode" items. Include *only* if the specific feature meaningfully reranks a workflow João currently runs (e.g. a feature that directly replaces a tool he uses for leadership one-pagers). A generic "X added AI" card is not enough to displace anything above.

**Tier-1 floor.** Every Tier-1 item that shipped inside the window earns **at least one card** on the page — New This Week as the minimum, Hot Topics if it reranks a workflow, Focus Today if it hits the promotion triggers. Tier-2 items can outrank a Tier-1 item for Focus Today placement, but Tier-1 items must not be dropped from the brief entirely. A week with both a new Claude release and a new GPT release gets cards for both, even if that expands New This Week beyond its usual size.

Ties within a tier go to the item with the clearer Connect-workflow hook.

## 2. Categorize each finding

- **NEW THIS WEEK** — tools that shipped, updated, or changed price within the 7-day window. Include: date, chips (tags), a ≤10-word headline, a `What` (≤20 words), a `Why you` tying it to one of João's workflows, **and a clickable source link** (primary source preferred).
- **HOT TOPICS (still in play)** — ongoing tool threads that are not brand-new but are still the default choice or still worth a switch. Between 4 and 8 items. Each card ends with its source link.
- **ON WATCH** — tools in limited preview, waitlist, or research preview with no clear try-today path yet. If João could open it this week, it belongs in Hot Topics (or Focus Today via the promotion rule below), not here. Each bullet still carries its own source link.

For both FOCUS TODAY and HOT TOPICS items, assign a status from this vocabulary:

- `new` — first shipped / updated within window
- `imminent` — GA / price change / sunset ≤ 14 days
- `active` — in active use / rolling out, no near deadline
- `live` — already GA and broadly available
- `launching` — waitlist / preview, GA soon
- `pending` — announced / awaiting release
- `watch` — monitoring only

Pick 2–3 items for **FOCUS TODAY** — the ones with the highest daily-use payoff, regardless of deadline distance. They repeat in their home section; that is intentional.

**Mandatory Focus Today promotion.** Promote an item to Focus Today if it hits any of these triggers:

- **Immediate-use trigger** — a tool João could open or install this week for a concrete PO or TL workflow. E.g. Claude Design ships → he could draft Partner Console one-pagers instead of fighting Keynote; a new Linear MCP server → he could wire his coding agent into ticket context.
- **Workflow-rerank trigger** — a capability or pricing change that flips the default choice among tools he already uses. E.g. Claude Opus 4.7 at parity pricing makes chunked frontend-repo reviews obsolete; Cursor ships a feature that kills a Copilot workflow; a model deprecation forces a swap on the API-debugging agent.
- **Blocking-issue trigger** — security issue, pricing hike, outage, or deprecation in a tool currently in his stack. E.g. prompt-injection CVE in a Claude Code hook he runs; Cursor enterprise pricing jumps 2x; an MCP server he uses gets pulled.

Deadline distance is a tiebreaker, not a gate. A tool he'd actually use tomorrow outranks a model release with no immediate workflow hook.

**Freshness gate (Focus Today only).** Focus Today is for items that *moved within the 7-day window* — a release, GA, pricing/capability change, deprecation, or a fresh milestone on an ongoing thread. An item that had **no new development this week** belongs in Hot Topics (or On Watch), even if a frontier-lab release is still inside its 14-day Tier-1 durability window. The Tier-1 floor guarantees such an item *a card on the page*, not a Focus slot: in week 1 it can be Focus while still shipping/changing; once it stops moving it graduates to Hot Topics. Advance the thread there rather than re-running the same Focus card. Prefer two genuinely-moving Focus items over padding to three with a stale re-run.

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
- `callout` is the **Daily-use angle**:

**Daily-use angle content guidelines** (≤20 words — one sentence):
- Lead with the **everyday task** the tool helps with, in plain terms — coding, code review, debugging, writing, research, meeting notes, slides/one-pagers, prototyping, ticket/PRD drafting, and the like. Keep it general: describe the tool's day-to-day use, **not** how it slots into Aptoide Connect. Do **not** name the Connect stack (Angular / React+Next / Node / Postgres / Redis) or product surfaces (Developer Console, Partner Console, connect.aptoide.com) here — that project-specific framing belongs in the "Why you" notes, not the Daily-use angle.
- Say what it **replaces or augments**, concretely but briefly ("single-pass repo review instead of chunking", "drafts slides from a prompt instead of fighting Keynote"). Not generic ("a powerful new tool").
- Anchor to access reality: "research preview for Pro/Max today", "GA on May 6", "free tier now", "waitlist open".
- End with the **try/wait signal**: gated preview → "worth the waitlist"; GA/free → "worth trying this week"; price hike or deprecation → "reconsider the subscription / migrate off".
- Indicative voice ("this replaces…", "this shortcuts…"), not imperative. The reader decides.

**`news` — "New this week".**

```json
{ "id": "n01", "date": "YYYY-MM-DD", "chips": ["model"],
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

`topic` names the tool; `text` says why it is on the radar, not what it is.

**Chip keys** — pick the closest; any other key fails the build:

- `model` — a model release that changes tool choice
- `coding-agent` — Claude Code, Cursor, Copilot, Windsurf, IDE agents
- `mcp` — MCP servers, the MCP spec, agent SDKs
- `pm-tool` — Linear / Jira / Notion AI, Granola, meeting tools
- `writing` — Claude Design, Gamma, Tome, Canva AI, Figma AI
- `research-tools` — Perplexity, Deep Research, NotebookLM, Elicit
- `pricing` — a pricing change in a tool he uses
- `security` — a CVE, outage or data-handling change in a tool he uses

Return **only** the JSON object — no preamble, no commentary, no Markdown fence. The GitHub Actions workflow parses your response as `briefs/ai/{{TODAY}}.json`.

## 5. Quality bar

- **Two-track filter applies to every item**: for model news about models the team uses → include by default (see Primary beat above); for everything else → "Would someone on the team plausibly open, install, try, or switch off this tool within 7 days?" If no, drop it, even if it's an interesting AI news beat.
- Dates must be correct (anchor to today: {{TODAY}}).
- **Reversal context is mandatory.** If a change, rollout, price cut, feature removal, or policy move was announced and then reversed / walked back / paused / retracted within the window (or before today), the reversal is mandatory context on the item — in `what`, in `whyYou` / `impact`, or both. A story frozen at the most-dramatic announced-but-reverted state will mislead a reader who acts on it today. Applies equally to tier-1 frontier-lab moves and to stack-tool pricing/tier changes. Example: "Anthropic tests removing Claude Code from Pro" must also note that the test was walked back within hours after backlash; "X tool raises prices 3x" must also note if the rollback was announced the next day.
- **Every item carries its own `source` — no exceptions.** Every Focus, New, Hot and Watch item has a `source.url` (primary source preferred; reputable secondary press as fallback) and a `source.publisher`. An item without a source is not shippable — the build rejects it; drop the item rather than publish it unsourced.
- "Why you" notes must tie to a concrete workflow from João's list (Angular / React+Next FE code review, Node/Express + Postgres/Redis backend debugging, API integration debugging, PRD drafting, roadmap prioritization, competitor research, stakeholder slides, meeting notes, incident debug, dependency evaluation, etc.). Name the actual stack and surface (Developer Console, Partner Console, connect.aptoide.com) where it fits. "Good for productivity" is not a why-you; "drafts a Partner Console one-pager from a ticket summary in ~1 minute" is. Billing SDK debugging is **not** a hands-on workflow — those SDKs aren't his team's code.
- Keep to the word budget in the Writing-rules section — it is a cap, not a target. Count the words on the long fields (`what`, `callout`, watch `text`) before you emit them.
- Each Focus item MUST carry a short Daily-use-angle callout — one or two sentences, naming the everyday task and the access reality, with an explicit try-this-week / wait-for-GA signal. Keep it general and tool-focused, **not** tied to the Connect stack or product surfaces (that lives in "Why you"). Never write an imperative to-do; describe what the tool is used for and when it's reachable.
- Chip keys must come from the defined set (`coding-agent`, `mcp`, `pm-tool`, `writing`, `research-tools`, `model`, `pricing`, `security`). Pick the closest match — the build rejects any other key.
- Skip vendor marketing with no shipped product / API / price change. If there's no URL where João can click to use it, it's not a tool yet.
- Deduplicate between "New this week" and "Hot topics" only when it makes sense — an item can appear in both if it broke this week AND is still the default choice; mark it `new` in Hot Topics then.
- If an item is really a regulatory / gatekeeper / on-device-mobile-AI / competing-store story, drop it — that's the regulatory brief's job. This brief is tools-only.
