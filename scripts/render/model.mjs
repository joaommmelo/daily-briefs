/**
 * The brief's data contract (briefs/<kind>/<date>.json, written by the model) and
 * its normalisation into what the page renders. Validation collects every problem
 * before failing, so one build run tells the writer everything to fix: a missing
 * source, an unknown status or chip, a malformed date, a summary line pointing at
 * nothing. Nothing invalid is ever rendered.
 *
 * Contract (text fields are plain sentences; `backticks` mark code):
 *   date         "YYYY-MM-DD" — must match the file name
 *   generatedAt  ISO timestamp
 *   summary[]    { target, status, title, gloss, when? }
 *   focus[]      { id, status, deadline: "YYYY-MM-DD"|null, title, callout, what, where, now, next, source }
 *   news[]       { id, date, chips: [key], title, gloss, what, whyYou, source }
 *   hot[]        { id, status, deadline|null, when|null, title, gloss?, what, where, impact | now, next, source }
 *   upcoming[]   { deadline: "YYYY-MM-DD", title, source } — briefs before 2026-11-15 have no such list
 *   ongoing[]    { status: active|pending|launching, title, lastMoved: "YYYY-MM-DD", source } — none before 2026-11-16
 *   watch[]      { topic, text, source }
 *   source       { url, publisher }
 *
 * Daily rules (prompts/shared-rules.md §1 and §4), on top of the contract for every
 * brief dated DAILY_RULES_FROM or later:
 *   - no text field over its word cap (WORD_CAPS)
 *   - every news[].date inside the last 7 days (the window)
 *   - no news item that an earlier brief already carried in New (same date, same source)
 */

import { KINDS, SECTION_TITLES, STATUS_LABELS } from "./config.mjs";
import { daysBetween, isIsoDate, shiftDays, shortDate } from "./dates.mjs";

// Briefs published before the daily rules existed stay as they were written: the build
// checks only their contract. Every brief from this date on must also keep the rules.
const DAILY_RULES_FROM = "2026-11-12";

// New holds what is new to the reader: a development from the last 7 days that no earlier
// brief carried — usually what happened since the previous brief, sometimes a late catch.
const WINDOW_DAYS = 7;

// A deadline this close is imminent (prompts/shared-rules.md §5); a Coming up row takes its tone from it.
const IMMINENT_DAYS = 14;

// An Ongoing thread is open and quiet: in progress, awaiting a decision, or announced and not yet started.
const ONGOING_STATUSES = ["active", "pending", "launching"];

// The caps the prompts give the writer (prompts/shared-rules.md §4), per section and field.
const WORD_CAPS = {
  focus: { title: 10, callout: 20, what: 20, where: 6, now: 15, next: 12 },
  news: { title: 10, gloss: 12, what: 20, whyYou: 18 },
  hot: { title: 10, gloss: 12, what: 20, where: 6, when: 4, now: 15, impact: 15, next: 12 },
  upcoming: { title: 10 },
  ongoing: { title: 10 },
  watch: { text: 20 },
  summary: { title: 8, gloss: 10 },
};

function isText(value) {
  return typeof value === "string" && value.trim() !== "";
}

function listOf(value) {
  return Array.isArray(value) ? value : [];
}

/** Words as the writer is told to count them: a token with a letter or digit, so a dash or arrow is none. */
function countWords(text) {
  return text.split(/\s+/).filter((token) => /[\p{L}\p{N}]/u.test(token)).length;
}

/** The dates a New item may carry: the last 7 days, up to the brief's own date. */
export function newsWindow(briefDate) {
  return { start: shiftDays(briefDate, -WINDOW_DAYS), end: briefDate };
}

/** A New item's identity across briefs: the day it happened and the page that proves it, or null. */
function newsKey(item) {
  const source = item.source;
  if (!isIsoDate(item.date) || source === null || typeof source !== "object" || !isText(source.url)) {
    return null;
  }
  return `${item.date} ${source.url.replace(/#.*$/, "").replace(/\/+$/, "")}`;
}

/** The New items the earlier briefs inside the window carried: news key → that brief's date. */
function carriedNews(earlierBriefs, window, briefDate) {
  const carried = new Map();
  for (const earlier of earlierBriefs) {
    if (earlier.date < window.start || earlier.date >= briefDate) {
      continue;
    }
    for (const item of listOf(earlier.data.news)) {
      const key = newsKey(item);
      if (key !== null) {
        carried.set(key, earlier.date);
      }
    }
  }
  return carried;
}

