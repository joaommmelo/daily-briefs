# Rules every brief follows

These rules are shared by every brief. The beat prompt above says what to cover, for whom, and the beat's own
settings: its **horizon**, its **search budget**, its callout, its Focus triggers, its sources and its chips. Where two
rules collide, §8 says which one wins.

The run is unattended. Make reasonable choices without asking. Take no action beyond producing the brief: no posting,
no emailing, no API writes.

## 1. A daily brief

Most mornings the reader opens the brief, but not every morning. The brief keeps two promises:

- **Read yesterday, and today is short and new.** A card is on the page only because its thread moved (or a beat floor
  keeps it). A thread that didn't move gets one row at most.
- **Skip a few days, and nothing still in play is lost.** An item whose deadline falls inside the horizon stays on the
  page until the deadline passes, and an open thread stays until it resolves or goes a horizon without moving.

**The previous brief is your baseline.** You are given the most recent earlier brief for this beat, and what the other
briefs of the last 7 days carried. Before you search afresh, list the threads the previous brief carried (Focus, Hot,
Coming up, Ongoing, Watch, every `next` milestone and every `deadline`) and check each one for movement. Check each one
at a page you open today, not from the previous brief's wording. The previous brief can be wrong: past briefs kept a
released model listed as a rumour, and carried a deal that no one had confirmed for a week. Checking a thread does not
mean keeping it: it stays on the page only under the rules in §2.

**Nothing in play falls off by accident.** Then go through what the other briefs of the last 7 days carried. A thread
there that is still open, or whose deadline is still ahead, and that the previous brief dropped without saying it
resolved, is a lost thread. Check it like any carried thread and put it back where §2 says: a card if it moved, Coming
up if its deadline is inside the horizon, Ongoing if it is open with no such deadline. A thread leaves the page only for
a reason you can name: it resolved, its deadline passed, it went a horizon without moving, or a full section had no room.

**New means new to the reader:** a development dated in the last 7 days (the window) that no earlier brief carried.
Usually that means something that happened since the previous brief, on or after that brief's date, because it was
written early that morning. It can also be a **late catch**: a development from earlier in the window that every brief
since then missed. A late catch is dated the day it happened, like any New item. Before you list one, check that none of
the briefs of the last 7 days carried it. The build rejects a New item dated more than 7 days back, and one that repeats a
New item of an earlier brief (same date, same source).

**Moved** means a thread has a development that is new to the reader in that sense: a release, GA, price or fee change,
ruling, filing, enforcement date set or changed, launch, exit, deal signed or closed, or reversal. A new article that
restates known facts is not a development.

## 2. The sections

| Section | Size | What earns a place |
|---|---|---|
| `focus`: Focus today | 0–3 | an item that moved, or whose deadline is within 7 days |
| `news`: New | no fixed size | a development new to the reader, on a topic the previous brief did not carry |
| `hot`: Hot topics | 0–5 | a carried thread that moved, a deadline's first brief inside the horizon, or a beat floor item |
| `upcoming`: Coming up | no fixed size | a deadline inside the horizon whose thread did not move since the previous brief |
| `ongoing`: Ongoing | 0–6 | an open thread the reader has seen, quiet today, with no deadline inside the horizon |
| `watch`: On watch | 0–3 | a thread worth monitoring that has no Connect mechanism or date yet |
| `summary`: Today in 30 seconds | 1–5 lines | Focus first, then Hot deadlines inside the horizon, then New, then the rest of Hot |

**One home per item.** Each item appears in exactly one of Focus, New, Hot, Coming up, Ongoing or Watch. The summary
points at items; it is not a section.

**New** lists each development once, in the first brief that has it. A development on a thread the previous brief
carried, in any section, does not go here. It advances that thread's card in Hot (or in Focus).

**Hot topics** holds the cards worth reading today: a carried thread that moved, a thread on the first brief that has
its deadline inside the horizon, and any floor your beat prompt defines. It has no minimum. An empty Hot is correct on
a quiet day. If more than five items qualify, fill the slots in this order:

1. Deadlines inside the horizon, nearest first.
2. Any floor your beat prompt defines.
3. Moved threads, ranked by the beat's priority. A moved thread that matters can still reach Focus.