class Problems {
  constructor() {
    this.list = [];
  }

  add(path, message) {
    this.list.push(`${path}: ${message}`);
  }

  text(item, field, path) {
    if (!isText(item[field])) {
      this.add(`${path}.${field}`, "missing text");
    }
  }

  status(item, path) {
    if (STATUS_LABELS[item.status] === undefined) {
      this.add(`${path}.status`, `"${item.status}" is not one of ${Object.keys(STATUS_LABELS).join(", ")}`);
    }
  }

  source(item, path) {
    const source = item.source;
    if (source === null || typeof source !== "object") {
      this.add(`${path}.source`, "missing — every item needs { url, publisher }");
      return;
    }
    if (!isText(source.publisher)) {
      this.add(`${path}.source.publisher`, "missing publisher name");
    }
    try {
      const url = new URL(source.url);
      if (!/^https?:$/.test(url.protocol)) {
        this.add(`${path}.source.url`, `not a web link: ${source.url}`);
      }
    } catch (err) {
      this.add(`${path}.source.url`, `not a valid URL: ${source.url}`);
    }
  }

  deadline(item, briefDate, path) {
    if (item.deadline === null) {
      return;
    }
    if (!isIsoDate(item.deadline)) {
      this.add(`${path}.deadline`, `"${item.deadline}" is not a YYYY-MM-DD date or null`);
      return;
    }
    if (daysBetween(briefDate, item.deadline) < 0) {
      this.add(`${path}.deadline`, `${item.deadline} has already passed — use null, or move the item on`);
    }
  }

  upcomingDeadline(row, briefDate, path) {
    if (!isIsoDate(row.deadline)) {
      this.add(`${path}.deadline`, `"${row.deadline}" is not a YYYY-MM-DD date — a Coming up row is a dated deadline`);
      return;
    }
    if (daysBetween(briefDate, row.deadline) < 0) {
      this.add(`${path}.deadline`, `${row.deadline} has already passed — report what happened in a Hot card, or drop the row`);
    }
  }

  ongoingStatus(row, path) {
    if (!ONGOING_STATUSES.includes(row.status)) {
      this.add(`${path}.status`, `"${row.status}" is not one of ${ONGOING_STATUSES.join(", ")} — an Ongoing thread is open and quiet`);
    }
  }

  lastMoved(row, briefDate, path) {
    if (!isIsoDate(row.lastMoved)) {
      this.add(`${path}.lastMoved`, `"${row.lastMoved}" is not a YYYY-MM-DD date — the day of the thread's last development`);
      return;
    }
    if (row.lastMoved > briefDate) {
      this.add(`${path}.lastMoved`, `${row.lastMoved} is after the brief's date — it is the last development, not the next`);
    }
  }

  items(value, path) {
    if (!Array.isArray(value)) {
      this.add(path, "missing list");
      return [];
    }
    return value;
  }

  wordCap(item, field, cap, path) {
    if (!isText(item[field])) {
      return;
    }
    const words = countWords(item[field]);
    if (words > cap) {
      this.add(`${path}.${field}`, `${words} words, cap ${cap} — cut a fact, don't compress it`);
    }
  }

  newsDate(item, window, path) {
    if (!isIsoDate(item.date)) {
      return;
    }
    if (item.date < window.start || item.date > window.end) {
      this.add(`${path}.date`, `${item.date} is outside the window ${window.start} → ${window.end} — New holds developments from the last 7 days only`);
    }
  }

  newsRepeat(item, carried, path) {
    const carriedOn = carried.get(newsKey(item));
    if (carriedOn !== undefined) {
      this.add(path, `already in New on ${carriedOn} (same date and source) — a carried thread goes in Hot, not New again`);
    }
  }
}

/**
 * Problems with a brief on disk, or [] when it can be rendered. Briefs dated before
 * DAILY_RULES_FROM are archived as published and checked against the contract only.
 * `earlierBriefs` are the same kind's briefs dated before it, as { date, data }.
 */
export function validateBrief(kind, fileDate, data, earlierBriefs) {
  if (fileDate < DAILY_RULES_FROM) {
    return contractProblems(kind, fileDate, data);
  }
  return validateNewBrief(kind, fileDate, data, earlierBriefs);
}

/** Problems with a newly written brief, whatever its date: the contract plus the daily rules. */
export function validateNewBrief(kind, fileDate, data, earlierBriefs) {
  return [...contractProblems(kind, fileDate, data), ...dailyRuleProblems(fileDate, data, earlierBriefs)];
}