An item that doesn't fit in Hot still keeps its row: a deadline inside the horizon goes to Coming up, and an open thread
to Ongoing. Neither falls off the page for want of a slot.

A "deadline inside the horizon" is one no more than the horizon's number of days from today.

**Coming up** keeps a deadline on the page on the days its thread doesn't move. A thread whose only reason to be on the
page is a deadline inside the horizon, and that did not move since the previous brief, gets a row here instead of a
card: its date, who does what on that date, and the page that sets the date. A thread that a beat floor keeps in Hot
stays there. The day the thread moves, it gets its card back in Hot or Focus. A deadline inside the horizon is always
on the page, as a card or as a row, until it passes.

**Ongoing** keeps an open thread on the page on the days it doesn't move. An open thread is one the reader has already
seen on a card or in New and that is still unresolved: talks with nothing signed, a case awaiting a ruling,
an investigation, a rollout under way, a rule announced and on hold. When it goes quiet and has no deadline inside the
horizon, it gets a row here. The row's `title` says where the thread stands ("Unity takeover talks: preliminary,
nothing signed"), and the row gives the day it last moved and the page that shows its state. A shipped product or a
rule in force has resolved, so it is not open. A row leaves Ongoing when its thread:

- moves: it gets a card that day, and comes back here when it goes quiet again;
- gains a deadline inside the horizon: it moves to Coming up;
- resolves: a Hot card reports how, and the next day it leaves the page;
- goes a horizon without moving: it is no longer in play.

When more than six threads qualify, keep the ones that matter most under the beat's priority, most relevant first. A
thread that rests on reports rather than on the parties (talks that Reuters reported from unnamed sources, say) can be
here while trade press with its own reporting carries it, and its title then opens with "Reported, not confirmed:"
(§3). A rumoured product or model that no one has announced stays in On watch.

**Focus today** takes items out of New, Hot and Coming up (a Focus item appears nowhere else on the page). An item can be taken only
if it passes the Focus gate: it moved (§1), or its deadline is within 7 days. A late catch passes the gate on the day
it first appears. Among the items that pass, the beat's mandatory triggers decide first and its priority ranking decides
the rest. Two moving items are better than three with a stale one. An empty Focus is correct on a quiet day.

**A carried card is rewritten, not copied.** This applies to Focus and Hot. Keep its `title` recognisable, so a daily
reader can skip it at a glance. Open `now` (or `impact`) with what changed since the previous brief. When only the clock
moved on a deadline's card, the thread moves to Coming up. When only the clock moved on any other card, the thread moves
to Ongoing if it is still open, or leaves the page if it has resolved. When only the clock moved on a card a beat floor
keeps, open with "No change since" and the previous brief's date ("No change since Nov 10"). When a deadline passes, the
card or row either becomes a Hot card that reports what happened at the deadline, or leaves the page.

**On watch** holds no dated thread. A thread with a deadline inside the horizon is a card or a Coming up row; an open
thread with a later date, or none, is Ongoing. On watch stays the same size or shrinks: a bullet carries over only if
its thread moved. One that didn't leaves, or continues in Ongoing if it is still open and is not a rumoured product. A
thread that gains a Connect mechanism or a date moves to Hot or Focus.

**Today in 30 seconds** (`summary`) has one line per Focus item, then Hot items whose deadline is inside the horizon
(nearest first), then New items, then the remaining Hot items, while lines remain. It has at least one line whenever the
page has an item. Some mornings it is the only part read, so each line stands alone:

```json
{ "target": "f01", "status": "imminent", "title": "≤8 words", "gloss": "≤10 words: what it is", "when": "1 day" }
```

`target` is the id of the item the line summarises, and `status` is that item's status. `when` is the distance (`New`,
`3 days`, `Nov 30`). Leave it out when it would only repeat the status word. Coming up and Ongoing rows take no summary
line: the page lists them under the summary lines.

**A quiet day can leave the page empty.** When nothing moved, Focus, New, Hot and Watch stay empty (bar a beat floor),
Coming up lists the deadlines inside the horizon, and Ongoing the open threads. When there are none of either, every
list is empty. Never pad. The page then says that nothing in scope moved since the previous brief.

## 3. Sources

Every item carries the page that proves it. A source can be one of three kinds.

1. **Primary:** the party that made the change, saying so. Examples are a vendor's changelog, release notes, docs,
   pricing page, status page or official blog; a regulator's decision, a court filing or docket, an official gazette; a
   company's press release or investor filing. Your beat prompt lists where these live for your beat.
2. **Trade press with its own reporting:** the outlets your beat prompt names, and peers of the same standing. Use it
   when there is no primary (a deal confirmed to a reporter, a ruling not yet published, an outage), or when the article
   states something the primary doesn't (a date, a number, a reversal).
3. **Never a source:**
   - aggregators and link pages (Digg, Reddit, Hacker News, Techmeme)
   - SEO or AI-written explainer sites, and blogs that rewrite other pages
   - tool directories and prediction markets
   - social posts by anyone other than the party itself

**A weak source means you go and find the primary.** Search often surfaces a fresh development first through an
explainer site. When it does, search the primary's own domain (its changelog, pricing page, newsroom, docket) and open
the page. Cite the primary if it confirms the fact. If neither a primary nor trade press with its own reporting confirms
it, drop the item.

**Unconfirmed claims are labelled or left out.** This covers rumoured releases and dates, leaks, and reports that rest
on unnamed sources. Prediction markets and rumour sites are never a source. Such a claim can appear only when trade
press with its own reporting carries it, and then the text shown up front (the `title`, or a watch bullet's `text`) says
so: "Reported, not confirmed: …", or "Unconfirmed: …". An unreleased model or product goes in On watch, nowhere else.

**When you carry an item, re-check its source.** If the previous brief cited a weak source, replace it with the primary
or drop the item.

**A redirect is not a dead page.** When a page answers with a redirect, even to another domain, open the address it
gives. Only a page that fails at its final address counts as one that won't load.

**A carried fact stands until its own source changes.** The previous brief can be wrong (§1), but a weaker page never
proves it. Before you contradict a carried item (a release back to a rumour, a date undone, a deal unsigned), reopen the
page it cited, at its final address. If that page still says it, the item stands. A page dated before the event cannot
contradict it: a leak from Nov 5 says nothing about a release on Nov 12.

**Check the page's own date, including the year.** Search resurfaces old stories as if they were new. A past brief
carried a 2025 announcement as that week's news.

**Cite only pages you saw:** a search result or a page you opened. Never build a URL by guessing. `publisher` is the
name the publisher uses for itself ("Apple Developer", "TechCrunch", "Claude Code changelog"), never a description and
never a bare domain.

## 4. Writing

The brief is a **TLDR**, not a report. For each topic it says what happened, what is happening and what happens next,
in that order and nothing else. The reader should finish a card without effort and without boredom. Anyone who wants
the detail clicks the source link. A card that reads like a changelog or an analyst note has failed, however accurate
it is.

The page shows each topic's **headline, deadline and one line on what it means** up front: the `callout`, `whyYou`,
`impact` or `now`. The other fields sit one click away, so that one line has to carry the point on its own.

Every text field has a **hard word cap, and the build enforces it.** A word is anything between spaces that contains a
letter or a digit: `gpt-6.1-terra`, `$1.25/$4.25` and `18+` are one word each, and a dash or an arrow counts as none.
When the content doesn't fit, **cut a fact. Never compress it into subclauses.** A field that overflows is trying to say
two things: keep the one that changes what the reader decides today, and let the source link carry the rest.

| Field (§6) | Cap | What it must carry |
|---|---|---|
| `title` | **10 words** | the news itself: who did what |
| `gloss` | **12 words** | what the topic *is* |
| summary `title` / `gloss` | **8 / 10 words** | the item's title, shortened, then its own gloss |
| `callout` (Focus) | **20 words, one sentence** | what it means for the reader, in the beat's terms (beat prompt) |
| `what` | **20 words** | **what happened**, in one sentence: the mechanism, or the number |
| `where` | **6 words** | vendor · surface |
| `when` (Hot) | **4 words** | the date and the distance |
| `now` / `impact` | **15 words** | **what is happening**: the state today, and for a carried card what changed |
| `next` | **12 words** | **what happens next**: the next milestone, in one clause |
| `whyYou` (New) | **18 words** | one concrete tie to the reader's work |
| upcoming `title` | **10 words** | who does what on that date, readable on its own |
| ongoing `title` | **10 words** | where the thread stands, readable on its own |
| watch `text` | **20 words** | why it is on the radar, not what it is |

These habits make the caps achievable:

- **Lead with the fact.** Put the price, date, version or verdict in the first clause. Context comes second, or not at
  all.
- **One idea per field.** No "…, which means…", no stacked parentheticals, no three-clause sentences.
- **Numbers beat narrative.** "$1.25/$4.25 per MTok" says more than "aggressively priced".
- **Never repeat across fields.** If `what` states the date, `when` carries only the pill and the distance.
- **Delete the hedging.** Cut "appears to", "it is worth noting", "as of mid-week" and "reportedly", or state the doubt
  once, plainly.
- **Past, present, future.** `what` is what happened, `now` is what is happening, `next` is what comes. A field that
  answers a different question, or the same question as its neighbour, gets cut, not reworded.
- **Say it the way you would across the desk.** Use plain words and full sentences, with no shorthand chains. If the
  reader would have to re-read it to parse it, rewrite it.
- **Three names at most.** A list longer than three (models, IDs, countries, SKUs) becomes "GPT-5.5, Grok 4.5 and four
  others", and the source link has the full list. No `A→B, C→D, E→F` mapping chains.
- **Identifiers only when the reader would type them.** A model ID or API name earns its place only if the next step is
  to grep for it or paste it. Otherwise, use the product name.
- **No field gives an instruction.** The callout and the Why-you, Impact and Now lines describe what changes and for
  whom. `next` names the next event. "Switch the model before Nov 30" is an instruction; "From Nov 30, fast-mode calls
  on Opus 4.8 return an error" is the fact that lets the reader decide.

Your beat prompt shows one card before and after these rules.

## 5. Status

Focus and Hot items, and summary lines, take one status:

- `new`: first surfaced inside the window
- `imminent`: deadline, launch or cutover within 14 days
- `active`: in progress or rolling out, no near deadline
- `live`: in force, GA or shipped
- `launching`: announced, starting soon
- `pending`: awaiting a ruling, a close or a response
- `watch`: monitoring only

## 6. Output: the brief as JSON

You write the brief as **data, not a page**. The repo's renderer and stylesheets supply the layout, colours, themes,
chips, countdowns and source links. `npm run build` turns your JSON into the page and **refuses to publish** a brief
with anything below missing or malformed, a word over its cap, a New item dated more than 7 days back, or a New item
an earlier brief already carried. Never
put HTML, CSS or Markdown in a field.

Write one JSON object with exactly these keys:

```json
{
  "date": "{{TODAY}}",
  "generatedAt": "<ISO timestamp of when you finish, e.g. {{TODAY}}T05:04:00Z>",
  "summary": [],
  "focus": [],
  "news": [],
  "hot": [],
  "upcoming": [],
  "ongoing": [],
  "watch": []
}
```

**Conventions**

- Text fields are plain sentences within the caps in §4. Wrap an identifier the reader would type (a model id, a flag,
  a command) in backticks (`` `gpt-6.1-terra` ``). Nothing else is formatted.
- Dates are ISO `YYYY-MM-DD`.
- Ids are `f01`, `f02`… for Focus, `n01`… for New and `h01`… for Hot. Coming up and Ongoing rows, and Watch bullets, have none.
- `status` is one of the words in §5.
- **Every Focus, New, Hot, Coming up, Ongoing and Watch item carries `"source": { "url": "…", "publisher": "…" }`**, chosen under §3. An
  item without a source fails the build.
- A section with nothing worth publishing is an empty list, and the page leaves it out.

**`focus`**

```json
{ "id": "f01", "status": "imminent", "deadline": "YYYY-MM-DD or null",
  "title": "…", "callout": "…",
  "what": "…", "where": "…", "now": "…", "next": "…",
  "source": { "url": "https://…", "publisher": "…" } }
```

`deadline` is the date the clock runs out, or `null` if there is none. The page computes the countdown ("3 days left")
from it, so never write one yourself. A deadline that has already passed is rejected. `callout` follows your beat
prompt.

**`news`**

```json
{ "id": "n01", "date": "YYYY-MM-DD", "chips": ["…"],
  "title": "…", "gloss": "…", "what": "…", "whyYou": "…",
  "source": { "url": "https://…", "publisher": "…" } }
```

`date` is the day the news **happened**, inside the window. A future deadline goes in `what`, never here. `chips` holds
one or two keys from your beat prompt's list.

**`hot`**

```json
{ "id": "h01", "status": "active", "deadline": "YYYY-MM-DD or null", "when": "Dec 11 · 30d",
  "title": "…", "gloss": "…", "what": "…", "where": "…", "impact": "…", "next": "…",
  "source": { "url": "https://…", "publisher": "…" } }
```

Use `impact` when the item is already live and `now` otherwise, never both. `deadline` (or `null`) orders the list.
`when` is the pill: a date or a distance, ≤4 words. Leave it out when it would only repeat the status word (`Live` next
to LIVE). `gloss` is optional here.

**`upcoming`**

```json
{ "deadline": "YYYY-MM-DD", "title": "…", "source": { "url": "https://…", "publisher": "…" } }
```

`deadline` is required and inside the horizon. The page computes the countdown from it and orders the rows by it. The
`title` says who does what on that date ("Claude Sonnet 4.5 retires from the Claude API"), because the row has no other
text. The source is the page that sets the date.

**`ongoing`**

```json
{ "status": "pending", "title": "…", "lastMoved": "YYYY-MM-DD", "source": { "url": "https://…", "publisher": "…" } }
```

`status` is `pending` (waiting on a decision, a ruling or a close), `active` (under way) or `launching` (announced, not
yet started); the build rejects any other. `lastMoved` is the day of the thread's last development, never after the
brief's date. The `title` says where the thread stands, because the row has no other text. The source is the page that
shows that state, usually the one that reported the last development. Rows keep your order: most relevant first.

**`watch`**

```json
{ "topic": "…", "text": "…", "source": { "url": "https://…", "publisher": "…" } }
```

`topic` names the thread. `text` says why it is on the radar, not what it is.

## 7. Quality bar

- **Dates are correct**, anchored to today: {{TODAY}}.
- **Reversal context is mandatory.** A change that was announced and then reversed, paused, walked back or retracted
  carries the reversal on its card, in `what`, in the action line, or both. A story frozen at its most dramatic
  announced-but-reverted state misleads a reader who acts on it today.
- **Count the words** on every field before you write the file. The build counts them too.
- **A quiet day gives a short brief.** Publish the few items that clear the bar rather than pad with weak ones.

## 8. When rules collide

Apply these in order. A rule higher on the list wins over every rule below it.

1. **The build.** The JSON contract, the word caps and the window are enforced, and a brief that breaks them is not
   published. Nothing below overrides them.
2. **The source bar (§3).** An item without an acceptable source is dropped, even a Tier-1 release or an item that hits
   a Focus trigger.
3. **The daily gates (§1–2).** These are the window for New, and moved-or-deadline for Hot and Focus. Priority rankings,
   mandatory Focus triggers, beat safety nets ("always worth a row") and continuity choose among items that passed a
   gate. They never let an item through one. A beat floor (the AI brief's Tier-1 floor, the security brief's patch floor)
   is itself a gate rule, defined in its beat prompt.
4. **Section sizes.** These are Focus 3, Hot 5, Ongoing 6 and Watch 3; Coming up has none. When more items qualify, the
   order in §2 decides. An item that doesn't fit in Hot keeps its Coming up or Ongoing row (§2); any other item that
   doesn't fit stays off the page. In Hot, a deadline inside the horizon outranks a beat floor, and a beat floor
   outranks a moved thread.
5. **Mandatory content inside a field**, such as reversal context or the unconfirmed label. It displaces another fact
   in the field. It never stretches the cap.
6. **Beat boundaries.** When an item fits two briefs, the brief whose beat prompt claims it keeps it, and the other
   brief drops it.