function dailyRuleProblems(fileDate, data, earlierBriefs) {
  const problems = new Problems();
  for (const [section, caps] of Object.entries(WORD_CAPS)) {
    listOf(data[section]).forEach((item, index) => {
      for (const [field, cap] of Object.entries(caps)) {
        problems.wordCap(item, field, cap, `${section}[${index}]`);
      }
    });
  }
  const window = newsWindow(fileDate);
  const carried = carriedNews(earlierBriefs, window, fileDate);
  listOf(data.news).forEach((item, index) => {
    problems.newsDate(item, window, `news[${index}]`);
    problems.newsRepeat(item, carried, `news[${index}]`);
  });
  return problems.list;
}

function contractProblems(kind, fileDate, data) {
  const problems = new Problems();
  const chipKeys = KINDS[kind].chips.map((chip) => chip.key);

  if (data.date !== fileDate) {
    problems.add("date", `"${data.date}" does not match the file name ${fileDate}`);
  }
  problems.text(data, "generatedAt", "brief");

  problems.items(data.focus, "focus").forEach((item, index) => {
    const path = `focus[${index}]`;
    ["id", "title", "callout", "what", "where", "now", "next"].forEach((field) => problems.text(item, field, path));
    problems.status(item, path);
    problems.deadline(item, fileDate, path);
    problems.source(item, path);
  });

  problems.items(data.news, "news").forEach((item, index) => {
    const path = `news[${index}]`;
    ["id", "title", "gloss", "what", "whyYou"].forEach((field) => problems.text(item, field, path));
    if (!isIsoDate(item.date)) {
      problems.add(`${path}.date`, `"${item.date}" is not a YYYY-MM-DD date`);
    }
    problems.items(item.chips, `${path}.chips`).forEach((key) => {
      if (!chipKeys.includes(key)) {
        problems.add(`${path}.chips`, `"${key}" is not one of ${chipKeys.join(", ")}`);
      }
    });
    problems.source(item, path);
  });

  problems.items(data.hot, "hot").forEach((item, index) => {
    const path = `hot[${index}]`;
    ["id", "title", "what", "where", "next"].forEach((field) => problems.text(item, field, path));
    if (isText(item.impact) === isText(item.now)) {
      problems.add(path, "needs exactly one of impact (already live) or now");
    }
    problems.status(item, path);
    problems.deadline(item, fileDate, path);
    problems.source(item, path);
  });

  addedList(data, "upcoming", problems).forEach((row, index) => {
    const path = `upcoming[${index}]`;
    problems.text(row, "title", path);
    problems.upcomingDeadline(row, fileDate, path);
    problems.source(row, path);
  });

  addedList(data, "ongoing", problems).forEach((row, index) => {
    const path = `ongoing[${index}]`;
    problems.text(row, "title", path);
    problems.ongoingStatus(row, path);
    problems.lastMoved(row, fileDate, path);
    problems.source(row, path);
  });

  problems.items(data.watch, "watch").forEach((item, index) => {
    const path = `watch[${index}]`;
    ["topic", "text"].forEach((field) => problems.text(item, field, path));
    problems.source(item, path);
  });

  const ids = [...(data.focus ?? []), ...(data.news ?? []), ...(data.hot ?? [])].map((item) => item.id);
  const duplicates = ids.filter((id, index) => ids.indexOf(id) !== index);
  if (duplicates.length > 0) {
    problems.add("ids", `used more than once: ${[...new Set(duplicates)].join(", ")}`);
  }

  problems.items(data.summary, "summary").forEach((line, index) => {
    const path = `summary[${index}]`;
    ["target", "title", "gloss"].forEach((field) => problems.text(line, field, path));
    problems.status(line, path);
    if (isText(line.target) && !ids.includes(line.target)) {
      problems.add(`${path}.target`, `"${line.target}" is not the id of any focus, news or hot item`);
    }
  });

  return problems.list;
}

/** A list the contract gained after the first briefs (upcoming, ongoing): a brief written before it leaves it out. */
function addedList(data, key, problems) {
  if (data[key] === undefined) {
    return [];
  }
  return problems.items(data[key], key);
}

function toDeadline(iso, briefDate) {
  if (iso === null) {
    return null;
  }
  return { iso, days: daysBetween(briefDate, iso), date: shortDate(iso) };
}

function byDeadline(items) {
  return items
    .map((item, order) => ({ item, order }))
    .sort((a, b) => {
      const aDays = a.item.deadline === null ? Infinity : a.item.deadline.days;
      const bDays = b.item.deadline === null ? Infinity : b.item.deadline.days;
      return aDays === bDays ? a.order - b.order : aDays - bDays;
    })
    .map((entry) => entry.item);
}

function item(fields) {
  return {
    gloss: null,
    deadline: null,
    when: null,
    happened: null,
    chips: [],
    action: null,
    details: [],
    body: null,
    ...fields,
  };
}

/**
 * Normalises a valid brief into one item shape for every section, in reading order.
 * `previousDate` (or null) names the brief a quiet day is measured against.
 */
export function buildModel(kind, data, previousDate) {
  const config = KINDS[kind];
  const slotOf = (key) => config.chips.findIndex((chip) => chip.key === key) + 1;
  const labelOf = (key) => config.chips.find((chip) => chip.key === key).label;

  const focus = byDeadline(data.focus.map((entry) => item({
    section: "focus",
    id: entry.id,
    title: entry.title,
    status: entry.status,
    deadline: toDeadline(entry.deadline, data.date),
    action: { label: config.calloutLabel, text: entry.callout },
    details: [
      { label: "What", text: entry.what },
      { label: "Where", text: entry.where },
      { label: "Now", text: entry.now },
      { label: "Next", text: entry.next },
    ],
    source: entry.source,
  })));

  const news = data.news.map((entry) => item({
    section: "news",
    id: entry.id,
    title: entry.title,
    gloss: entry.gloss,
    status: "new",
    happened: shortDate(entry.date),
    chips: entry.chips.map((key) => ({ label: labelOf(key), slot: slotOf(key) })),
    action: { label: "Why you", text: entry.whyYou },
    details: [{ label: "What", text: entry.what }],
    source: entry.source,
  }));

  const hot = byDeadline(data.hot.map((entry) => item({
    section: "hot",
    id: entry.id,
    title: entry.title,
    gloss: isText(entry.gloss) ? entry.gloss : null,
    status: entry.status,
    deadline: toDeadline(entry.deadline, data.date),
    when: isText(entry.when) ? entry.when : null,
    action: isText(entry.impact) ? { label: "Impact", text: entry.impact } : { label: "Now", text: entry.now },
    details: [
      { label: "What", text: entry.what },
      { label: "Where", text: entry.where },
      { label: "Next", text: entry.next },
    ],
    source: entry.source,
  })));

  // a deadline whose thread did not move: one dated row under the summary, never a card
  const upcoming = byDeadline(listOf(data.upcoming).map((entry) => {
    const deadline = toDeadline(entry.deadline, data.date);
    return {
      section: "upcoming",
      title: entry.title,
      status: deadline.days <= IMMINENT_DAYS ? "imminent" : "active",
      deadline,
      source: entry.source,
    };
  }));

  // an open thread that did not move and has no date inside the horizon: one row, in the writer's order of relevance
  const ongoing = listOf(data.ongoing).map((entry) => ({
    section: "ongoing",
    title: entry.title,
    status: entry.status,
    lastMoved: shortDate(entry.lastMoved),
    source: entry.source,
  }));

  const watch = data.watch.map((entry, index) => item({
    section: "watch",
    id: `w${String(index + 1).padStart(2, "0")}`,
    title: entry.topic,
    status: "watch",
    body: entry.text,
    source: entry.source,
  }));

  const everything = [...focus, ...news, ...hot];
  const summary = data.summary.map((line) => {
    // "Active" beside an ACTIVE chip says nothing twice; the chip keeps the word
    const when = isText(line.when) && line.when.toLowerCase() !== STATUS_LABELS[line.status].toLowerCase() ? line.when : null;
    return { ...line, when, source: everything.find((candidate) => candidate.id === line.target).source };
  });

  return {
    kind,
    date: data.date,
    generatedAt: data.generatedAt,
    config,
    sections: SECTION_TITLES,
    quiet: [focus, news, hot, watch].every((section) => section.length === 0),
    previous: previousDate !== null && daysBetween(previousDate, data.date) <= WINDOW_DAYS ? shortDate(previousDate) : null,
    summary,
    focus,
    news,
    hot,
    upcoming,
    ongoing,
    watch,
    legend: config.chips.map((chip, index) => ({ label: chip.label, slot: index + 1 })),
  };
}
